import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { usePricingConfig } from "@/hooks/usePricingConfig";
import { Store, CreditCard, FileText, Info, CheckCircle, Loader2 } from "lucide-react";

const VendorBoothPage = () => {
  const { toast } = useToast();
  const { data: pricing, isLoading: pricingLoading } = usePricingConfig();
  const BOOTH_PRICE = pricing?.vendor_booth_price ?? 45;
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "check">("card");
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    zip: "",
    tribal_affiliation: "",
    organization_or_business: "",
    booth_quantity: "1",
  });

  const quantity = Math.max(1, Math.min(10, parseInt(form.booth_quantity) || 1));
  const total = quantity * BOOTH_PRICE;

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.last_name.trim() || !form.email.trim() || !form.address_line1.trim() || !form.city.trim() || !form.state.trim() || !form.zip.trim()) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const { data: reg, error: regErr } = await supabase
        .from("registrations")
        .insert({
          type: "VENDOR",
          first_name: form.first_name.trim(),
          last_name: form.last_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          address_line1: form.address_line1.trim(),
          address_line2: form.address_line2.trim() || null,
          city: form.city.trim(),
          state: form.state.trim(),
          zip: form.zip.trim(),
          tribal_affiliation: form.tribal_affiliation.trim() || null,
          organization_or_business: form.organization_or_business.trim() || null,
          status: "PENDING_PAYMENT" as any,
          amount_due: total,
          amount_paid: 0,
          payment_method: paymentMethod,
        })
        .select("id")
        .single();

      if (regErr || !reg) throw new Error(regErr?.message || "Failed to create registration");

      const { error: boothErr } = await supabase.from("vendor_booths").insert({
        registration_id: reg.id,
        booth_quantity: quantity,
        booth_price: BOOTH_PRICE,
      });

      if (boothErr) throw new Error(boothErr.message);

      if (paymentMethod === "card") {
        const { data: checkout, error: checkoutErr } = await supabase.functions.invoke(
          "create-registration-checkout",
          {
            body: {
              registration_id: reg.id,
              line_item_name: `Vendor Booth × ${quantity}`,
              amount_cents: total * 100,
              success_path: "/conference/vendor-booth/confirmation",
              cancel_path: "/conference/vendor-booth",
              email: form.email.trim(),
            },
          }
        );

        if (checkoutErr || !checkout?.url) throw new Error("Failed to create checkout session");
        window.location.href = checkout.url;
      } else {
        setSubmitted(true);
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-lg mx-auto text-center space-y-6">
              <CheckCircle className="w-20 h-20 text-primary mx-auto" />
              <h1 className="font-heading text-3xl font-bold text-foreground">Registration Submitted!</h1>
              <p className="text-muted-foreground font-body">
                Your vendor booth order for <strong className="text-foreground">{quantity} booth{quantity > 1 ? "s" : ""} — ${total.toFixed(2)}</strong> has been submitted. Please mail your check payable to <strong className="text-foreground">NCIACSC</strong> to complete your registration. Your booth{quantity > 1 ? "s" : ""} will be reserved upon receipt of payment.
              </p>
              <Button asChild>
                <a href="/conference">Back to Conference</a>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
      {pricingLoading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Vendor Booth Registration</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              46th Annual Conference — November 13, 2026 — Sampson Expo Center, Clinton, NC
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-8">
            {/* Info sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-card rounded-xl p-6 shadow-soft">
                <div className="flex items-center gap-2 mb-4">
                  <Store className="w-5 h-5 text-primary" />
                  <h3 className="font-heading font-bold text-foreground">Booth Details</h3>
                </div>
                <ul className="space-y-3 text-sm font-body text-muted-foreground">
                  <li><strong className="text-foreground">Price:</strong> ${BOOTH_PRICE.toFixed(2)} per booth</li>
                  <li><strong className="text-foreground">Setup Time:</strong> 10:00 AM to Noon</li>
                  <li><strong className="text-foreground">Included:</strong> Table and One Chair</li>
                </ul>
              </div>
              <div className="bg-primary/5 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-5 h-5 text-primary" />
                  <h4 className="font-heading font-semibold text-foreground text-sm">Your Total</h4>
                </div>
                <p className="text-3xl font-heading font-bold text-primary">${total.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground font-body mt-1">
                  {quantity} booth{quantity > 1 ? "s" : ""} × ${BOOTH_PRICE.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl p-8 shadow-soft">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="first_name">First Name *</Label>
                      <Input id="first_name" value={form.first_name} onChange={(e) => update("first_name", e.target.value)} maxLength={100} required />
                    </div>
                    <div>
                      <Label htmlFor="last_name">Last Name *</Label>
                      <Input id="last_name" value={form.last_name} onChange={(e) => update("last_name", e.target.value)} maxLength={100} required />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} maxLength={255} required />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} maxLength={20} />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address_line1">Address *</Label>
                    <Input id="address_line1" value={form.address_line1} onChange={(e) => update("address_line1", e.target.value)} maxLength={200} required placeholder="Street address" />
                  </div>
                  <div>
                    <Label htmlFor="address_line2">Address Line 2</Label>
                    <Input id="address_line2" value={form.address_line2} onChange={(e) => update("address_line2", e.target.value)} maxLength={200} placeholder="Suite, unit, etc." />
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input id="city" value={form.city} onChange={(e) => update("city", e.target.value)} maxLength={100} required />
                    </div>
                    <div>
                      <Label htmlFor="state">State *</Label>
                      <Input id="state" value={form.state} onChange={(e) => update("state", e.target.value)} maxLength={2} required placeholder="NC" />
                    </div>
                    <div>
                      <Label htmlFor="zip">ZIP Code *</Label>
                      <Input id="zip" value={form.zip} onChange={(e) => update("zip", e.target.value)} maxLength={10} required />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="tribal_affiliation">Tribal Affiliation</Label>
                      <Input id="tribal_affiliation" value={form.tribal_affiliation} onChange={(e) => update("tribal_affiliation", e.target.value)} maxLength={150} />
                    </div>
                    <div>
                      <Label htmlFor="organization_or_business">Organization / Business</Label>
                      <Input id="organization_or_business" value={form.organization_or_business} onChange={(e) => update("organization_or_business", e.target.value)} maxLength={150} />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="booth_quantity">Number of Booths</Label>
                    <Select value={form.booth_quantity} onValueChange={(v) => update("booth_quantity", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                          <SelectItem key={n} value={String(n)}>{n} booth{n > 1 ? "s" : ""} — ${(n * BOOTH_PRICE).toFixed(2)}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="border-t border-border pt-5">
                    <Label className="text-base font-heading font-semibold text-foreground mb-3 block">
                      Payment Method — ${total.toFixed(2)} *
                    </Label>
                    <RadioGroup
                      value={paymentMethod}
                      onValueChange={(v) => setPaymentMethod(v as "card" | "check")}
                      className="grid sm:grid-cols-2 gap-3"
                    >
                      <label
                        htmlFor="pay-card"
                        className={`flex items-center gap-3 rounded-lg border-2 p-4 cursor-pointer transition-colors ${
                          paymentMethod === "card"
                            ? "border-primary bg-primary/5"
                            : "border-border bg-background hover:border-muted-foreground/30"
                        }`}
                      >
                        <RadioGroupItem value="card" id="pay-card" />
                        <CreditCard className="w-5 h-5 text-primary shrink-0" />
                        <div>
                          <p className="font-body font-semibold text-foreground text-sm">Credit / Debit Card</p>
                          <p className="font-body text-xs text-muted-foreground">Pay securely online now</p>
                        </div>
                      </label>
                      <label
                        htmlFor="pay-check"
                        className={`flex items-center gap-3 rounded-lg border-2 p-4 cursor-pointer transition-colors ${
                          paymentMethod === "check"
                            ? "border-primary bg-primary/5"
                            : "border-border bg-background hover:border-muted-foreground/30"
                        }`}
                      >
                        <RadioGroupItem value="check" id="pay-check" />
                        <FileText className="w-5 h-5 text-primary shrink-0" />
                        <div>
                          <p className="font-body font-semibold text-foreground text-sm">Pay by Check</p>
                          <p className="font-body text-xs text-muted-foreground">Mail check to NCIACSC</p>
                        </div>
                      </label>
                    </RadioGroup>
                  </div>

                  <div className="pt-2">
                    <Button type="submit" disabled={submitting} className="w-full" size="lg">
                      <Store className="w-5 h-5 mr-2" />
                      {submitting
                        ? "Processing..."
                        : paymentMethod === "card"
                          ? `Submit & Pay $${total.toFixed(2)}`
                          : "Submit Registration"}
                    </Button>
                    {paymentMethod === "check" && (
                      <p className="text-xs text-muted-foreground text-center mt-2 font-body">
                        Your booth will be reserved upon receipt of your check.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
      </main>
      <Footer />
    </div>
  );
};

export default VendorBoothPage;

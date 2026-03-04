import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { usePricingConfig } from "@/hooks/usePricingConfig";
import { BookOpen, CreditCard, FileText, Info, CheckCircle, Loader2 } from "lucide-react";

const ProgramAdPage = () => {
  const { toast } = useToast();
  const { data: pricing, isLoading: pricingLoading } = usePricingConfig();

  const AD_SIZES = [
    { value: "business_card", label: "Business Card", price: pricing?.program_ad_business_card ?? 75 },
    { value: "quarter_page", label: "Quarter Page", price: pricing?.program_ad_quarter_page ?? 125 },
    { value: "half_page", label: "Half Page", price: pricing?.program_ad_half_page ?? 200 },
    { value: "full_page", label: "Full Page", price: pricing?.program_ad_full_page ?? 300 },
  ];

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "check">("card");
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    organization_or_business: "",
    tribal_affiliation: "",
    ad_size: "business_card",
    artwork_notes: "",
  });

  const selectedAd = AD_SIZES.find((a) => a.value === form.ad_size) || AD_SIZES[0];
  const total = selectedAd.price;

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.last_name.trim() || !form.email.trim()) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const { data: reg, error: regErr } = await supabase
        .from("registrations")
        .insert({
          type: "PROGRAM_AD" as any,
          first_name: form.first_name.trim(),
          last_name: form.last_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          organization_or_business: form.organization_or_business.trim() || null,
          tribal_affiliation: form.tribal_affiliation.trim() || null,
          status: "PENDING_PAYMENT" as any,
          amount_due: total,
          amount_paid: 0,
          payment_method: paymentMethod,
        })
        .select("id")
        .single();

      if (regErr || !reg) throw new Error(regErr?.message || "Failed to create registration");

      const { error: adErr } = await supabase.from("program_ads" as any).insert({
        registration_id: reg.id,
        ad_size: selectedAd.label,
        ad_price: selectedAd.price,
        artwork_notes: form.artwork_notes.trim() || null,
      });

      if (adErr) throw new Error(adErr.message);

      if (paymentMethod === "card") {
        const { data: checkout, error: checkoutErr } = await supabase.functions.invoke(
          "create-registration-checkout",
          {
            body: {
              registration_id: reg.id,
              line_item_name: `Program Book Ad — ${selectedAd.label}`,
              amount_cents: total * 100,
              success_path: "/conference/program-ad/confirmation",
              cancel_path: "/conference/program-ad",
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
              <h1 className="font-heading text-3xl font-bold text-foreground">Ad Submission Received!</h1>
              <p className="text-muted-foreground font-body">
                Your <strong className="text-foreground">{selectedAd.label}</strong> program book ad order for <strong className="text-foreground">${total.toFixed(2)}</strong> has been submitted. Please mail your check payable to <strong className="text-foreground">NCIACSC</strong> to complete your order. Your ad placement will be confirmed upon receipt of payment.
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
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Program Book Ad</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              46th Annual Conference — November 13, 2026 — Sampson Expo Center, Clinton, NC
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-card rounded-xl p-6 shadow-soft">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <h3 className="font-heading font-bold text-foreground">Ad Sizes & Pricing</h3>
                </div>
                <ul className="space-y-3 text-sm font-body text-muted-foreground">
                  {AD_SIZES.map((ad) => (
                    <li key={ad.value} className={form.ad_size === ad.value ? "text-primary font-semibold" : ""}>
                      <strong className="text-foreground">{ad.label}:</strong> ${ad.price.toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-primary/5 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-5 h-5 text-primary" />
                  <h4 className="font-heading font-semibold text-foreground text-sm">Your Total</h4>
                </div>
                <p className="text-3xl font-heading font-bold text-primary">${total.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground font-body mt-1">{selectedAd.label} Ad</p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl p-8 shadow-soft">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="first_name">First Name *</Label>
                      <Input id="first_name" value={form.first_name} onChange={(e) => update("first_name", e.target.value)} required />
                    </div>
                    <div>
                      <Label htmlFor="last_name">Last Name *</Label>
                      <Input id="last_name" value={form.last_name} onChange={(e) => update("last_name", e.target.value)} required />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="organization_or_business">Organization / Business</Label>
                      <Input id="organization_or_business" value={form.organization_or_business} onChange={(e) => update("organization_or_business", e.target.value)} />
                    </div>
                    <div>
                      <Label htmlFor="tribal_affiliation">Tribal Affiliation</Label>
                      <Input id="tribal_affiliation" value={form.tribal_affiliation} onChange={(e) => update("tribal_affiliation", e.target.value)} />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="ad_size">Ad Size *</Label>
                    <Select value={form.ad_size} onValueChange={(v) => update("ad_size", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {AD_SIZES.map((ad) => (
                          <SelectItem key={ad.value} value={ad.value}>
                            {ad.label} — ${ad.price.toFixed(2)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="artwork_notes">Artwork / Design Notes</Label>
                    <Textarea
                      id="artwork_notes"
                      value={form.artwork_notes}
                      onChange={(e) => update("artwork_notes", e.target.value)}
                      placeholder="Describe your ad content or note if you'll be submitting artwork separately..."
                      rows={3}
                    />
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
                      <BookOpen className="w-5 h-5 mr-2" />
                      {submitting
                        ? "Processing..."
                        : paymentMethod === "card"
                          ? `Submit & Pay $${total.toFixed(2)}`
                          : "Submit Ad Order"}
                    </Button>
                    {paymentMethod === "check" && (
                      <p className="text-xs text-muted-foreground text-center mt-2 font-body">
                        Your ad placement will be confirmed upon receipt of your check.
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

export default ProgramAdPage;

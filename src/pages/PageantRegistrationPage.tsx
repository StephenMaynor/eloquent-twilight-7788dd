import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Crown, CheckCircle, Info, CreditCard, FileText } from "lucide-react";

const PageantRegistrationPage = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "check">("card");
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    tribal_affiliation: "",
    address_line1: "",
    city: "",
    state: "",
    zip: "",
    organization_or_business: ""
  });

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.last_name.trim() || !form.email.trim() || !form.tribal_affiliation.trim()) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      // Insert registration with appropriate status based on payment method
      const isPaying = paymentMethod === "card";
      const { data, error } = await supabase.from("registrations").insert({
        type: "PAGEANT" as any,
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        tribal_affiliation: form.tribal_affiliation.trim(),
        address_line1: form.address_line1.trim() || null,
        city: form.city.trim() || null,
        state: form.state.trim() || null,
        zip: form.zip.trim() || null,
        organization_or_business: form.organization_or_business.trim() || null,
        status: "PENDING_PAYMENT" as any,
        amount_due: 100,
        amount_paid: 0,
        payment_method: paymentMethod,
      }).select("id").single();

      if (error) throw new Error(error.message);

      if (isPaying) {
        // Redirect to Stripe Checkout
        const { data: checkoutData, error: checkoutError } = await supabase.functions.invoke(
          "create-registration-checkout",
          {
            body: {
              registration_id: data.id,
              line_item_name: "NC Indian Senior Citizens Princess Pageant — Sponsorship Fee",
              amount_cents: 10000,
              success_path: "/registration-confirmation",
              cancel_path: "/conference/pageant",
              email: form.email.trim(),
            },
          }
        );

        if (checkoutError) throw new Error(checkoutError.message);
        if (checkoutData?.url) {
          window.location.href = checkoutData.url;
          return;
        }
        throw new Error("Failed to create payment session");
      } else {
        // Check payment — show confirmation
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
              <h1 className="font-heading text-3xl font-bold text-foreground">Application Submitted!</h1>
              <p className="text-muted-foreground font-body">
                Thank you for applying to the NC Indian Senior Citizens Princess Pageant. Your $100 sponsorship fee is due by check. Please mail your check payable to <strong className="text-foreground">NCIACSC</strong> along with your headshot, regalia description, and two letters of recommendation by October 10, 2026.
              </p>
              <Button asChild>
                <a href="/princess">Princess Program Info</a>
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
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Pageant Registration</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              NC Indian Senior Citizens Princess Pageant Application
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-card rounded-xl p-6 shadow-soft">
                <div className="flex items-center gap-2 mb-4">
                  <Crown className="w-5 h-5 text-primary" />
                  <h3 className="font-heading font-bold text-foreground">Eligibility</h3>
                </div>
                <ul className="space-y-2 text-sm font-body text-muted-foreground">
                  <li>• Must be 55 years of age or older</li>
                  <li>• North Carolina resident</li>
                  <li>• Member of a recognized tribe</li>
                  <li>• Must have a sponsor</li>
                  <li>• Must not have previously won</li>
                </ul>
              </div>
              <div className="bg-accent/10 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-5 h-5 text-accent" />
                  <h4 className="font-heading font-semibold text-foreground text-sm">Requirements</h4>
                </div>
                <ul className="space-y-2 text-sm font-body text-muted-foreground">
                  <li>• Headshot photo</li>
                  <li>• Regalia description</li>
                  <li>• Two letters of recommendation</li>
                  <li>• <strong className="text-foreground">Deadline: Oct 10, 2026</strong></li>
                </ul>
              </div>
              <div className="bg-primary/5 rounded-xl p-6">
                <p className="text-sm text-muted-foreground font-body">
                  <strong className="text-foreground">$100 Sponsorship Fee Required</strong> — Pay online by credit/debit card or mail a check.
                </p>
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

                  <div>
                    <Label htmlFor="tribal_affiliation">Tribal Affiliation *</Label>
                    <Input id="tribal_affiliation" value={form.tribal_affiliation} onChange={(e) => update("tribal_affiliation", e.target.value)} required />
                  </div>

                  <div>
                    <Label htmlFor="address_line1">Address</Label>
                    <Input id="address_line1" value={form.address_line1} onChange={(e) => update("address_line1", e.target.value)} />
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input id="city" value={form.city} onChange={(e) => update("city", e.target.value)} />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input id="state" value={form.state} onChange={(e) => update("state", e.target.value)} placeholder="NC" maxLength={2} />
                    </div>
                    <div>
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input id="zip" value={form.zip} onChange={(e) => update("zip", e.target.value)} maxLength={10} />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="organization_or_business">Sponsoring Organization</Label>
                    <Input id="organization_or_business" value={form.organization_or_business} onChange={(e) => update("organization_or_business", e.target.value)} placeholder="Name of your sponsoring organization" />
                  </div>

                  {/* Payment Method Selection */}
                  <div className="border-t border-border pt-5">
                    <Label className="text-base font-heading font-semibold text-foreground mb-3 block">
                      Payment Method — $100.00 Sponsorship Fee *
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
                      <Crown className="w-5 h-5 mr-2" />
                      {submitting
                        ? "Submitting..."
                        : paymentMethod === "card"
                          ? "Submit & Pay $100.00"
                          : "Submit Application"}
                    </Button>
                    {paymentMethod === "check" && (
                      <p className="text-xs text-muted-foreground text-center mt-2 font-body">
                        Your application will be held until your $100 check is received.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PageantRegistrationPage;

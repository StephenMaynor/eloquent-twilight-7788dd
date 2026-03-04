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
import { Ticket, CreditCard, FileText, Info, CheckCircle, Loader2 } from "lucide-react";

const ConferenceTicketsPage = () => {
  const { toast } = useToast();
  const { data: pricing, isLoading: pricingLoading } = usePricingConfig();

  const TICKET_TYPES = [
    { value: "full_day", label: "Full Day", price: pricing?.ticket_full_day ?? 46 },
    { value: "banquet_only", label: "Banquet Only", price: pricing?.ticket_banquet_only ?? 36 },
    { value: "pageant_only", label: "Pageant Only", price: pricing?.ticket_pageant_only ?? 20 },
  ];

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "check">("card");
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    tribal_affiliation: "",
    ticket_type: "full_day",
    quantity: "1",
  });

  const selectedTicket = TICKET_TYPES.find((t) => t.value === form.ticket_type) || TICKET_TYPES[0];
  const quantity = Math.max(1, Math.min(20, parseInt(form.quantity) || 1));
  const total = selectedTicket.price * quantity;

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
          type: "TICKET" as any,
          first_name: form.first_name.trim(),
          last_name: form.last_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          tribal_affiliation: form.tribal_affiliation.trim() || null,
          status: "PENDING_PAYMENT" as any,
          amount_due: total,
          amount_paid: 0,
          payment_method: paymentMethod,
        })
        .select("id")
        .single();

      if (regErr || !reg) throw new Error(regErr?.message || "Failed to create registration");

      const { error: ticketErr } = await supabase.from("conference_tickets" as any).insert({
        registration_id: reg.id,
        ticket_type: selectedTicket.label,
        ticket_price: selectedTicket.price,
        quantity,
      });

      if (ticketErr) throw new Error(ticketErr.message);

      if (paymentMethod === "card") {
        const { data: checkout, error: checkoutErr } = await supabase.functions.invoke(
          "create-registration-checkout",
          {
            body: {
              registration_id: reg.id,
              line_item_name: `Conference Ticket — ${selectedTicket.label} × ${quantity}`,
              amount_cents: total * 100,
              success_path: "/conference/tickets/confirmation",
              cancel_path: "/conference/tickets",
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
                Your conference ticket order for <strong className="text-foreground">${total.toFixed(2)}</strong> has been submitted. Please mail your check payable to <strong className="text-foreground">NCIACSC</strong> to complete your registration. Your tickets will be held until payment is received.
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
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Conference Tickets</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              46th Annual Conference — November 13, 2026 — Sampson Expo Center, Clinton, NC
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-card rounded-xl p-6 shadow-soft">
                <div className="flex items-center gap-2 mb-4">
                  <Ticket className="w-5 h-5 text-primary" />
                  <h3 className="font-heading font-bold text-foreground">Ticket Options</h3>
                </div>
                <ul className="space-y-3 text-sm font-body text-muted-foreground">
                  {TICKET_TYPES.map((t) => (
                    <li key={t.value} className={form.ticket_type === t.value ? "text-primary font-semibold" : ""}>
                      <strong className="text-foreground">{t.label}:</strong> ${t.price.toFixed(2)}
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
                <p className="text-sm text-muted-foreground font-body mt-1">
                  {quantity} × {selectedTicket.label} @ ${selectedTicket.price.toFixed(2)}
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
                    <Label htmlFor="tribal_affiliation">Tribal Affiliation</Label>
                    <Input id="tribal_affiliation" value={form.tribal_affiliation} onChange={(e) => update("tribal_affiliation", e.target.value)} />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="ticket_type">Ticket Type *</Label>
                      <Select value={form.ticket_type} onValueChange={(v) => update("ticket_type", v)}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {TICKET_TYPES.map((t) => (
                            <SelectItem key={t.value} value={t.value}>
                              {t.label} — ${t.price.toFixed(2)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <Select value={form.quantity} onValueChange={(v) => update("quantity", v)}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                            <SelectItem key={n} value={String(n)}>
                              {n} ticket{n > 1 ? "s" : ""}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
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
                      <Ticket className="w-5 h-5 mr-2" />
                      {submitting
                        ? "Processing..."
                        : paymentMethod === "card"
                          ? `Submit & Pay $${total.toFixed(2)}`
                          : "Submit Registration"}
                    </Button>
                    {paymentMethod === "check" && (
                      <p className="text-xs text-muted-foreground text-center mt-2 font-body">
                        Your tickets will be held until your check is received.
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

export default ConferenceTicketsPage;

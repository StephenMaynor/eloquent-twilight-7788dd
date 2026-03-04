import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Heart } from "lucide-react";
import ncciaLogo from "@/assets/nccia-logo.jpg";
import bcbsLogo from "@/assets/bcbs-logo.png";
import affirmLogo from "@/assets/affirm-logo.png";

const fallbackSponsors = [
  { name: "North Carolina Commission of Indian Affairs", logo_url: ncciaLogo },
  { name: "BlueCross BlueShield of North Carolina", logo_url: bcbsLogo },
  { name: "Affirm Foundation, Inc.", logo_url: affirmLogo },
];

const SponsorsPage = () => {
  const [sponsors, setSponsors] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", organization: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("sponsors").select("*").eq("is_active", true).order("display_order");
      if (data) setSponsors(data);
      setLoaded(true);
    };
    fetch();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name || !form.last_name || !form.email || !form.message) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("contacts").insert({
      first_name: form.first_name,
      last_name: form.last_name,
      email: form.email,
      phone: form.phone || null,
      message: `[Organization: ${form.organization || "N/A"}]\n\n${form.message}`,
      topic: "Sponsorship",
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    } else {
      setSubmitted(true);
      toast({ title: "Thank you!", description: "We'll be in touch about sponsorship opportunities." });
    }
  };

  const allSponsors = sponsors.length > 0 ? sponsors : fallbackSponsors;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Sponsors, Partners & Affiliates</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">We are grateful to our sponsors and partners who support the Coalition's mission.</p>
          </div>

          {/* Current Sponsors */}
          <div className="max-w-4xl mx-auto mb-20">
            <div className="flex flex-wrap justify-center gap-8">
              {allSponsors.map((s: any) => (
                <div key={s.name || s.id} className="bg-card rounded-xl p-8 shadow-soft text-center w-[280px]">
                  {s.logo_url ? <img src={s.logo_url} alt={s.name} className="h-20 w-auto mx-auto mb-4 object-contain" /> : null}
                  <p className="font-heading font-semibold text-foreground">{s.name}</p>
                  {s.website && (
                    <a href={s.website} target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-body hover:underline">
                      Visit Website
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Become a Sponsor Form */}
          <section id="become-a-sponsor" className="max-w-2xl mx-auto">
            <div className="bg-card rounded-xl shadow-soft p-8 md:p-10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">Become a Sponsor</h2>
              </div>
              <p className="text-muted-foreground font-body mb-8">
                Interested in supporting the NC Indian Senior Citizen Coalition? Fill out the form below and we'll reach out with sponsorship details and opportunities.
              </p>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">Thank You for Your Interest!</h3>
                  <p className="text-muted-foreground font-body">A member of our team will be in touch shortly to discuss sponsorship opportunities.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="first_name">First Name *</Label>
                      <Input id="first_name" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} required />
                    </div>
                    <div>
                      <Label htmlFor="last_name">Last Name *</Label>
                      <Input id="last_name" value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} required />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="organization">Organization / Business Name</Label>
                    <Input id="organization" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="message">Tell us about your interest in sponsoring *</Label>
                    <Textarea id="message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required placeholder="What type of sponsorship are you interested in? Any specific events or programs?" />
                  </div>
                  <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                    {submitting ? <><Loader2 className="animate-spin mr-2" /> Submitting...</> : "Submit Sponsorship Inquiry"}
                  </Button>
                </form>
              )}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SponsorsPage;

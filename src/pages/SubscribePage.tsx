import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const SubscribePage = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ email: "", name: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.trim()) {
      toast({ title: "Please enter your email", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("subscribers").insert({
      email: form.email.trim(),
      name: form.name.trim() || null,
      source: "website",
    });
    setSubmitting(false);
    if (error) {
      if (error.code === "23505") {
        toast({ title: "You're already subscribed!", description: "This email is already on our list." });
      } else {
        toast({ title: "Error subscribing", description: error.message, variant: "destructive" });
      }
    } else {
      toast({ title: "Subscribed!", description: "Thank you for joining our mailing list." });
      setForm({ email: "", name: "" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Stay Connected</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              Subscribe to receive updates about upcoming events, conferences, and news from the North Carolina Indian Senior Citizen Coalition.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-card rounded-xl p-8 shadow-soft">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name (optional)</Label>
                  <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} placeholder="Your name" />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} placeholder="your@email.com" required />
                </div>
                <Button type="submit" disabled={submitting} className="w-full">
                  {submitting ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
              <p className="text-xs text-muted-foreground text-center mt-4 font-body">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SubscribePage;

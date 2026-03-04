import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { HelpCircle, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const faqs = [
  {
    question: "What is the North Carolina Indian Senior Citizen Coalition?",
    answer: "The NCISCC is a nonprofit organization that advocates for and supports American Indian senior citizens across North Carolina through educational programs, cultural preservation, and community services.",
  },
  {
    question: "When and where is the Annual Conference?",
    answer: "The 46th Annual Conference is scheduled for November 13, 2026, at the Sampson Expo Center (414 Warsaw Rd, Clinton, NC 28328).",
  },
  {
    question: "How can I register for the conference?",
    answer: "You can register online through our Conference Registration page. Options include individual or group attendee registration, vendor booths, program book ads, pageant registration, and ticket purchases.",
  },
  {
    question: "How much does a vendor booth cost?",
    answer: "Vendor booths are $45.00 each and include a table and one chair. Setup time is 10:00 AM to Noon. Credit cards only, no checks accepted.",
  },
  {
    question: "What are the Senior Citizens Princess Pageant requirements?",
    answer: "Contestants must be 55 years or older, a North Carolina resident, a member of a state or federally recognized tribe, sponsored by their tribal organization, and have never previously won the title. Applications must be submitted by October 10, 2026.",
  },
  {
    question: "How can I become a sponsor?",
    answer: "Visit our Sponsors page or contact us directly for sponsorship opportunities. We welcome organizations that support our mission of serving Native American senior citizens.",
  },
  {
    question: "How do I make a donation?",
    answer: "Visit our Donate page to make a one-time or recurring contribution. We accept credit card payments through our secure payment system.",
  },
  {
    question: "How can I contact the Coalition?",
    answer: "You can reach us by phone at (919) 751-4805, by email at info@ncindian.org, or by mail at 2038 White Lake Dr, Elizabethtown, NC 28337-6534. You can also use the contact form on our Contact page.",
  },
];

const FAQsPage = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.last_name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("contacts").insert({
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      email: form.email.trim(),
      topic: "FAQ",
      message: form.message.trim(),
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Error submitting question", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Question submitted!", description: "We'll get back to you soon." });
      setForm({ first_name: "", last_name: "", email: "", message: "" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Frequently Asked Questions</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
          </div>

          <div className="max-w-3xl mx-auto mb-16">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl px-6 shadow-soft border-none">
                  <AccordionTrigger className="font-heading font-semibold text-foreground text-left hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-body">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Submit a Question */}
          <div className="max-w-lg mx-auto">
            <div className="bg-card rounded-xl p-8 shadow-soft">
              <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="w-6 h-6 text-primary" />
                <h2 className="font-heading text-xl font-bold text-foreground">Don't see your question?</h2>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="faq_first">First Name *</Label>
                    <Input id="faq_first" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} maxLength={100} required />
                  </div>
                  <div>
                    <Label htmlFor="faq_last">Last Name *</Label>
                    <Input id="faq_last" value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} maxLength={100} required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="faq_email">Email *</Label>
                  <Input id="faq_email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} required />
                </div>
                <div>
                  <Label htmlFor="faq_message">Your Question *</Label>
                  <Textarea id="faq_message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} rows={4} required />
                </div>
                <Button type="submit" disabled={submitting} className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  {submitting ? "Submitting..." : "Submit Question"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FAQsPage;

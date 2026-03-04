import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Calendar, MapPin, Store, BookOpen, Ticket, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { usePricingConfig } from "@/hooks/usePricingConfig";

const fmt = (n: number) => (n % 1 === 0 ? `$${n}` : `$${n.toFixed(2)}`);

const ConferencePage = () => {
  const { data: p } = usePricingConfig();

  const boothPrice = p?.vendor_booth_price ?? 45;
  const adMin = Math.min(p?.program_ad_business_card ?? 75, p?.program_ad_quarter_page ?? 125, p?.program_ad_half_page ?? 200, p?.program_ad_full_page ?? 300);
  const adMax = Math.max(p?.program_ad_business_card ?? 75, p?.program_ad_quarter_page ?? 125, p?.program_ad_half_page ?? 200, p?.program_ad_full_page ?? 300);
  const ticketMin = Math.min(p?.ticket_full_day ?? 46, p?.ticket_banquet_only ?? 36, p?.ticket_pageant_only ?? 20);
  const ticketMax = Math.max(p?.ticket_full_day ?? 46, p?.ticket_banquet_only ?? 36, p?.ticket_pageant_only ?? 20);

  const registrationOptions = [
    {
      title: "Vendor Booth",
      desc: `Reserve a booth to showcase your products or services. ${fmt(boothPrice)} per booth.`,
      icon: Store,
      href: "/conference/vendor-booth",
      cta: "Register Booth",
      price: fmt(boothPrice),
    },
    {
      title: "Program Book Ad",
      desc: "Advertise in the conference program book. Sizes from business card to full page.",
      icon: BookOpen,
      href: "/conference/program-ad",
      cta: "Purchase Ad",
      price: `${fmt(adMin)}–${fmt(adMax)}`,
    },
    {
      title: "Conference Tickets",
      desc: "Purchase tickets for the Full Day, Banquet Only, or Pageant Only.",
      icon: Ticket,
      href: "/conference/tickets",
      cta: "Buy Tickets",
      price: `${fmt(ticketMin)}–${fmt(ticketMax)}`,
    },
    {
      title: "Princess Pageant",
      desc: "Apply for the NC Indian Senior Citizens Princess Pageant. Must meet eligibility requirements.",
      icon: Crown,
      href: "/conference/pageant",
      cta: "Apply Now",
      price: "$100",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-20 bg-hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">46th Annual Conference</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-xl font-heading italic text-primary-foreground/90 mb-2">North Carolina Indian Senior Citizen Coalition</p>
            <p className="text-2xl font-heading italic text-primary-foreground/90 mb-8">"It Is Our Time: Our Stories, Our Legacy"</p>
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 flex items-center gap-4">
                <Calendar className="w-8 h-8 text-accent flex-shrink-0" />
                <div className="text-left">
                  <p className="font-heading font-semibold">Date</p>
                  <p className="text-primary-foreground/80 font-body">Friday, November 13, 2026</p>
                </div>
              </div>
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 flex items-center gap-4">
                <MapPin className="w-8 h-8 text-accent flex-shrink-0" />
                <div className="text-left">
                  <p className="font-heading font-semibold">Location</p>
                  <p className="text-primary-foreground/80 font-body">Sampson Expo Center<br />414 Warsaw Rd, Clinton, NC 28328</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Options */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-4">Registration & Tickets</h2>
            <div className="geometric-divider w-48 mx-auto mb-4" />
            <p className="text-center text-muted-foreground font-body mb-12 max-w-2xl mx-auto">
              Choose from the options below to register, purchase tickets, or apply for the pageant.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {registrationOptions.map((item) => (
                <div key={item.href} className="bg-card rounded-xl p-8 shadow-soft hover:shadow-elevated transition-shadow flex flex-col">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-1">{item.title}</h3>
                  <span className="text-sm font-body font-semibold text-primary mb-2">{item.price}</span>
                  <p className="text-muted-foreground font-body text-sm mb-6 flex-1">{item.desc}</p>
                  <Button asChild className="w-full">
                    <Link to={item.href}>{item.cta}</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ConferencePage;

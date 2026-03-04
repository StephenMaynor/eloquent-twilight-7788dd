import { Calendar, MapPin, Users, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const registrationLinks = [
  {
    title: "Conference Registration",
    description: "Register for the 46th Annual NC Indian Senior Citizen Coalition Conference",
    href: "https://form.jotform.com/250003929605150",
    icon: Calendar,
  },
  {
    title: "Vendor Registration",
    description: "Register as a vendor for the 2026 Conference",
    href: "https://www.nciseniors.org/vendorregistration",
    icon: Users,
  },
  {
    title: "Book Advertisement",
    description: "Place an advertisement in the conference program book",
    href: "https://www.nciseniors.org/bookad",
    icon: FileText,
  },
];

export const Conference = () => {
  return (
    <section id="conference" className="py-20 bg-hero-gradient text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            46th Annual Conference
          </h2>
          <div className="w-48 mx-auto mb-6" style={{ height: 4, background: "repeating-linear-gradient(90deg, hsl(180 67% 38%) 0px, hsl(180 67% 38%) 20px, hsl(47 70% 47%) 20px, hsl(47 70% 47%) 40px, transparent 40px, transparent 50px)" }} />
          <p className="text-xl font-heading italic text-primary-foreground/90 mb-4">
            "It Is Our Time: Our Stories, Our Legacy"
          </p>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto font-body">
            Join us for the 46th Annual North Carolina Indian Senior Citizen Coalition Conference.
          </p>
        </div>

        {/* Conference Info */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 flex items-start gap-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg mb-2">Save the Date</h3>
              <p className="text-primary-foreground/90 font-body font-semibold text-lg">
                Friday, November 13, 2026
              </p>
            </div>
          </div>

          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 flex items-start gap-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg mb-2">Location</h3>
              <p className="text-primary-foreground/90 font-body">
                Sampson Expo Center<br />
                414 Warsaw Rd<br />
                Clinton, NC 28328
              </p>
            </div>
          </div>
        </div>

        {/* Registration Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {registrationLinks.map((link) => (
            <div
              key={link.title}
              className="bg-card text-card-foreground rounded-xl p-6 shadow-elevated hover:scale-105 transition-transform"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <link.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">
                {link.title}
              </h3>
              <p className="text-muted-foreground font-body mb-4">
                {link.description}
              </p>
              <Button asChild className="w-full">
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  Register Now
                </a>
              </Button>
            </div>
          ))}
        </div>

        {/* Purpose Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="font-heading text-2xl font-bold text-center mb-8">
            Conference Purpose
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Unite senior citizens, individuals, and others as resources",
              "Address health, education, cultural, spiritual, and economic needs",
              "Showcase handwork and art of American Indian senior citizens",
              "Recognize and teach Indian history and contributions",
              "Address health disparities among Indian people",
              "Motivate and encourage harmony among communities",
            ].map((purpose, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-primary-foreground/5 rounded-lg p-4"
              >
                <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-accent-foreground">
                  {index + 1}
                </span>
                <p className="text-primary-foreground/90 font-body">{purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import princessImage from "@/assets/princess-portrait.jpg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const CulturalHeritage = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Subtle geometric top border */}
      <div className="absolute top-0 left-0 right-0 h-1 geometric-divider" />

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="order-2 md:order-1 relative">
            <div className="absolute -inset-4 rounded-2xl border border-accent/20 transform rotate-1" />
            <img
              src="/lovable-uploads/bc6b7528-812a-46f4-8466-007ae8bb6cb4.jpg"
              alt="2025-2026 NC Indian Senior Citizen Princess - Ms. Sheila Jacobs"
              className="relative rounded-xl shadow-elevated w-full aspect-[3/4] object-cover"
            />
            <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground px-6 py-3 rounded-lg shadow-soft font-heading font-semibold">
              2025-2026 Princess
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <p className="text-secondary font-semibold font-body text-lg mb-3 tracking-wide uppercase">
              Cultural Heritage
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Honoring Our Traditions, Empowering Our Communities
            </h2>
            <div className="geometric-divider w-32 mb-8" />

            <p className="text-muted-foreground font-body text-lg mb-6">
              The NC Indian Senior Citizen Princess program celebrates an elder ambassador
              who carries forward the traditions and values of our ancestors, representing
              the dignity and wisdom of American Indian communities at events statewide.
            </p>

            <p className="text-muted-foreground font-body text-lg mb-8">
              Ms. Sheila Jacobs serves as the 2025-2026 Princess, inspiring future generations
              through storytelling, cultural demonstrations, and community engagement across
              North Carolina.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild className="text-lg px-6 py-5 rounded-lg">
                <Link to="/princess">Meet Our Princess</Link>
              </Button>
              <Button asChild variant="outline" className="text-lg px-6 py-5 rounded-lg border-2">
                <Link to="/conference">Attend the Conference</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle geometric bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 geometric-divider" />
    </section>
  );
};

import princessImage from "@/assets/princess-portrait.jpg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const PrincessSpotlight = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              NC Indian Senior Citizen Princess
            </h2>
            <div className="geometric-divider w-48 mx-auto mb-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/20 rounded-xl transform rotate-3" />
              <div className="absolute -inset-4 bg-secondary/10 rounded-xl transform -rotate-2" />
              <img

                alt="2025-2026 NC Indian Senior Citizen Princess - Ms. Sheila Jacobs"
                className="relative rounded-xl shadow-elevated w-full aspect-[3/4] object-cover" src="/lovable-uploads/bc6b7528-812a-46f4-8466-007ae8bb6cb4.jpg" />

            </div>

            {/* Content */}
            <div>
              <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
                2025–2026 Princess
              </div>

              <h3 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ms. Sheila Jacobs
              </h3>

              <p className="text-xl text-primary font-heading mb-6">
                North Carolina Indian Senior Citizen Princess
              </p>

              <div className="prose prose-lg text-muted-foreground font-body">
                <p className="text-justify">
                  The NC Indian Senior Citizen Princess serves as an ambassador
                  for our coalition, representing the dignity, wisdom, and cultural heritage
                  of American Indian elders across the state.
                </p>
                <p className="text-justify">

Ms. Sheila Jacobs proudly represents our community as the 2025–2026 Princess, carrying forward the traditions and values of our ancestors while inspiring future generations.

                </p>
              </div>

              <div className="mt-6">
                <Button asChild variant="outline">
                  <Link to="/princess">View Full Profile & Archives</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};
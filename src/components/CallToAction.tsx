import { Button } from "@/components/ui/button";
import { Heart, Handshake } from "lucide-react";
import { Link } from "react-router-dom";

export const CallToAction = () => {
  return (
    <section className="py-24 bg-terracotta-gradient text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Together, We Can Strengthen Our Communities
          </h2>
          <p className="font-body text-xl text-secondary-foreground/90 mb-10 max-w-2xl mx-auto">
            Your support helps us continue serving American Indian senior citizens
            throughout North Carolina. Every contribution makes a difference.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-10 py-6 rounded-lg font-semibold shadow-elevated"
              asChild
            >
              <Link to="/donate">
                <Heart className="w-5 h-5 mr-2" />
                Make a Donation
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-secondary-foreground/80 text-secondary-foreground hover:bg-secondary-foreground/10 text-lg px-10 py-6 rounded-lg font-semibold"
              asChild
            >
              <Link to="/sponsors#become-a-sponsor">
                <Handshake className="w-5 h-5 mr-2" />
                Become a Partner
              </Link>
            </Button>
          </div>

          <p className="mt-8 text-secondary-foreground/70 font-body text-base">
            The North Carolina Indian Senior Citizens Coalition is a 501(c)(3) nonprofit organization.
            All donations are tax-deductible.
          </p>
        </div>
      </div>
    </section>
  );
};

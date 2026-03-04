import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Heart, ArrowRight } from "lucide-react";
import heroSlide1 from "@/assets/hero-slide-1.jpg";
import heroSlide2 from "@/assets/hero-slide-2.jpg";
import heroSlide3 from "@/assets/hero-slide-3.jpg";

const slides = [
  { image: heroSlide1, alt: "Senior Citizens Princess ceremony on stage" },
  { image: heroSlide2, alt: "Community members gathered at banquet table" },
  { image: heroSlide3, alt: "Conference banquet dinner gathering" },
];

export const Hero = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Sliding backgrounds */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 z-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img src={slide.image} alt={slide.alt} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
      ))}

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-3 rounded-full transition-all duration-300 ${
              i === current ? "bg-accent w-10" : "bg-primary-foreground/40 w-3"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1
            className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in"
          >
            Honoring Our Elders.{" "}
            <span className="block">Strengthening Our Future.</span>
          </h1>

          <p
            className="text-xl md:text-2xl text-primary-foreground/90 font-body mb-4 animate-fade-in max-w-2xl"
            style={{ animationDelay: "0.15s" }}
          >
            The North Carolina Indian Senior Citizens Coalition unites American Indian
            elders across the state through fellowship, cultural preservation, and advocacy.
          </p>

          <p
            className="text-lg text-primary-foreground/70 font-body mb-10 animate-fade-in"
            style={{ animationDelay: "0.25s" }}
          >
            Serving communities since 1980 as a 501(c)(3) nonprofit organization.
          </p>

          <div
            className="flex flex-wrap gap-4 animate-fade-in"
            style={{ animationDelay: "0.35s" }}
          >
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6 rounded-lg"
              asChild
            >
              <a href="/donate">
                <Heart className="w-5 h-5 mr-2" />
                Support Our Elders
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground/80 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 rounded-lg"
              asChild
            >
              <a href="/about">
                Learn More
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

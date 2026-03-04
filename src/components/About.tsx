import logo from "@/assets/logo.png";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <p className="text-secondary font-semibold font-body text-lg mb-3 tracking-wide uppercase">
              About the Coalition
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Uniting American Indian Elders Across North Carolina
            </h2>
            <div className="geometric-divider w-32 mb-8" />

            <p className="text-muted-foreground font-body text-lg mb-6">
              Founded in 1980, the North Carolina Indian Senior Citizens Coalition
              brings together American Indian elders from eight state-recognized tribes
              and six urban organizations. We advocate for health, education, cultural
              preservation, and the economic wellbeing of our communities.
            </p>
            <p className="text-muted-foreground font-body text-lg mb-8">
              As a 501(c)(3) nonprofit, we serve as the unified voice for
              Native American senior citizens, partnering with tribes, government agencies,
              and community organizations to strengthen our legacy.
            </p>

            <a
              href="/about"
              className="inline-flex items-center gap-2 text-primary font-semibold font-body text-lg hover:underline underline-offset-4 transition-colors"
            >
              Read Our Full Story
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          {/* Right: Cultural motif / Logo */}
          <div className="flex items-center justify-center">
            <div className="relative">
              {/* Decorative geometric border */}
              <div className="absolute -inset-6 rounded-2xl border-2 border-accent/30" />
              <div className="absolute -inset-3 rounded-xl border border-primary/20" />
              <div className="bg-card rounded-xl p-12 shadow-elevated relative">
                <img
                  src={logo}
                  alt="North Carolina Indian Senior Citizens Coalition logo"
                  className="w-64 h-auto mx-auto"
                />
                <p className="text-center font-heading text-foreground font-semibold text-lg mt-6">
                  Preserving Our Legacy
                </p>
                <p className="text-center text-muted-foreground font-body mt-2">
                  Eight tribes and six organizations united
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

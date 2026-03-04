const stats = [
  { number: "45+", label: "Years of Service", description: "Serving communities since 1980" },
  { number: "8", label: "Tribal Nations", description: "State-recognized tribes represented" },
  { number: "6", label: "Urban Organizations", description: "Community partners statewide" },
  { number: "1000+", label: "Elders Served", description: "Annually through our programs" },
];

export const CommunityImpact = () => {
  return (
    <section className="py-24 bg-hero-gradient text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold font-body text-lg mb-3 tracking-wide uppercase">
            Our Reach
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Community Impact
          </h2>
          <div className="w-48 mx-auto mb-6" style={{
            height: 3,
            background: "repeating-linear-gradient(90deg, hsl(43 50% 55%) 0px, hsl(43 50% 55%) 24px, hsl(36 44% 94%) 24px, hsl(36 44% 94%) 48px, transparent 48px, transparent 56px)"
          }} />
          <p className="text-primary-foreground/80 font-body text-lg max-w-2xl mx-auto">
            For over four decades, the Coalition has been a cornerstone of support
            for American Indian senior citizens in North Carolina.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-count-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <p className="font-heading text-5xl md:text-6xl font-bold text-accent mb-2">
                {stat.number}
              </p>
              <p className="font-heading font-semibold text-xl text-primary-foreground mb-2">
                {stat.label}
              </p>
              <p className="text-primary-foreground/70 font-body">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

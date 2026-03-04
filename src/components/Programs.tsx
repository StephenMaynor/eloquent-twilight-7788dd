import { Calendar, Award, Users, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const programs = [
  {
    icon: Calendar,
    title: "Annual Conference",
    description:
      "Our flagship event unites elders from across North Carolina for fellowship, cultural exchange, workshops, and community celebration.",
    href: "/conference",
  },
  {
    icon: Award,
    title: "Senior Citizen Princess Program",
    description:
      "Honoring an elder ambassador who represents the dignity, wisdom, and cultural heritage of American Indian communities statewide.",
    href: "/princess",
  },
  {
    icon: Users,
    title: "Community Advocacy",
    description:
      "Partnering with tribes, government agencies, and nonprofits to address the health, education, and economic needs of our elders.",
    href: "/about",
  },
  {
    icon: Heart,
    title: "Cultural Preservation",
    description:
      "Showcasing traditional handwork, art, and storytelling that teach Indian history and celebrate the contributions of senior citizens.",
    href: "/events",
  },
];

export const Programs = () => {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-secondary font-semibold font-body text-lg mb-3 tracking-wide uppercase">
            What We Do
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Programs
          </h2>
          <div className="geometric-divider w-48 mx-auto mb-6" />
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Serving American Indian senior citizens through community programs,
            cultural events, and statewide advocacy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {programs.map((program) => (
            <Link
              key={program.title}
              to={program.href}
              className="group bg-card p-8 rounded-xl shadow-soft hover:shadow-elevated transition-all duration-300 hover:border-secondary border-2 border-transparent"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <program.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {program.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {program.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

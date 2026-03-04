import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const executiveOfficers = [
  { name: "Rev. Al Cooper Jr", tribe: "Haliwa-Saponi Tribe", role: "President" },
  { name: "Lenora Locklear", tribe: "Coharie Tribe", role: "Vice President" },
  { name: "Jewel Bissonnette", tribe: "Haliwa-Saponi Tribe", role: "Secretary" },
  { name: "Peggy Ammons", tribe: "Coharie Tribe", role: "Treasurer" },
];

const boardMembers = [
  { name: "Steve Maynor", tribe: "Coharie Tribe", role: "Technical Advisor" },
  { name: "Vickie Newton", tribe: "Coharie Tribe" },
  { name: "Larea Russ", tribe: "Cumberland County Association for Indian People" },
  { name: "Linda Tyler", tribe: "Cumberland County Association for Indian People" },
  { name: "Sylvia Johnson", tribe: "Haliwa-Saponi Tribe" },
  { name: "Valarie Richardson", tribe: "Haliwa-Saponi Tribe" },
  { name: "Vernita Ellis", tribe: "Meherrin Tribe" },
  { name: "Peggy Brewington Jacobs", tribe: "Lumbee Tribe of North Carolina" },
  { name: "Janice Schroeder", tribe: "Triangle Native American Association" },
  { name: "Jackie Young", tribe: "Waccamaw-Siouan Tribe" },
  { name: "Sue Jacobs", tribe: "Waccamaw-Siouan Tribe" },
  { name: "Jean Brown", tribe: "Waccamaw-Siouan Tribe" },
  { name: "Christina Patrick", tribe: "Waccamaw-Siouan Tribe" },
];

const vacantSeats = [
  "Eastern Band of Cherokee Indians",
  "Metrolina Native American Association",
  "Occaneechi Band of the Saponi Nation",
  "Sappony Tribe",
  "North Carolina Commission of Indian Affairs",
];

const MemberCard = ({ name, tribe, role }: { name: string; tribe: string; role?: string }) => (
  <div className="bg-card rounded-xl p-6 shadow-soft text-center hover:shadow-elevated transition-shadow">
    <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
      <span className="text-primary font-heading font-bold text-2xl">
        {name.split(" ").map((w) => w[0]).join("")}
      </span>
    </div>
    <h3 className="font-heading font-semibold text-foreground mb-1">{name}</h3>
    <p className="text-primary font-body text-sm font-medium">{tribe}</p>
    {role && <p className="text-muted-foreground font-body text-sm mt-1">{role}</p>}
  </div>
);

const BoardPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Board of Directors</h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              Our Board of Directors is composed of representatives from eight state-recognized tribes and six organizations across North Carolina.
            </p>
          </div>

          {/* Executive Officers */}
          <div className="mb-16">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">Executive Officers</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {executiveOfficers.map((m) => (
                <MemberCard key={m.name} name={m.name} tribe={m.tribe} role={m.role} />
              ))}
            </div>
          </div>

          {/* Board Members */}
          <div className="mb-16">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">Board Members</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {boardMembers.map((m) => (
                <MemberCard key={m.name} name={m.name} tribe={m.tribe} role={m.role} />
              ))}
            </div>
          </div>

          {/* Vacant Seats */}
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">Vacant Seats</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {vacantSeats.map((seat) => (
                <div key={seat} className="bg-muted rounded-xl p-5 text-center">
                  <p className="font-heading font-semibold text-muted-foreground">{seat}</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">— Vacant</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BoardPage;

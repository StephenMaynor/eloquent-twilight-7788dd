import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import memorialPhoto from "@/assets/memorial-photo.jpg";
import memorialCarol from "@/assets/memorial-carol.jpg";

const MemorialPage = () => {
  const memorials = [
    {
      name: "Jessie Leon Jacobs",
      description: "A beloved leader and pillar of the American Indian community in North Carolina. His dedication to the coalition and unwavering commitment to serving senior citizens left an indelible mark on our organization and the lives he touched.",
      photo: memorialPhoto,
    },
    {
      name: "Carol Simmons Brewington",
      description: "A devoted advocate for American Indian elders, Carol's passion for cultural preservation and community service inspired generations. Her legacy of love and leadership continues to guide our coalition's mission.",
      photo: memorialCarol,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-20 bg-warm-gradient">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                In Memoriam
              </h1>
              <div className="geometric-divider w-48 mx-auto mb-6" />
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body italic">
                Honoring those whose leadership and love shaped our coalition
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-12">
              {memorials.map((person) => (
                <div key={person.name} className="bg-card rounded-xl p-8 md:p-12 shadow-soft border border-accent/20">
                  <div className="text-center">
                    {person.photo ? (
                      <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-accent/30 shadow-lg">
                        <img src={person.photo} alt={person.name} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-16 h-16 mx-auto mb-6 relative">
                        <div className="w-8 h-12 bg-gradient-to-t from-accent/60 to-accent/20 rounded-t-full mx-auto" />
                        <div className="w-3 h-5 bg-gradient-to-t from-accent to-accent/50 rounded-t-full mx-auto -mt-2 animate-pulse" />
                      </div>
                    )}
                    
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                      {person.name}
                    </h2>
                    <div className="geometric-divider w-24 mx-auto mb-6" />
                    <p className="text-muted-foreground font-body text-lg leading-relaxed max-w-xl mx-auto">
                      {person.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <p className="font-heading text-xl italic text-foreground/80">
                "Their spirits walk beside us, their wisdom guides our path."
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MemorialPage;

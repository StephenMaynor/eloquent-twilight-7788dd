import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import princessImage from "@/assets/princess-portrait.jpg";
import { supabase } from "@/integrations/supabase/client";
import { CalendarDays, MapPin, ExternalLink } from "lucide-react";

const pastPrincesses = [
{ year: "2024–2025", name: "To Be Updated" },
{ year: "2023–2024", name: "To Be Updated" },
{ year: "2022–2023", name: "To Be Updated" },
{ year: "2021–2022", name: "To Be Updated" },
{ year: "2020–2021", name: "To Be Updated" }];


const PrincessPage = () => {
  const [itinerary, setItinerary] = useState<any[]>([]);

  useEffect(() => {
    supabase
      .from("princess_itinerary")
      .select("*")
      .order("event_date", { ascending: true })
      .then(({ data }) => setItinerary(data || []));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Current Princess */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                NC Indian Senior Citizen Princess
              </h1>
              <div className="geometric-divider w-48 mx-auto mb-6" />
            </div>

            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
              {/* Gallery */}
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute -inset-3 bg-accent/20 rounded-xl transform rotate-2" />
                  <div className="absolute -inset-3 bg-secondary/10 rounded-xl transform -rotate-1" />
                  <img

                    alt="Ms. Sheila Jacobs - 2025-2026 Princess"
                    className="relative rounded-xl shadow-elevated w-full aspect-[3/4] object-cover" src="/lovable-uploads/b9265f03-c639-4d08-bb12-1fcf053c16e2.jpg" />

                </div>
              </div>

              {/* Bio */}
              <div>
                <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
                  Current Princess • 2025–2026
                </div>
                <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                  Ms. Sheila Jacobs
                </h2>
                <div className="prose prose-lg text-muted-foreground font-body space-y-4">
                  <p>
                    The NC Indian Senior Citizen Princess serves as an ambassador
                    for our coalition, representing the dignity, wisdom, and cultural heritage
                    of American Indian elders across the state.
                  </p>
                  <p>
                    Ms. Sheila Jacobs proudly represents our community as the 2025–2026
                    NC Indian Senior Citizen Princess, carrying forward the traditions
                    and values of our ancestors while inspiring future generations.
                  </p>
                  <p>
                    The Princess participates in various tribal events, conferences, and
                    community gatherings throughout North Carolina, serving as a beacon
                    of cultural pride and elder advocacy.
                  </p>
                </div>

                <div className="mt-8 p-6 bg-muted rounded-lg border-l-4 border-accent">
                  <p className="font-heading text-lg italic text-foreground">
                    "Honoring our past, celebrating our present, inspiring our future."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Itinerary */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold text-foreground text-center mb-8">
              Princess Itinerary
            </h2>
            <div className="max-w-3xl mx-auto">
              {itinerary.length === 0 ? (
                <div className="bg-muted rounded-xl p-8 text-center">
                  <p className="text-muted-foreground font-body">No upcoming appearances scheduled yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {itinerary.map((item) => (
                    <div key={item.id} className="bg-background rounded-xl p-6 shadow-soft border border-border flex items-start gap-5">
                      <div className="bg-secondary text-secondary-foreground rounded-lg p-3 text-center min-w-[70px]">
                        <p className="font-heading text-lg font-bold">
                          {new Date(item.event_date).toLocaleDateString("en-US", { day: "numeric" })}
                        </p>
                        <p className="font-body text-xs uppercase">
                          {new Date(item.event_date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                        </p>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading text-lg font-bold text-foreground mb-1">
                          {item.event_link ? (
                            <a href={item.event_link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                              {item.event_title} <ExternalLink className="w-4 h-4" />
                            </a>
                          ) : item.event_title}
                        </h3>
                        <p className="text-muted-foreground font-body flex items-center gap-1">
                          <MapPin className="w-4 h-4 shrink-0" /> {item.location_name}
                        </p>
                        <p className="text-muted-foreground/70 font-body text-sm mt-0.5">{item.location_address}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Princess Archive */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold text-foreground text-center mb-8">
              Princess Archive
            </h2>
            <div className="max-w-3xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastPrincesses.map((p) =>
              <div key={p.year} className="bg-card rounded-xl p-6 shadow-soft text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-primary font-heading font-bold text-sm">{p.year.slice(0, 4)}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-foreground">{p.year}</h3>
                  <p className="text-muted-foreground font-body text-sm mt-1">{p.name}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>);

};

export default PrincessPage;
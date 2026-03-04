import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const EventsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Events
            </h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Upcoming */}
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Upcoming Events</h2>
            <div className="bg-card rounded-xl p-8 shadow-soft mb-12">
              <div className="flex items-start gap-6">
                <div className="bg-secondary text-secondary-foreground rounded-lg p-4 text-center min-w-[80px]">
                  <p className="font-heading text-2xl font-bold">13</p>
                  <p className="font-body text-sm">NOV 2026</p>
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                    46th Annual Conference
                  </h3>
                  <p className="text-muted-foreground font-body mb-1">Sampson Expo Center • Clinton, NC</p>
                  <p className="text-muted-foreground font-body">
                    Join us for our annual gathering celebrating American Indian elders.
                  </p>
                </div>
              </div>
            </div>

            {/* Past Events */}
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Past Events Archive</h2>
            <div className="bg-muted rounded-xl p-8 text-center">
              <p className="text-muted-foreground font-body">
                Past event archives and photo galleries will be available soon.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EventsPage;

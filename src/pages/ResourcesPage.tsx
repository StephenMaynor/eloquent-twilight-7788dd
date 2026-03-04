import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ExternalLink } from "lucide-react";

const resources = [
  { name: "NC Commission of Indian Affairs", url: "https://ncadmin.nc.gov/about-doa/american-indian-affairs" },
  { name: "Administration for Community Living", url: "https://acl.gov/" },
  { name: "Indian Health Service", url: "https://www.ihs.gov/" },
  { name: "National Indian Council on Aging", url: "https://www.nicoa.org/" },
];

const ResourcesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Resources & Links
            </h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {resources.map((r) => (
              <a
                key={r.name}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-card rounded-lg p-5 shadow-soft hover:shadow-elevated transition-shadow group"
              >
                <span className="font-body font-medium text-foreground group-hover:text-primary transition-colors">{r.name}</span>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResourcesPage;

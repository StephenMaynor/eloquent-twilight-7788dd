import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Programs } from "@/components/Programs";
import { CommunityImpact } from "@/components/CommunityImpact";
import { CulturalHeritage } from "@/components/CulturalHeritage";
import { CallToAction } from "@/components/CallToAction";
import { Partners } from "@/components/Partners";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <CommunityImpact />
        <CulturalHeritage />
        <CallToAction />
        <Partners />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

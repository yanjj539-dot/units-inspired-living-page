import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Locations } from "./components/Locations";
import { InclusiveLiving } from "./components/InclusiveLiving";
import { FeatureGrid } from "./components/FeatureGrid";
import { UnitCards } from "./components/UnitCards";
import { CommunitySection } from "./components/CommunitySection";
import { BrandValues } from "./components/BrandValues";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-brand-cream text-brand-black selection:bg-brand-yellow selection:text-brand-black">
      <Header />
      <main>
        <Hero />
        <Locations />
        <InclusiveLiving />
        <FeatureGrid />
        <UnitCards />
        <CommunitySection />
        <BrandValues />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

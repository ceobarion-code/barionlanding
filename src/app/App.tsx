import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { BenefitsSection } from "./components/BenefitsSection";
import { CasesSection } from "./components/CasesSection";
import { ClientsSection } from "./components/ClientsSection";
import { MediaSection } from "./components/MediaSection";
import { AstanaHubSection } from "./components/AstanaHubSection";
import { StartupsSection } from "./components/StartupsSection";
import { CertificatesSection } from "./components/CertificatesSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { NehabarPage } from "./components/NehabarPage";

export default function App() {
  const pathname =
    typeof window !== "undefined"
      ? window.location.pathname.replace(/\/$/, "") || "/"
      : "/";

  if (pathname === "/nehabar") {
    return <NehabarPage />;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturesSection />
        <AstanaHubSection />
        <StartupsSection />
        <CertificatesSection />
        <CasesSection />
        <ClientsSection />
        <MediaSection />
        <BenefitsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

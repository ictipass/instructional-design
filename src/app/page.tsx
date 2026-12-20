import { AboutSection } from "../components/landing/about-section";
import { CtaSection } from "../components/landing/cta-section";
import { FeaturesSection } from "../components/landing/features-section";
import { Footer } from "../components/landing/footer";
import { HeroSection } from "../components/landing/hero-section";
import { Navbar } from "../components/landing/navbar";
import { WorkflowSection } from "../components/landing/workflow-section";

/**
 * Public landing page for the ITF Instructional Design System (IDS).
 */
export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <WorkflowSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

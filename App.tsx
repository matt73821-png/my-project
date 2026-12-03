import { FaqSection, Footer } from './components/FaqSection';
import { FreeStarterKitSection } from './components/FreeStarterKitSection';
import { HelpWidget } from './components/HelpWidget';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { InteractiveDemoSection } from './components/InteractiveDemoSection';
import { Navbar } from './components/Navbar';
import { ProblemSection } from './components/ProblemSection';
import { ToolkitOfferSection } from './components/ToolkitOfferSection';
import { WhatsIncludedSection } from './components/WhatsIncludedSection';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0B0F14] text-[#F8FAFC]">
      <Navbar />

      <main>
        <HeroSection />
        <ProblemSection />
        <WhatsIncludedSection />
        <InteractiveDemoSection />
        <HowItWorksSection />
        <FreeStarterKitSection />
        <ToolkitOfferSection />
        <FaqSection />
      </main>

      <Footer />

      <HelpWidget />
    </div>
  );
}

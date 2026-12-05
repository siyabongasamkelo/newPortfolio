import { Navbar } from "@/features/navbar/Navbar";
import { HeroSection } from "@/features/hero/HeroSection";
import { JourneySection } from "@/features/journey/JourneySection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { ArchitectureSection } from "@/features/architecture/ArchitectureSection";
import { DesignShowcaseSection } from "@/features/design/DesignShowcaseSection";
import { ContactFooter } from "@/features/contact/ContactFooter";

export function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-zinc-950 text-white selection:bg-amber-500/30">
      <Navbar />
      <main>
        <HeroSection />
        <JourneySection />
        <ProjectsSection />
        <ArchitectureSection />
        <DesignShowcaseSection />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;

import Navbar from "@/components/sections/Navbar";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AiWorkflowsSection from "@/components/sections/AiWorkflowsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import MagneticMorphStack from "@/components/ui/MagneticMorphStack";
import LayeredPanelReveal from "@/components/ui/LayeredPanelReveal";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#020408] text-white selection:bg-[#00d2ff]/30 selection:text-white">
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 40% at 50% 0%, rgba(0,112,243,0.14), transparent 70%), radial-gradient(40% 30% at 90% 100%, rgba(0,255,136,0.06), transparent 70%)",
        }}
      />

      <Navbar />

      <div className="relative z-10">
        <MagneticMorphStack />

        <div className="mx-auto max-w-[1600px] px-4 py-20 md:px-8 lg:px-10">
          <ProjectsSection />
        </div>

        <LayeredPanelReveal />

        <div className="mx-auto max-w-[1600px] space-y-24 px-4 py-24 md:px-8 lg:px-10">
          <AiWorkflowsSection />
          <ExperienceSection />
          <ContactSection />
        </div>

        <Footer />
      </div>
    </main>
  );
}
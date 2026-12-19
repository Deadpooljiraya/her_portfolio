"use client";

import React from "react";
import CinematicBackground from "@/components/background/CinematicBackground";
import WaterRipple from "@/components/ui/WaterRipple";
import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import AuroraLights from "@/components/ui/AuroraLights";
import GlowOrb from "@/components/ui/GlowOrb";
import Chapter from "@/components/ui/Chapter";
import HeaderRow from "@/components/sections/HeaderRow";
import HeroRow from "@/components/sections/HeroRow";
import StatsRow from "@/components/sections/StatsRow";
import VisualsRow from "@/components/sections/VisualsRow";
import PillarsRow from "@/components/sections/PillarsRow";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AiWorkflowsSection from "@/components/sections/AiWorkflowsSection";
import InteractiveLab from "@/components/sections/InteractiveLab";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import RoadmapSection from "@/components/sections/RoadmapSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#020408] text-white selection:bg-[#00ff88]/30 selection:text-[#00ff88] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <AuroraLights />
      <WaterRipple />

      <GlowOrb color="blue" size={980} className="-top-44 -left-64 opacity-95" />
      <GlowOrb color="green" size={1040} className="top-1/4 -right-64 opacity-90" />
      <GlowOrb color="blue" size={920} className="top-2/3 -left-56 opacity-90" />
      <GlowOrb color="green" size={980} className="top-[85%] -right-56 opacity-88" />

      <CinematicBackground />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16 pt-24 pb-12 flex flex-col gap-16">
        
        {/* Opening Hero & Telemetry (No Chapter Header) */}
        <section id="overview" className="scroll-mt-24 flex flex-col gap-8">
          <HeaderRow />
          <HeroRow />
          <StatsRow />
          <VisualsRow />
          <PillarsRow />
        </section>

        {/* CHAPTER 01: Directly above Retail Achievements */}
        <Chapter
          id="projects"
          index={1}
          total={6}
          tag="CHAPTER 01 // PRODUCTION BUILDS"
          label="Retail Systems, Leadership"
          variant="rise3d"
        >
          <ProjectsSection />
        </Chapter>

        {/* CHAPTER 02: Directly above AI Workflows */}
        <Chapter
          id="ai-systems"
          index={2}
          total={6}
          tag="CHAPTER 02 // PRODUCTION BUILDS"
          label="Enterprise Automation & AI Systems"
          variant="slide"
        >
          <AiWorkflowsSection />
        </Chapter>

        {/* CHAPTER 03: Neural Lab */}
        <Chapter
          id="lab"
          index={3}
          total={6}
          tag="CHAPTER 03 // NEURAL SIMULATION"
          label="Interactive Diagnostic & Optimization Lab"
          variant="curtain"
        >
          <InteractiveLab />
        </Chapter>

        {/* CHAPTER 04: Skills & AI Progression */}
        <Chapter
          id="roadmap"
          index={4}
          total={6}
          tag="CHAPTER 04 // ARSENAL & PROGRESSION"
          label="Skills Matrix & AI Roadmap"
          variant="rise"
        >
          <SkillsSection />
          <RoadmapSection />
        </Chapter>

        {/* CHAPTER 05: Resume */}
        <Chapter
          id="resume"
          index={5}
          total={6}
          tag="CHAPTER 05 // PROFESSIONAL PROFILE"
          label="Experience & Verified Resume"
          variant="zoom"
        >
          <ExperienceSection />
        </Chapter>

        {/* CHAPTER 06: Contact */}
        <Chapter
          id="contact"
          index={6}
          total={6}
          tag="CHAPTER 06 // INITIALIZE CONTACT"
          label="Let’s Build Something Intelligent"
          variant="rise"
          exit={false}
        >
          <ContactSection />
        </Chapter>

      </div>

      <Footer />
    </main>
  );
}
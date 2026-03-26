"use client";

import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import FullscreenMenu from "@/components/FullscreenMenu";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import ChatWithNanda from "@/components/ChatWithNanda";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <HeroSection
          onMenuOpen={() => setMenuOpen(true)}
          chatCard={<ChatWithNanda variant="card" />}
        />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
        <FooterSection />
      </main>
      {/* Mobile floating button + chat modal (page-level for proper positioning) */}
      <ChatWithNanda />
    </>
  );
}

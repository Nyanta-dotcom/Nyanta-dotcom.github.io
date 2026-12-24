"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import AboutSection from "@/components/sections/about";
import SkillsSection from "@/components/sections/skills";
import FocusSection from "@/components/sections/focus";
import HonorsSection from "@/components/sections/honors";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main className={cn("canvas-overlay-mode")}>
        <HeroSection />
        <AboutSection />
        <FocusSection />
        <SkillsSection />
        <ProjectsSection />
        <HonorsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;

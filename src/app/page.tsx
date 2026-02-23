"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ResumeSection from "@/components/ResumeSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="bg-[#0a0a0f] text-gray-300 scroll-smooth">
      <Navbar />

      {/* HERO */}
      <section id="hero" className="min-h-screen px-8 pt-20">
        <Hero />
      </section>

      {/* PROJECTS */}
      <section id="projects" className="min-h-screen px-8 pt-20">
        <ProjectsSection />
      </section>

      {/* SKILLS */}
      <section id="skills" className="min-h-screen px-8 pt-20">
        <SkillsSection />
      </section>

      {/* RESUME */}
      {/* <section
        id="resume"
        className="scroll-mt-20 min-h-[calc(100vh-64px)] px-8 pt-20 pb-20 flex items-center"
      >
        <div className="w-full">
          <ResumeSection />
        </div>
      </section> */}

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-20 min-h-[calc(100vh-64px)] px-8 pt-20 pb-20 flex items-center"
      >
        <div className="w-full">
          <ContactSection />
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-20 min-h-[calc(100vh-64px)] px-8 pt-20 pb-20 flex items-center"
      >
        <div className="w-full">
          <AboutSection />
        </div>
      </section>

      <Footer />
    </div>
  );
}


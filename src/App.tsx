/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navigation } from './components/Navigation.tsx';
import { Hero } from './components/Hero.tsx';
import { FeaturedProjects } from './components/FeaturedProjects.tsx';
import { DevelopmentPrinciples } from './components/DevelopmentPrinciples.tsx';
import { ExperienceSection } from './components/ExperienceSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { ProjectModal } from './components/ProjectModal.tsx';
import { ResumeModal } from './components/ResumeModal.tsx';
import { CyberCursorTrail } from './components/CyberCursorTrail.tsx';
import { CyberScrollHUD } from './components/CyberScrollHUD.tsx';
import { CyberGridBackground } from './components/CyberGridBackground.tsx';
import { Project } from './types.ts';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleContactClick = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050907] text-[#FAFAFA] font-sans selection:bg-[#A3CB20]/30 selection:text-[#C7E660] relative overflow-x-hidden">
      {/* Global Interactive 3D Warping Cyber Grid Background */}
      <CyberGridBackground />

      {/* Global Three.js Cybernetic Cursor Particle Trail */}
      <CyberCursorTrail />

      {/* Floating Cybernetic Scroll HUD Tracker */}
      <CyberScrollHUD />

      {/* Top Navigation */}
      <Navigation onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section with Oversized Name, Live Terminal & 3D Globe */}
        <Hero onContactClick={handleContactClick} />

        {/* 02 Featured Projects */}
        <FeaturedProjects onSelectProject={(project) => setSelectedProject(project)} />

        {/* 03 Development Principles */}
        <DevelopmentPrinciples />

        {/* 04 Experience */}
        <ExperienceSection />

        {/* 05 Let's Connect */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Architectural Inspector Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Full Resume & CV Download Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

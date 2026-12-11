import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { CyberGlobe } from './CyberGlobe.tsx';
import { LiveTerminal } from './LiveTerminal.tsx';
import { CyberTerrain } from './CyberTerrain.tsx';
import { MagneticButton } from './MagneticButton.tsx';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden cyber-bg"
    >
      {/* Background Cyber Terrain Elevation Lines */}
      <CyberTerrain />

      {/* Background Radial Light Bursts */}
      <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-[#A3CB20]/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-[#C7E660]/5 rounded-full blur-[80px] pointer-events-none -z-10" />

      {/* Far Left Vertical Edge Tag: BUILD • CODE • INNOVATE */}
      <div className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-6 select-none pointer-events-none opacity-60 hover:opacity-100 transition-opacity">
        <div className="text-[10px] font-mono tracking-[0.25em] text-[#64746B] [writing-mode:vertical-lr] rotate-180 flex items-center gap-2">
          <span>BUILD</span>
          <span className="w-1 h-1 rounded-full bg-[#A3CB20]" />
          <span>CODE</span>
          <span className="w-1 h-1 rounded-full bg-[#A3CB20]" />
          <span>INNOVATE</span>
        </div>
        <div className="w-4 h-7 rounded-full border border-[#1F2C23] flex items-center justify-center">
          <span className="w-1 h-2 rounded-full bg-[#A3CB20] animate-pulse" />
        </div>
      </div>

      {/* Main Hero Container */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Column: Introduction & Primary Headline (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Tag: / Hi, I'm */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#101612]/80 border border-[#1F2C23] text-xs font-mono text-[#A3CB20]">
              <span className="text-[#64746B]">/</span>
              <span>Hi, I'm</span>
            </div>

            {/* Giant Title: Priyanshu Singh */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-[#FAFAFA] leading-[1.08] font-display min-h-[1.1em]">
              Priyanshu{' '}
              <span className="text-[#C7E660] text-glow relative inline-block">
                Singh
              </span>
            </h1>

            {/* Sub-headline: Role */}
            <p className="text-lg sm:text-xl font-medium text-[#FAFAFA]/90 tracking-tight">
              Full Stack Developer &amp; AI Enthusiast
            </p>

            {/* Bio paragraph */}
            <p className="text-sm sm:text-base text-[#A3A3A3] max-w-xl leading-relaxed font-normal">
              I build modern web applications and explore AI/ML solutions to create impactful and scalable products.
            </p>

            {/* Action Magnetic CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#projects">
                <MagneticButton
                  className="group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#C7E660] text-[#050907] font-semibold text-xs sm:text-sm tracking-wide shadow-[0_0_25px_rgba(199,230,96,0.35)] hover:bg-[#D5F275] hover:shadow-[0_0_35px_rgba(199,230,96,0.6)] cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </MagneticButton>
              </a>

              <MagneticButton
                onClick={onContactClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#101612] text-[#FAFAFA] border border-[#1F2C23] font-medium text-xs sm:text-sm hover:border-[#A3CB20]/60 hover:text-[#C7E660] hover:shadow-[0_0_15px_rgba(163,203,32,0.15)] cursor-pointer"
              >
                <span>Contact Me</span>
                <Mail size={14} className="text-[#A3CB20]" />
              </MagneticButton>
            </div>

            {/* Scroll Indicator */}
            <div className="pt-6 hidden sm:flex items-center gap-2 text-xs font-mono text-[#64746B]">
              <div className="w-3.5 h-6 rounded-full border border-[#1F2C23] flex items-start justify-center p-0.5">
                <span className="w-1 h-1.5 rounded-full bg-[#A3CB20] animate-bounce" />
              </div>
              <span>Scroll to explore</span>
            </div>
          </div>

          {/* Right Column: Live Terminal + 3D Cyber Globe (6 cols) */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center pb-4 sm:pb-16">
            
            {/* 3D Cybernetic Globe */}
            <div className="relative w-full flex flex-col sm:flex-row items-center justify-center">
              <CyberGlobe size={480} profileSrc="/profile.png" />

              {/* Floating Live Terminal Window below/bottom-left of globe area */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-14 sm:left-4 z-20 scale-95 sm:scale-100 origin-bottom-left w-full sm:w-auto flex justify-center">
                <LiveTerminal />
              </div>
            </div>

            {/* Far Right Cyber Callouts */}
            <div className="hidden xl:flex absolute -right-8 top-8 flex-col items-end gap-5 select-none pointer-events-none">
              <div className="text-right space-y-0.5">
                <div className="text-xs font-mono tracking-widest text-[#A3A3A3] font-semibold">CODE</div>
                <div className="text-xs font-mono tracking-widest text-[#A3A3A3] font-semibold">BUILD</div>
                <div className="text-xs font-mono tracking-widest text-[#C7E660] font-semibold">IMPROVE</div>
                <div className="w-6 h-[2px] bg-[#A47246] ml-auto mt-1" />
              </div>

              <div className="p-2.5 rounded-lg border border-[#1F2C23] bg-[#101612]/75 backdrop-blur-sm text-[11px] font-mono text-[#A3A3A3] space-y-1">
                <div className="text-[#A3CB20]">&gt; Always learning</div>
                <div className="text-[#C7E660]">&gt; Always building</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

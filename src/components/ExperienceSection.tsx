import React, { useState } from 'react';
import { Briefcase, ChevronLeft, ChevronRight, Calendar, MapPin, CheckCircle, ArrowRight, GraduationCap, BookOpen } from 'lucide-react';
import { EXPERIENCES, EDUCATION } from '../data/portfolioData.ts';

export const ExperienceSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? EXPERIENCES.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === EXPERIENCES.length - 1 ? 0 : prev + 1));
  };

  const currentExp = EXPERIENCES[currentIndex];

  return (
    <section id="experience" className="py-16 border-t border-[#1F2C23]/60 bg-[#050907] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: 04 Experience & Education */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-mono font-bold text-[#A3CB20] px-2 py-0.5 rounded border border-[#1F2C23] bg-[#101612]">
                04
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] font-display">
                Experience &amp; Education
              </h2>
            </div>
            <div className="text-xs text-[#FAFAFA]/90 font-medium">
              My Journey &amp; Academic Background
            </div>
            <p className="text-xs text-[#A3A3A3] mt-0.5 max-w-xl">
              A timeline of my professional journey, software engineering roles, and academic foundation.
            </p>
          </div>

          {/* Controls: Prev/Next Buttons + Pagination Dots */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 mr-2">
              {EXPERIENCES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === i ? 'w-5 bg-[#C7E660]' : 'w-1.5 bg-[#1F2C23] hover:bg-[#64746B]'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={prev}
              aria-label="Previous experience"
              className="w-8 h-8 rounded-full border border-[#1F2C23] bg-[#101612] flex items-center justify-center text-[#A3A3A3] hover:text-[#FAFAFA] hover:border-[#A3CB20]/40 transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              aria-label="Next experience"
              className="w-8 h-8 rounded-full border border-[#1F2C23] bg-[#101612] flex items-center justify-center text-[#A3A3A3] hover:text-[#FAFAFA] hover:border-[#A3CB20]/40 transition-colors cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Experience Active Card + Thumbnails Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Experience Highlight Card (8 cols) */}
          <div className="lg:col-span-8 bg-[#101612]/90 border border-[#1F2C23] hover:border-[#A3CB20]/40 rounded-2xl p-6 transition-all duration-300 relative shadow-[0_4px_25px_rgba(0,0,0,0.4)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#1F2C23]/60 gap-3">
              <div className="flex items-center gap-3.5">
                {/* Accent Box */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white border"
                  style={{
                    backgroundColor: currentExp.badgeColor || '#A47246',
                    borderColor: 'rgba(255,255,255,0.15)'
                  }}
                >
                  {currentExp.type === 'Education' ? (
                    <GraduationCap size={22} className="text-white" />
                  ) : (
                    <Briefcase size={22} className="text-white" />
                  )}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#FAFAFA] font-display">
                    {currentExp.role}
                  </h3>
                  <div className="text-xs text-[#C7E660] font-medium">
                    {currentExp.company}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-[#A3A3A3]">
                <Calendar size={13} className="text-[#A3CB20]" />
                <span>{currentExp.period}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#A3A3A3] my-4 leading-relaxed">
              {currentExp.description}
            </p>

            {/* Achievements Bullet Points */}
            <div className="space-y-2 mb-5">
              {currentExp.achievements.map((ach, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-[#FAFAFA]/90">
                  <CheckCircle size={14} className="text-[#A3CB20] shrink-0 mt-0.5" />
                  <span>{ach}</span>
                </div>
              ))}
            </div>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#1F2C23]/60">
              <span className="text-[10px] font-mono text-[#64746B] mr-1">TECH:</span>
              {currentExp.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-[11px] font-mono text-[#FAFAFA] bg-[#050907] rounded-md border border-[#1F2C23]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Timeline Selector List (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={exp.id}
                onClick={() => setCurrentIndex(idx)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  currentIndex === idx
                    ? 'bg-[#141F17] border-[#A3CB20]/70 shadow-[0_0_15px_rgba(163,203,32,0.12)]'
                    : 'bg-[#101612]/70 hover:bg-[#141C17] border-[#1F2C23]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#64746B] mb-1">
                  <span>{exp.period}</span>
                  <span className="text-[#A3CB20]">{exp.type}</span>
                </div>
                <div className="text-xs font-bold text-[#FAFAFA]">
                  {exp.role}
                </div>
                <div className="text-[11px] text-[#A3A3A3]">
                  {exp.company}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Dedicated Education Section Card */}
        <div className="mt-8 bg-[#101612]/80 border border-[#1F2C23] hover:border-[#A3CB20]/40 rounded-2xl p-6 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#1F2C23]/60 gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#15803D] text-white border border-white/15">
                <GraduationCap size={22} className="text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#A3CB20]/15 text-[#C7E660] border border-[#A3CB20]/30 font-semibold uppercase">
                    Education
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#FAFAFA] font-display">
                  {EDUCATION.institution}
                </h3>
                <div className="text-xs text-[#C7E660] font-medium">
                  {EDUCATION.degree}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#A3A3A3]">
              <Calendar size={13} className="text-[#A3CB20]" />
              <span>{EDUCATION.batch}</span>
            </div>
          </div>

          <div className="pt-4 text-xs leading-relaxed">
            <span className="text-[#FAFAFA] font-semibold">Relevant Coursework: </span>
            <span className="text-[#A3A3A3]">{EDUCATION.coursework}</span>
          </div>
        </div>

      </div>
    </section>
  );
};

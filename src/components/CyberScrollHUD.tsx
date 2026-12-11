import React, { useState, useEffect } from 'react';

export const CyberScrollHUD: React.FC = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);

  const sections = [
    { id: 'home', label: '01 HERO' },
    { id: 'projects', label: '02 PROJECTS' },
    { id: 'skills', label: '03 SKILLS' },
    { id: 'experience', label: '04 EXP' },
    { id: 'contact', label: '05 CONNECT' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      const pct = totalScroll > 0 ? (current / totalScroll) * 100 : 0;
      setScrollPercent(pct);

      // Detect active section
      const scrollPos = window.scrollY + 250;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSectionIndex(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 select-none pointer-events-auto">
      {/* Active Section Telemetry Label */}
      <div className="text-[9px] font-mono tracking-widest text-[#A3CB20] px-2 py-0.5 rounded bg-[#101612]/90 border border-[#1F2C23] shadow-[0_0_12px_rgba(163,203,32,0.2)]">
        {sections[activeSectionIndex]?.label || '01 HERO'}
      </div>

      {/* Vertical Track & Scrubber */}
      <div className="relative w-[3px] h-36 bg-[#101612] border border-[#1F2C23] rounded-full overflow-hidden flex flex-col justify-start">
        {/* Glowing Filled Progress Bar */}
        <div
          className="w-full bg-gradient-to-b from-[#A3CB20] to-[#C7E660] shadow-[0_0_8px_#C7E660] transition-all duration-75 ease-out rounded-full"
          style={{ height: `${Math.min(100, Math.max(8, scrollPercent))}%` }}
        />
      </div>

      {/* Section Quick Jump Pips */}
      <div className="flex flex-col gap-2">
        {sections.map((sec, idx) => {
          const isActive = activeSectionIndex === idx;
          return (
            <button
              key={sec.id}
              onClick={() => scrollTo(sec.id)}
              title={sec.label}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#C7E660] scale-125 shadow-[0_0_8px_#C7E660]'
                  : 'bg-[#1F2C23] hover:bg-[#64746B]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};

import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#1F2C23]/60 bg-[#050907] py-6 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#64746B]">
        
        {/* Left Copyright */}
        <div className="flex items-center gap-3">
          <span>&copy; 2026 Priyanshu Singh. All rights reserved.</span>
        </div>

        {/* Right Heartbeat & Coffee Line */}
        <div className="flex items-center gap-3">
          {/* Glowing Green ECG Pulse Line SVG */}
          <div className="flex items-center gap-1.5 text-[#C7E660]">
            <svg width="34" height="14" viewBox="0 0 34 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M1 7 H8 L11 1 L16 13 L20 4 L23 10 L26 7 H33"
                stroke="#C7E660"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[#A3A3A3] text-xs">
              Built with <Heart size={12} className="inline text-[#EF4444] mx-0.5 fill-[#EF4444]" /> and a lot of coffee.
            </span>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-7 h-7 rounded-lg border border-[#1F2C23] bg-[#101612] flex items-center justify-center text-[#A3A3A3] hover:text-[#C7E660] hover:border-[#A3CB20]/40 transition-colors ml-2 cursor-pointer"
          >
            <ArrowUp size={13} />
          </button>
        </div>

      </div>
    </footer>
  );
};

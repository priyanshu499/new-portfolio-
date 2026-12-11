import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData.ts';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-14 border-t border-[#1F2C23]/60 bg-[#050907] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: 05 What People Say */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-[#A3CB20] px-2 py-0.5 rounded border border-[#1F2C23] bg-[#101612]">
              05
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] font-display">
              What People <span className="text-[#C7E660]">Say</span>
            </h2>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-8 h-8 rounded-full border border-[#1F2C23] bg-[#101612] flex items-center justify-center text-[#A3A3A3] hover:text-[#FAFAFA] hover:border-[#A3CB20]/40 transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-8 h-8 rounded-full border border-[#1F2C23] bg-[#101612] flex items-center justify-center text-[#A3A3A3] hover:text-[#FAFAFA] hover:border-[#A3CB20]/40 transition-colors cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Testimonial Active Display Card */}
        <div className="bg-[#101612]/90 border border-[#1F2C23] hover:border-[#A3CB20]/40 rounded-2xl p-6 sm:p-8 transition-all duration-300 relative shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Quote Body (8 cols) */}
            <div className="md:col-span-8 flex items-start gap-4">
              <span className="text-4xl sm:text-5xl font-serif text-[#C7E660] leading-none select-none">
                “
              </span>
              <p className="text-sm sm:text-base text-[#FAFAFA]/90 italic leading-relaxed pt-1">
                {current.quote}
              </p>
            </div>

            {/* Author Profile & Rating (4 cols) */}
            <div className="md:col-span-4 flex items-center justify-start md:justify-end gap-3.5 md:border-l md:border-[#1F2C23]/60 md:pl-6">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#A3CB20]/50 shrink-0 bg-[#050907]">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <div className="text-sm font-bold text-[#FAFAFA]">
                  {current.name}
                </div>
                <div className="text-xs text-[#A3A3A3]">
                  {current.role}
                </div>
                {/* 5 Lime/Gold Stars */}
                <div className="flex items-center gap-1 mt-1 text-[#C7E660]">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === i ? 'w-6 bg-[#C7E660]' : 'w-1.5 bg-[#1F2C23] hover:bg-[#64746B]'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

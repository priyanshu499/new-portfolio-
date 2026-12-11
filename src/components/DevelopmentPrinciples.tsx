import React, { useState, useEffect, useRef } from 'react';
import { Code, Monitor, Zap, Palette, Heart, CheckCircle2, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRINCIPLES } from '../data/portfolioData.ts';
import { Principle } from '../types.ts';
import { NeuralSynapseMatrix } from './NeuralSynapseMatrix.tsx';

gsap.registerPlugin(ScrollTrigger);

export const DevelopmentPrinciples: React.FC = () => {
  const [selectedPrinciple, setSelectedPrinciple] = useState<Principle | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.children;
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 45,
            rotationX: 14,
            rotationZ: (i: number) => (i % 2 === 0 ? -3 : 3),
            scale: 0.94,
            transformPerspective: 800,
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            rotationZ: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getPrincipleIcon = (name: string) => {
    switch (name) {
      case 'code':
        return <Code size={20} className="text-[#A3CB20]" />;
      case 'monitor':
        return <Monitor size={20} className="text-[#A3CB20]" />;
      case 'zap':
        return <Zap size={20} className="text-[#C7E660]" />;
      case 'palette':
        return <Palette size={20} className="text-[#A3CB20]" />;
      case 'heart':
        return <Heart size={20} className="text-[#C7E660]" />;
      default:
        return <Code size={20} className="text-[#A3CB20]" />;
    }
  };

  return (
    <section ref={sectionRef} id="skills" className="py-16 border-t border-[#1F2C23]/60 bg-[#050907] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: 03 Development Principles */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-mono font-bold text-[#A3CB20] px-2 py-0.5 rounded border border-[#1F2C23] bg-[#101612]">
              03
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] font-display">
              Development <span className="text-[#C7E660]">Principles</span>
            </h2>
          </div>
          <div className="text-xs text-[#FAFAFA]/90 font-medium">
            How I Build Products
          </div>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            My approach to building products is guided by these core principles.
          </p>
        </div>

        {/* 5 Principle Cards in a responsive grid/row with 3D perspective */}
        <div 
          ref={cardsRef} 
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 [perspective:1000px]"
        >
          {PRINCIPLES.map((principle) => {
            const isSelected = selectedPrinciple?.id === principle.id;
            return (
              <div
                key={principle.id}
                onClick={() => setSelectedPrinciple(isSelected ? null : principle)}
                className={`group relative p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#141F17] border-[#A3CB20] shadow-[0_0_20px_rgba(163,203,32,0.18)]'
                    : 'bg-[#101612]/80 hover:bg-[#141C17] border-[#1F2C23] hover:border-[#A3CB20]/40'
                }`}
              >
                <div>
                  {/* Principle Icon */}
                  <div className="w-9 h-9 rounded-lg bg-[#050907] border border-[#1F2C23] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    {getPrincipleIcon(principle.iconName)}
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-semibold text-[#FAFAFA] group-hover:text-[#C7E660] transition-colors mb-1">
                    {principle.title}
                  </h3>

                  {/* Subtitle / Microcopy */}
                  <p className="text-[11px] text-[#A3A3A3] leading-relaxed">
                    {principle.subtitle}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-[#1F2C23]/60 flex items-center justify-between text-[10px] font-mono text-[#64746B] group-hover:text-[#A3CB20]">
                  <span>{principle.number}</span>
                  <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Principle Deep Dive Card (expands when a card is clicked) */}
        {selectedPrinciple && (
          <div className="mt-5 p-5 rounded-xl bg-[#101612] border border-[#A3CB20]/40 shadow-[0_0_25px_rgba(163,203,32,0.1)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#C7E660]" />
                <span className="text-sm font-bold text-[#FAFAFA]">
                  {selectedPrinciple.number}. {selectedPrinciple.title} in Practice
                </span>
              </div>
              <p className="text-xs text-[#A3A3A3] leading-relaxed max-w-3xl">
                {selectedPrinciple.deepDive}
              </p>
            </div>
            <button
              onClick={() => setSelectedPrinciple(null)}
              className="text-xs font-mono text-[#64746B] hover:text-[#FAFAFA] px-2.5 py-1 rounded border border-[#1F2C23] shrink-0"
            >
              Close [✕]
            </button>
          </div>
        )}

        {/* 3D Neural Synapse Matrix for AI & Tech Stack Exploration */}
        <NeuralSynapseMatrix />

      </div>
    </section>
  );
};

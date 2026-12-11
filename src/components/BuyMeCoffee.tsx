import React, { useState } from 'react';
import { Coffee, ArrowRight, Heart, Sparkles, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MagneticButton } from './MagneticButton.tsx';

export const BuyMeCoffee: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [coffeesCount, setCoffeesCount] = useState(3);
  const [donorName, setDonorName] = useState('');
  const [donorMessage, setDonorMessage] = useState('');
  const [isThanked, setIsThanked] = useState(false);

  const handleSupport = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C7E660', '#A3CB20', '#FAFAFA', '#A47246']
    });
    setIsThanked(true);
    setTimeout(() => {
      setIsThanked(false);
      setIsModalOpen(false);
      setDonorMessage('');
    }, 2800);
  };

  return (
    <section className="py-14 border-t border-[#1F2C23]/60 bg-[#050907] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: 07 Buy Me a Coffee */}
        <div className="bg-[#101612]/80 border border-[#1F2C23] hover:border-[#A3CB20]/40 rounded-2xl p-6 sm:p-8 relative overflow-hidden transition-all duration-300">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Content (8 cols) */}
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-[#A3CB20] px-2 py-0.5 rounded border border-[#1F2C23] bg-[#050907]">
                  07
                </span>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] font-display">
                  Buy Me a <span className="text-[#C7E660]">Coffee</span>
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#A3A3A3] max-w-lg leading-relaxed">
                If you like my work and want to support me, consider buying me a coffee. It keeps the open-source engines running and late-night coding fueled!
              </p>

              <div>
                <MagneticButton
                  onClick={() => setIsModalOpen(true)}
                  className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#C7E660] text-[#050907] font-semibold text-xs sm:text-sm shadow-[0_0_20px_rgba(199,230,96,0.3)] hover:bg-[#D5F275] hover:shadow-[0_0_30px_rgba(199,230,96,0.5)] transition-all cursor-pointer"
                >
                  <Coffee size={15} />
                  <span>Buy Me a Coffee</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Glowing Cyber Coffee Graphic (4 cols) */}
            <div className="md:col-span-4 flex items-center justify-center relative">
              
              {/* Radial glow backdrop */}
              <div className="absolute w-40 h-40 bg-[#A3CB20]/20 rounded-full blur-[45px] pointer-events-none" />

              {/* Luminous Coffee Illustration with Animated Steam */}
              <div className="relative flex flex-col items-center">
                
                {/* Steam trails */}
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1.5 h-6 bg-gradient-to-t from-[#C7E660]/60 to-transparent rounded-full animate-steam" style={{ animationDelay: '0s' }} />
                  <div className="w-1.5 h-8 bg-gradient-to-t from-[#A3CB20]/70 to-transparent rounded-full animate-steam" style={{ animationDelay: '0.4s' }} />
                  <div className="w-1.5 h-5 bg-gradient-to-t from-[#C7E660]/60 to-transparent rounded-full animate-steam" style={{ animationDelay: '0.8s' }} />
                </div>

                {/* Cup SVG */}
                <div className="relative">
                  <svg width="120" height="90" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="cupGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1F2C23" />
                        <stop offset="60%" stopColor="#0B130E" />
                        <stop offset="100%" stopColor="#1F2C23" />
                      </linearGradient>
                      <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#A47246" />
                        <stop offset="100%" stopColor="#4D3019" />
                      </linearGradient>
                      <filter id="glowFilter">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Saucer */}
                    <ellipse cx="60" cy="78" rx="48" ry="7" fill="#0D1610" stroke="#2E4235" strokeWidth="1.5" />
                    <ellipse cx="60" cy="78" rx="38" ry="4" stroke="#A3CB20" strokeWidth="1" strokeOpacity="0.4" />

                    {/* Cup Body */}
                    <path
                      d="M26 22 L34 68 C35 72 40 75 46 75 H74 C80 75 85 72 86 68 L94 22 Z"
                      fill="url(#cupGrad)"
                      stroke="#2E4235"
                      strokeWidth="1.5"
                    />

                    {/* Cup Rim */}
                    <ellipse cx="60" cy="22" rx="34" ry="7" fill="#141E17" stroke="#A3CB20" strokeWidth="1.2" filter="url(#glowFilter)" />
                    {/* Coffee surface */}
                    <ellipse cx="60" cy="23" rx="28" ry="5" fill="url(#liquidGrad)" />

                    {/* Cup Handle */}
                    <path
                      d="M89 30 C104 32 104 55 86 58"
                      stroke="#2E4235"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M89 30 C102 32 102 55 86 58"
                      stroke="#A3CB20"
                      strokeOpacity="0.6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />

                    {/* Cybernetic Accent Line on Cup */}
                    <path
                      d="M38 45 Q60 52 82 45"
                      stroke="#C7E660"
                      strokeWidth="1.2"
                      strokeOpacity="0.8"
                      fill="none"
                    />
                  </svg>
                </div>

                <div className="mt-2 text-[10px] font-mono text-[#A3CB20]/70 flex items-center gap-1">
                  <Sparkles size={11} className="text-[#C7E660]" />
                  <span>ENERGY // 100% FUEL</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Buy Me a Coffee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#101612] border border-[#A3CB20]/50 rounded-2xl max-w-md w-full p-6 relative shadow-[0_0_40px_rgba(163,203,32,0.25)]">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-[#A3A3A3] hover:text-[#FAFAFA] text-xs font-mono p-1"
            >
              [✕]
            </button>

            {isThanked ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#1F2C23] text-[#C7E660] flex items-center justify-center mx-auto border border-[#C7E660]">
                  <Check size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#FAFAFA] font-display">Thank You So Much!</h3>
                <p className="text-xs text-[#A3A3A3]">
                  Your support fuels ongoing open-source development and new creative projects. Cheers!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSupport} className="space-y-4">
                <div className="flex items-center gap-2">
                  <Coffee size={20} className="text-[#C7E660]" />
                  <h3 className="text-lg font-bold text-[#FAFAFA] font-display">Support Priyanshu</h3>
                </div>

                <p className="text-xs text-[#A3A3A3]">
                  Choose how many coffees you want to send:
                </p>

                {/* Cup count selector */}
                <div className="grid grid-cols-3 gap-2">
                  {[1, 3, 5].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setCoffeesCount(cnt)}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        coffeesCount === cnt
                          ? 'bg-[#1F2C23] border-[#C7E660] text-[#C7E660] shadow-[0_0_12px_rgba(199,230,96,0.3)]'
                          : 'bg-[#050907] border-[#1F2C23] text-[#A3A3A3] hover:text-[#FAFAFA]'
                      }`}
                    >
                      <Coffee size={14} />
                      <span>${cnt * 5} ({cnt}x)</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-mono text-[#A3A3A3]">Your Name or Handle</label>
                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g. Alex / Fellow Developer"
                    className="w-full bg-[#050907] border border-[#1F2C23] rounded-lg px-3 py-2 text-xs text-[#FAFAFA] focus:border-[#C7E660] outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-mono text-[#A3A3A3]">Encouraging Note (Optional)</label>
                  <textarea
                    rows={2}
                    value={donorMessage}
                    onChange={(e) => setDonorMessage(e.target.value)}
                    placeholder="Keep building awesome apps!"
                    className="w-full bg-[#050907] border border-[#1F2C23] rounded-lg px-3 py-2 text-xs text-[#FAFAFA] focus:border-[#C7E660] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-[#C7E660] hover:bg-[#D5F275] text-[#050907] font-bold text-xs shadow-[0_0_15px_rgba(199,230,96,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Heart size={14} fill="#050907" />
                  <span>Send ${coffeesCount * 5} Support</span>
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
};

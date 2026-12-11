import React, { useState, useEffect, useRef } from 'react';
import { Users, Globe, Rocket, Activity } from 'lucide-react';
import { IMPACT_METRICS } from '../data/portfolioData.ts';
import { TiltSpotlightCard } from './TiltSpotlightCard.tsx';

export const GlobalImpact: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState({ users: 0, countries: 0, products: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Digital odometer count-up
          const duration = 1600;
          const startTime = performance.now();

          const updateCounter = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);

            setCounts({
              users: Math.floor(ease * 500),
              countries: Math.floor(ease * 180),
              products: Math.floor(ease * 10),
            });

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              setCounts({ users: 500, countries: 180, products: 10 });
            }
          };

          requestAnimationFrame(updateCounter);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const getMetricIcon = (name: string) => {
    switch (name) {
      case 'users':
        return <Users size={18} className="text-[#A3CB20]" />;
      case 'globe':
        return <Globe size={18} className="text-[#C7E660]" />;
      case 'rocket':
        return <Rocket size={18} className="text-[#A3CB20]" />;
      default:
        return <Activity size={18} className="text-[#A3CB20]" />;
    }
  };

  const getDisplayValue = (i: number) => {
    if (i === 0) return `${counts.users}K+`;
    if (i === 1) return `${counts.countries}+`;
    return `${counts.products}+`;
  };

  // World map nodes
  const mapNodes = [
    { id: 'us-west', x: 190, y: 130, name: 'San Francisco, USA', traffic: '142k requests/mo' },
    { id: 'us-east', x: 270, y: 140, name: 'New York, USA', traffic: '98k requests/mo' },
    { id: 'eu-west', x: 470, y: 110, name: 'London, UK', traffic: '115k requests/mo' },
    { id: 'eu-central', x: 520, y: 120, name: 'Frankfurt, Germany', traffic: '68k requests/mo' },
    { id: 'asia-south', x: 670, y: 175, name: 'Bengaluru, India', traffic: '185k requests/mo' },
    { id: 'asia-east', x: 790, y: 145, name: 'Tokyo, Japan', traffic: '54k requests/mo' },
    { id: 'aus', x: 820, y: 260, name: 'Sydney, Australia', traffic: '32k requests/mo' },
    { id: 'sa', x: 340, y: 240, name: 'São Paulo, Brazil', traffic: '28k requests/mo' },
  ];

  return (
    <section ref={sectionRef} className="py-12 border-t border-[#1F2C23]/60 bg-[#050907] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: 03 Global Impact */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-mono font-bold text-[#A3CB20] px-2 py-0.5 rounded border border-[#1F2C23] bg-[#101612]">
            03
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] font-display">
            Global <span className="text-[#C7E660]">Impact</span>
          </h2>
        </div>
        <p className="text-xs text-[#A3A3A3] mb-8">
          Used by people worldwide
        </p>

        {/* Grid: 3 Metric Cards + Glowing Cyber Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left Column: 3 Metric Cards (4 cols) with 3D Tilt */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {IMPACT_METRICS.map((metric, i) => (
              <TiltSpotlightCard
                key={i}
                maxTilt={6}
                spotlightColor="rgba(199, 230, 96, 0.16)"
                className="group p-5 rounded-2xl bg-[#101612]/80 border border-[#1F2C23] hover:border-[#A3CB20]/40 transition-colors duration-300 hover:shadow-[0_0_20px_rgba(163,203,32,0.1)] flex items-center justify-between"
              >
                <div className="flex items-center justify-between w-full">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#FAFAFA] font-mono tracking-tight group-hover:text-[#C7E660] transition-colors tabular-nums">
                      {hasAnimated ? getDisplayValue(i) : metric.value}
                    </div>
                    <div className="text-xs font-medium text-[#A3A3A3] mt-1">
                      {metric.label}
                    </div>
                    <div className="text-[11px] text-[#64746B]">
                      {metric.sublabel}
                    </div>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-[#050907] border border-[#1F2C23] flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getMetricIcon(metric.iconName)}
                  </div>
                </div>
              </TiltSpotlightCard>
            ))}
          </div>

          {/* Right Column: Cyber World Map with Luminous Green Nodes & Connection Arcs (8 cols) */}
          <div className="lg:col-span-8 relative bg-[#101612]/60 rounded-2xl border border-[#1F2C23] p-4 sm:p-6 overflow-hidden min-h-[300px] flex items-center justify-center">
            
            {/* Background Map SVG */}
            <div className="w-full relative">
              <svg
                viewBox="0 0 950 360"
                className="w-full h-auto max-h-[320px] select-none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="arcGreen" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#A3CB20" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#C7E660" stopOpacity="1" />
                    <stop offset="100%" stopColor="#A3CB20" stopOpacity="0.4" />
                  </linearGradient>
                  <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#C7E660" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#C7E660" stopOpacity="0" />
                  </radialGradient>
                  <filter id="packetGlow">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Continental Dot Matrix */}
                {/* North America */}
                <g fill="#1F2C23" opacity="0.65">
                  <circle cx="160" cy="90" r="2.5" /><circle cx="180" cy="85" r="2" /><circle cx="200" cy="95" r="2.5" />
                  <circle cx="150" cy="110" r="3" /><circle cx="170" cy="115" r="3" /><circle cx="190" cy="110" r="3" />
                  <circle cx="210" cy="115" r="2.5" /><circle cx="230" cy="120" r="3" /><circle cx="250" cy="125" r="3" />
                  <circle cx="170" cy="135" r="3" /><circle cx="190" cy="130" r="3" /><circle cx="210" cy="135" r="3" />
                  <circle cx="230" cy="140" r="3" /><circle cx="250" cy="145" r="3" /><circle cx="270" cy="140" r="3" />
                  <circle cx="210" cy="160" r="2.5" /><circle cx="230" cy="165" r="2" /><circle cx="240" cy="180" r="2" />
                </g>

                {/* South America */}
                <g fill="#1F2C23" opacity="0.65">
                  <circle cx="310" cy="200" r="2.5" /><circle cx="330" cy="210" r="3" /><circle cx="350" cy="220" r="3" />
                  <circle cx="320" cy="230" r="3" /><circle cx="340" cy="240" r="3" /><circle cx="360" cy="250" r="2.5" />
                  <circle cx="330" cy="265" r="2.5" /><circle cx="345" cy="285" r="2" /><circle cx="340" cy="305" r="2" />
                </g>

                {/* Europe */}
                <g fill="#1F2C23" opacity="0.65">
                  <circle cx="460" cy="95" r="2" /><circle cx="480" cy="90" r="2.5" /><circle cx="500" cy="85" r="2" />
                  <circle cx="450" cy="110" r="3" /><circle cx="470" cy="110" r="3" /><circle cx="490" cy="115" r="3" />
                  <circle cx="510" cy="110" r="3" /><circle cx="530" cy="115" r="3" /><circle cx="480" cy="130" r="3" />
                  <circle cx="500" cy="135" r="2.5" /><circle cx="520" cy="130" r="3" /><circle cx="540" cy="135" r="3" />
                </g>

                {/* Africa */}
                <g fill="#1F2C23" opacity="0.65">
                  <circle cx="480" cy="160" r="3" /><circle cx="500" cy="165" r="3" /><circle cx="520" cy="170" r="3" />
                  <circle cx="470" cy="185" r="3" /><circle cx="490" cy="190" r="3" /><circle cx="510" cy="195" r="3" />
                  <circle cx="530" cy="190" r="2.5" /><circle cx="500" cy="215" r="3" /><circle cx="520" cy="225" r="3" />
                  <circle cx="510" cy="250" r="2.5" /><circle cx="520" cy="275" r="2" />
                </g>

                {/* Asia */}
                <g fill="#1F2C23" opacity="0.65">
                  <circle cx="600" cy="95" r="2.5" /><circle cx="630" cy="90" r="2" /><circle cx="660" cy="95" r="3" />
                  <circle cx="690" cy="100" r="2.5" /><circle cx="720" cy="105" r="2" /><circle cx="580" cy="120" r="3" />
                  <circle cx="610" cy="125" r="3" /><circle cx="640" cy="120" r="3" /><circle cx="670" cy="130" r="3" />
                  <circle cx="700" cy="125" r="3" /><circle cx="730" cy="135" r="3" /><circle cx="760" cy="130" r="3" />
                  <circle cx="790" cy="140" r="2.5" /><circle cx="630" cy="155" r="3" /><circle cx="650" cy="165" r="3" />
                  <circle cx="670" cy="175" r="3" /><circle cx="690" cy="170" r="3" /><circle cx="720" cy="160" r="3" />
                  <circle cx="750" cy="165" r="3" /><circle cx="710" cy="205" r="2.5" /><circle cx="730" cy="215" r="2" />
                </g>

                {/* Australia */}
                <g fill="#1F2C23" opacity="0.65">
                  <circle cx="800" cy="250" r="3" /><circle cx="820" cy="245" r="3" /><circle cx="840" cy="250" r="3" />
                  <circle cx="790" cy="270" r="2.5" /><circle cx="810" cy="275" r="3" /><circle cx="830" cy="270" r="3" />
                </g>

                {/* Cyber Connection Arcs linking key cities */}
                <path
                  id="path-sf-london"
                  d="M190,130 Q330,60 470,110"
                  stroke="url(#arcGreen)"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                />
                <path
                  id="path-london-bengaluru"
                  d="M470,110 Q570,70 670,175"
                  stroke="url(#arcGreen)"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />
                <path
                  id="path-bengaluru-tokyo"
                  d="M670,175 Q730,120 790,145"
                  stroke="url(#arcGreen)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  id="path-ny-bengaluru"
                  d="M270,140 Q470,220 670,175"
                  stroke="#A3CB20"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                <path
                  id="path-bengaluru-sydney"
                  d="M670,175 Q750,220 820,260"
                  stroke="#A3CB20"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Traveling Glowing Data Packets along the network paths */}
                <circle r="3" fill="#FFFFFF" filter="url(#packetGlow)">
                  <animateMotion dur="2.8s" repeatCount="indefinite" path="M190,130 Q330,60 470,110" />
                </circle>
                <circle r="3.2" fill="#C7E660" filter="url(#packetGlow)">
                  <animateMotion dur="3.6s" repeatCount="indefinite" path="M470,110 Q570,70 670,175" />
                </circle>
                <circle r="2.8" fill="#FFFFFF" filter="url(#packetGlow)">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M670,175 Q730,120 790,145" />
                </circle>
                <circle r="2.5" fill="#C7E660" filter="url(#packetGlow)">
                  <animateMotion dur="4.2s" repeatCount="indefinite" path="M270,140 Q470,220 670,175" />
                </circle>
                <circle r="2.5" fill="#FFFFFF" filter="url(#packetGlow)">
                  <animateMotion dur="3.2s" repeatCount="indefinite" path="M670,175 Q750,220 820,260" />
                </circle>

                {/* Interactive Pulsing Map Nodes */}
                {mapNodes.map((node) => {
                  const isHover = activeNode === node.id;
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveNode(node.id)}
                      onMouseLeave={() => setActiveNode(null)}
                    >
                      {/* Pulse halo */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHover ? 12 : 7}
                        fill="url(#nodeGlow)"
                        className="transition-all duration-300"
                      />
                      {/* Central node dot */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHover ? 4 : 2.5}
                        fill={isHover ? '#FFFFFF' : '#C7E660'}
                        className="transition-all duration-300"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Node Tooltip */}
              {activeNode && (
                <div 
                  className="absolute z-20 pointer-events-none p-2 rounded-lg bg-[#050907]/95 border border-[#A3CB20] text-xs font-mono shadow-[0_0_15px_rgba(163,203,32,0.3)]"
                  style={{
                    top: '20px',
                    right: '20px'
                  }}
                >
                  <div className="text-[#FAFAFA] font-bold">
                    {mapNodes.find(n => n.id === activeNode)?.name}
                  </div>
                  <div className="text-[#C7E660] text-[10px]">
                    Active traffic: {mapNodes.find(n => n.id === activeNode)?.traffic}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Map Legend */}
            <div className="absolute bottom-3 left-4 flex items-center gap-4 text-[10px] font-mono text-[#64746B]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C7E660] animate-pulse" />
                <span>ACTIVE GLOBAL EDGES</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-[1px] bg-[#A3CB20]" />
                <span>LIVE PACKET STREAM</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

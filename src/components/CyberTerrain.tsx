import React from 'react';

export const CyberTerrain: React.FC = () => {
  return (
    <div className="absolute inset-x-0 bottom-0 pointer-events-none overflow-hidden h-[360px] opacity-40 -z-5">
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1440 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="terrainGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1F2C23" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#A3CB20" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1F2C23" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="terrainGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#050907" stopOpacity="0.1" />
            <stop offset="35%" stopColor="#C7E660" stopOpacity="0.4" />
            <stop offset="85%" stopColor="#A3CB20" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#050907" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="areaFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#101612" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#050907" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Layer 1 - Deep Mountain Silhouette */}
        <path
          d="M0,360 L0,220 Q180,180 360,250 T720,190 T1080,240 T1440,200 L1440,360 Z"
          fill="url(#areaFill)"
        />

        {/* Mountain ridge line 1 */}
        <path
          d="M0,220 Q180,180 360,250 T720,190 T1080,240 T1440,200"
          stroke="url(#terrainGrad1)"
          strokeWidth="1.2"
          fill="none"
        />

        {/* Wireframe Cross Struts */}
        <path
          d="M120,360 L180,180 M240,360 L280,210 M360,360 L360,250 M480,360 L540,220 M600,360 L640,205 M720,360 L720,190 M840,360 L900,215 M960,360 L1020,230 M1080,360 L1080,240 M1200,360 L1260,210 M1320,360 L1380,205"
          stroke="#1F2C23"
          strokeWidth="0.75"
          strokeDasharray="3 3"
        />

        {/* Layer 2 - Closer glowing Ridge Lines */}
        <path
          d="M0,260 Q220,140 450,220 T900,160 T1350,210 T1440,230"
          stroke="url(#terrainGrad2)"
          strokeWidth="1.5"
          fill="none"
        />
        
        {/* Layer 3 - Foreground contour ripples */}
        <path
          d="M0,290 Q280,240 560,280 T1120,250 T1440,270"
          stroke="#2E4235"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M0,320 Q320,290 640,320 T1280,300 T1440,310"
          stroke="#1F2C23"
          strokeWidth="0.8"
          fill="none"
        />

        {/* Elevation points with neon glow */}
        <circle cx="450" cy="220" r="2.5" fill="#C7E660" />
        <circle cx="720" cy="190" r="2" fill="#A3CB20" />
        <circle cx="900" cy="160" r="3" fill="#C7E660" />
        <circle cx="1080" cy="240" r="2" fill="#A3CB20" />
      </svg>
    </div>
  );
};

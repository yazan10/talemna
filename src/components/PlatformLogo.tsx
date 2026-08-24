import React from 'react';

interface PlatformLogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
  lightMode?: boolean;
}

export const PlatformLogo: React.FC<PlatformLogoProps> = ({
  className = '',
  size = 32,
  showText = false,
  lightMode = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* High-definition SVG Logo matching the user's provided crystal-diamond geometric emblem */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:scale-105"
      >
        <defs>
          <linearGradient id="blueDiamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#003d80" />
            <stop offset="50%" stopColor="#0052a3" />
            <stop offset="100%" stopColor="#002b5c" />
          </linearGradient>
          <linearGradient id="cyanDiamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#0052a3" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* Outer Rotated Dark Blue Diamond Structure */}
        <g transform="translate(250,250) rotate(45) translate(-250,-250)">
          {/* Main diamond outline & inner grid geometry */}
          <rect
            x="110"
            y="110"
            width="280"
            height="280"
            rx="20"
            fill="url(#blueDiamondGrad)"
            filter="url(#logoShadow)"
          />

          {/* White interlinked geometric lattice */}
          <rect
            x="145"
            y="145"
            width="210"
            height="210"
            rx="12"
            fill="none"
            stroke="#ffffff"
            strokeWidth="38"
          />

          {/* Left top cutout square */}
          <rect
            x="70"
            y="70"
            width="85"
            height="85"
            rx="10"
            fill="#0052a3"
            stroke="#ffffff"
            strokeWidth="14"
          />

          {/* Right bottom cutout square */}
          <rect
            x="345"
            y="345"
            width="85"
            height="85"
            rx="10"
            fill="#0052a3"
            stroke="#ffffff"
            strokeWidth="14"
          />

          {/* Center vibrant cyan crystal diamond */}
          <rect
            x="195"
            y="195"
            width="110"
            height="110"
            rx="8"
            fill="url(#cyanDiamondGrad)"
          />
        </g>
      </svg>

      {showText && (
        <div className="flex flex-col text-right">
          <div className="flex items-center gap-1.5">
            <span className={`font-black tracking-tight text-[16px] leading-tight ${lightMode ? 'text-[#1d1d1f]' : 'text-white'}`}>
              تعليمنا
            </span>
            <span className="text-[10px] bg-[#0066cc]/25 text-[#2997ff] border border-[#0066cc]/40 px-1.5 py-0.2 rounded-md font-black">
              Taalimna
            </span>
          </div>
          <span className={`text-[10px] font-bold leading-tight ${lightMode ? 'text-gray-500' : 'text-[#86868b]'}`}>
            أكاديمية سوفت وير الموبايل
          </span>
        </div>
      )}
    </div>
  );
};

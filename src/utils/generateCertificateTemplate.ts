/**
 * Black Gold Modern Certificate SVG Generator
 * Recreates the exact luxury black & gold certificate template uploaded by the user.
 */
import fs from 'fs';
import path from 'path';

export function getBlackGoldCertificateSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1414" width="2000" height="1414">
  <defs>
    <!-- Background Gradients -->
    <linearGradient id="bgLight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="30%" stop-color="#f8f9fa" />
      <stop offset="70%" stop-color="#edf2f7" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>

    <!-- Shiny Gold Gradients -->
    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#c59b27" />
      <stop offset="25%" stop-color="#f3e08a" />
      <stop offset="50%" stop-color="#dfb743" />
      <stop offset="75%" stop-color="#faecc1" />
      <stop offset="100%" stop-color="#9a7414" />
    </linearGradient>

    <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e8c864" />
      <stop offset="30%" stop-color="#cda032" />
      <stop offset="70%" stop-color="#b68921" />
      <stop offset="100%" stop-color="#8a6411" />
    </linearGradient>

    <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#a67c1e" />
      <stop offset="20%" stop-color="#f5e197" />
      <stop offset="50%" stop-color="#d4af37" />
      <stop offset="80%" stop-color="#fdf4cd" />
      <stop offset="100%" stop-color="#8c6413" />
    </linearGradient>

    <!-- Dark Obsidian / Navy Gradients -->
    <linearGradient id="darkNavy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141a24" />
      <stop offset="50%" stop-color="#0d1117" />
      <stop offset="100%" stop-color="#06080b" />
    </linearGradient>

    <linearGradient id="darkFacet" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1c2433" />
      <stop offset="100%" stop-color="#0a0d13" />
    </linearGradient>

    <!-- Shadow filters -->
    <filter id="dropShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000000" flood-opacity="0.35" />
    </filter>
    <filter id="ribbonShadow" x="-10%" y="-20%" width="120%" height="160%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000000" flood-opacity="0.4" />
    </filter>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Base Canvas Background -->
  <rect width="2000" height="1414" fill="#090d14" />

  <!-- Outer Dark Border with subtle geometric facets -->
  <path d="M0,0 L2000,0 L2000,1414 L0,1414 Z" fill="url(#darkNavy)" />

  <!-- Subtle watermark snowflakes / geometric crystals in dark borders -->
  <g opacity="0.04" stroke="#ffffff" stroke-width="2" fill="none">
    <circle cx="150" cy="150" r="100" />
    <path d="M150,30 L150,270 M30,150 L270,150 M65,65 L235,235 M65,235 L235,65" />
    <circle cx="1850" cy="150" r="90" />
    <path d="M1850,40 L1850,260 M1740,150 L1960,150 M1770,70 L1930,230 M1770,230 L1930,70" />
    <circle cx="150" cy="1264" r="90" />
    <circle cx="1850" cy="1264" r="110" />
  </g>

  <!-- Central Light Area (White / Silver crystal facets) -->
  <g filter="url(#dropShadow)">
    <rect x="150" y="130" width="1700" height="1154" fill="url(#bgLight)" rx="8" />

    <!-- Light Polygonal Facets overlay in center -->
    <path d="M150,130 L1000,707 L150,1284 Z" fill="#f1f5f9" opacity="0.6" />
    <path d="M1850,130 L1000,707 L1850,1284 Z" fill="#e2e8f0" opacity="0.5" />
    <path d="M150,130 L1000,130 L1000,707 Z" fill="#ffffff" opacity="0.8" />
    <path d="M1000,130 L1850,130 L1000,707 Z" fill="#f8fafc" opacity="0.7" />
    <path d="M150,1284 L1000,1284 L1000,707 Z" fill="#e2e8f0" opacity="0.6" />
    <path d="M1000,1284 L1850,1284 L1000,707 Z" fill="#f1f5f9" opacity="0.5" />
    
    <!-- Subtle diamond center reflection -->
    <polygon points="1000,280 1480,707 1000,1134 520,707" fill="#ffffff" opacity="0.45" />
  </g>

  <!-- TOP LEFT CORNER GEOMETRY & GOLD ACCENTS -->
  <g>
    <!-- Dark polygon main corner cut -->
    <path d="M150,130 L660,130 L150,380 Z" fill="url(#darkFacet)" />
    <!-- Gold Trim Line 1 -->
    <polygon points="150,130 675,130 645,180 150,225" fill="url(#goldTrim)" />
    <!-- Inner Dark Layer -->
    <polygon points="150,130 520,130 150,340" fill="#0c1118" />
    <!-- Gold accent line -->
    <polygon points="150,170 380,170 150,290" fill="url(#goldGradient)" />
    <!-- Outer Angular dark cut -->
    <polygon points="150,130 240,130 150,420" fill="#131922" />
    <polygon points="180,130 250,130 150,450 150,410" fill="url(#goldTrim)" />
  </g>

  <!-- TOP RIGHT CORNER GEOMETRY & GOLD ACCENTS -->
  <g>
    <!-- Gold Horizontal Upper Trim Block -->
    <polygon points="1170,130 1480,130 1440,185 1190,185" fill="url(#goldTrim)" filter="url(#glow)" />
    <!-- Dark angular polygon on top right -->
    <polygon points="1850,130 1420,130 1850,460" fill="url(#darkFacet)" />
    <!-- Layered gold wing -->
    <polygon points="1850,130 1590,130 1850,380" fill="url(#goldTrim)" />
    <polygon points="1850,130 1620,130 1850,350" fill="#0e131b" />
    <!-- Sharp gold inner slash -->
    <polygon points="1850,200 1710,130 1735,130 1850,230" fill="url(#goldGradient)" />
    <polygon points="1850,290 1590,160 1620,160 1850,320" fill="url(#goldTrim)" />
  </g>

  <!-- BOTTOM LEFT CORNER GEOMETRY & GOLD ACCENTS -->
  <g>
    <!-- Dark angular polygon on bottom left -->
    <polygon points="150,1284 L640,1284 L150,960" fill="url(#darkFacet)" />
    <!-- Gold Accent Wing -->
    <polygon points="150,1284 580,1284 150,1030" fill="url(#goldTrim)" />
    <polygon points="150,1284 550,1284 150,1060" fill="#0d1219" />
    <polygon points="150,1220 320,1284 280,1284 150,1180" fill="url(#goldGradient)" />
    <!-- Gold lower bar extension -->
    <polygon points="260,1235 480,1235 500,1284 240,1284" fill="url(#goldTrim)" />
  </g>

  <!-- BOTTOM RIGHT CORNER GEOMETRY & GOLD ACCENTS -->
  <g>
    <!-- Gold Bottom Right Trim Block -->
    <polygon points="1320,1235 1740,1235 1760,1284 1290,1284" fill="url(#goldTrim)" />
    <!-- Dark angular polygon on bottom right -->
    <polygon points="1850,1284 1350,1284 1850,1000" fill="url(#darkFacet)" />
    <!-- Layered gold wing -->
    <polygon points="1850,1284 1480,1284 1850,1060" fill="url(#goldTrim)" />
    <polygon points="1850,1284 1510,1284 1850,1090" fill="#0c1117" />
    <polygon points="1850,1230 1660,1284 1630,1284 1850,1190" fill="url(#goldGradient)" />
  </g>

  <!-- TOP LEFT LUXURY EMBOSSED MEDALLION / BADGE -->
  <g transform="translate(340, 440)">
    <!-- Hanging Ribbons with V-notches -->
    <g filter="url(#ribbonShadow)">
      <!-- Left Ribbon -->
      <polygon points="-50,50 -20,180 -55,240 -90,180 -70,50" fill="#ffffff" stroke="url(#goldTrim)" stroke-width="6" />
      <polygon points="-40,60 -25,175 -55,220 -75,175 -60,60" fill="url(#goldGradient)" opacity="0.85" />

      <!-- Right Ribbon -->
      <polygon points="50,50 70,50 90,180 55,240 20,180" fill="#ffffff" stroke="url(#goldTrim)" stroke-width="6" />
      <polygon points="40,60 60,60 75,175 55,220 25,175" fill="url(#goldGradient)" opacity="0.85" />
    </g>

    <!-- Outer Silver / White Medallion Ring -->
    <circle cx="0" cy="0" r="120" fill="#ffffff" stroke="url(#goldTrim)" stroke-width="8" filter="url(#dropShadow)" />
    <circle cx="0" cy="0" r="105" fill="#f8fafc" stroke="#e2e8f0" stroke-width="3" />

    <!-- Embossed Shiny Gold Center Medal -->
    <circle cx="0" cy="0" r="82" fill="url(#goldGradient)" stroke="#b8860b" stroke-width="4" filter="url(#glow)" />
    <circle cx="0" cy="0" r="70" fill="url(#goldRibbon)" />

    <!-- Subtle Star / Snowflake inside medal -->
    <g stroke="#ffffff" stroke-width="3" opacity="0.5" stroke-linecap="round">
      <line x1="0" y1="-45" x2="0" y2="45" />
      <line x1="-45" y1="0" x2="45" y2="0" />
      <line x1="-32" y1="-32" x2="32" y2="32" />
      <line x1="-32" y1="32" x2="32" y2="-32" />
      <circle cx="0" cy="0" r="18" fill="none" stroke="#ffffff" stroke-width="2" />
    </g>
  </g>

  <!-- TOP CENTER GOLDEN RIBBON BANNER -->
  <g transform="translate(1000, 480)" filter="url(#ribbonShadow)">
    <!-- Shadow background ribbon fold -->
    <path d="M-400,-10 L-370,-45 L-370,45 L-400,10 Z" fill="#6d4c0b" />
    <path d="M400,-10 L370,-45 L370,45 L400,10 Z" fill="#6d4c0b" />

    <!-- Ribbon Left & Right Notched Tails -->
    <polygon points="-390,-40 -430,0 -390,40 -350,40 -350,-40" fill="url(#goldTrim)" />
    <polygon points="390,-40 430,0 390,40 350,40 350,-40" fill="url(#goldTrim)" />

    <!-- Main Central Gold Ribbon Bar -->
    <rect x="-380" y="-42" width="760" height="84" rx="4" fill="url(#goldRibbon)" stroke="#fef08a" stroke-width="2" />
    
    <!-- Top & Bottom Golden Highlights -->
    <line x1="-370" y1="-36" x2="370" y2="-36" stroke="#fef9c3" stroke-width="2" opacity="0.8" />
    <line x1="-370" y1="36" x2="370" y2="36" stroke="#713f12" stroke-width="2" opacity="0.8" />
  </g>

  <!-- CENTER ORNAMENTAL FILIGREE DIVIDER -->
  <g transform="translate(1000, 780)">
    <!-- Left line -->
    <line x1="-360" y1="0" x2="-60" y2="0" stroke="url(#goldTrim)" stroke-width="4" stroke-linecap="round" />
    <!-- Right line -->
    <line x1="60" y1="0" x2="360" y2="0" stroke="url(#goldTrim)" stroke-width="4" stroke-linecap="round" />
    
    <!-- Center double scroll ornament -->
    <g fill="none" stroke="url(#goldGradient)" stroke-width="4" stroke-linecap="round">
      <path d="M-55,-1 C-35,-15 -20,-15 0,0 C20,-15 35,-15 55,-1" />
      <path d="M-55,1 C-35,15 -20,15 0,0 C20,15 35,15 55,1" />
      <circle cx="0" cy="0" r="5" fill="url(#goldGradient)" />
      <circle cx="-25" cy="-2" r="3" fill="url(#goldGradient)" />
      <circle cx="25" cy="-2" r="3" fill="url(#goldGradient)" />
    </g>
  </g>

  <!-- INSTRUCTOR SIGNATURE EMBLEM (Bottom Center / Right) -->
  <g transform="translate(1000, 1070)">
    <!-- Calligraphic Arabic "يزن سلاق" -->
    <text x="0" y="-20" font-family="'Scheherazade New', 'Amiri', 'Traditional Arabic', serif" font-size="46" font-weight="bold" fill="#0f172a" text-anchor="middle">
      يزن سـلاق
    </text>
    <!-- Solid base underline -->
    <line x1="-150" y1="-8" x2="150" y2="-8" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
    
    <!-- Flowing cursive English signature "yazansalaq" -->
    <text x="0" y="52" font-family="'Brush Script MT', 'Dancing Script', 'Segoe Script', cursive, sans-serif" font-size="60" font-style="italic" fill="#0f172a" text-anchor="middle">
      yazansalaq
    </text>
  </g>

</svg>`;
}

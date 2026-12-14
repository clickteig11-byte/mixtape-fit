import React from 'react';

interface StickerProps {
  accentHex: string;
  className?: string;
}

/**
 * 1. Retro Cassette Tape die-cut sticker ("SIDE A // VOL. 04")
 */
export const CassetteSticker: React.FC<StickerProps> = ({ accentHex, className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 120"
    className={`select-none pointer-events-none ${className}`}
    style={{ filter: 'drop-shadow(3px 4px 0px #111111)' }}
  >
    {/* White die-cut sticker border */}
    <rect
      x="6"
      y="6"
      width="168"
      height="108"
      rx="16"
      fill="#FFFFFF"
      stroke="#111111"
      strokeWidth="3"
    />
    {/* Cassette shell */}
    <rect
      x="14"
      y="14"
      width="152"
      height="92"
      rx="10"
      fill="#111111"
    />
    {/* Top cream label */}
    <rect x="24" y="23" width="132" height="46" rx="5" fill="#FFF6DF" />
    {/* Theme accent stripe on label */}
    <rect
      x="24"
      y="23"
      width="132"
      height="13"
      rx="4"
      fill={accentHex}
      style={{ transition: 'fill 450ms ease' }}
    />
    <text
      x="90"
      y="33"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="8.5"
      fontWeight="800"
      fontFamily="'Plus Jakarta Sans', sans-serif"
      letterSpacing="1.2"
    >
      SIDE A // VOL. 04
    </text>
    {/* Tape reels */}
    <circle cx="56" cy="52" r="10.5" fill="#111111" />
    <circle cx="56" cy="52" r="4" fill="#FFF6DF" />
    <circle cx="124" cy="52" r="10.5" fill="#111111" />
    <circle cx="124" cy="52" r="4" fill="#FFF6DF" />
    {/* Center tape window */}
    <rect x="72" y="45" width="36" height="14" rx="3" fill="#111111" />
    <rect x="76" y="48.5" width="28" height="7" rx="1.5" fill={accentHex} style={{ transition: 'fill 450ms ease' }} />
    {/* Bottom trapezoid */}
    <path d="M40 106 L48 80 H132 L140 106 Z" fill="#2A2A2A" />
    <circle cx="62" cy="93" r="3.5" fill="#FFF6DF" />
    <circle cx="118" cy="93" r="3.5" fill="#FFF6DF" />
    <circle cx="90" cy="96" r="2.5" fill={accentHex} style={{ transition: 'fill 450ms ease' }} />
  </svg>
);

/**
 * 2. "480GSM HEAVYWEIGHT" oval/stamp woven garment tag
 */
export const HeavyweightTagSticker: React.FC<StickerProps> = ({ accentHex, className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 184 96"
    className={`select-none pointer-events-none ${className}`}
    style={{ filter: 'drop-shadow(3px 4px 0px #111111)' }}
  >
    {/* White die-cut oval border */}
    <rect
      x="5"
      y="5"
      width="174"
      height="86"
      rx="43"
      fill="#FFFFFF"
      stroke="#111111"
      strokeWidth="3"
    />
    {/* Inner stitched oval */}
    <rect
      x="12"
      y="12"
      width="160"
      height="72"
      rx="36"
      fill="#FFF6DF"
      stroke="#111111"
      strokeWidth="2"
      strokeDasharray="5 3"
    />
    <text
      x="92"
      y="43"
      textAnchor="middle"
      fill={accentHex}
      fontSize="20"
      fontWeight="700"
      fontFamily="'Fredoka', sans-serif"
      letterSpacing="0.8"
      style={{ transition: 'fill 450ms ease' }}
    >
      480GSM
    </text>
    <text
      x="92"
      y="64"
      textAnchor="middle"
      fill="#111111"
      fontSize="11.5"
      fontWeight="800"
      fontFamily="'Plus Jakarta Sans', sans-serif"
      letterSpacing="1.8"
    >
      HEAVYWEIGHT
    </text>
  </svg>
);

/**
 * 3. "MIXED IN BK // DROP 04" angled postage / vinyl label
 */
export const PostageVinylSticker: React.FC<StickerProps> = ({ accentHex, className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 216 84"
    className={`select-none pointer-events-none ${className}`}
    style={{ filter: 'drop-shadow(3px 4px 0px #111111)' }}
  >
    {/* White die-cut stamp outer */}
    <rect
      x="5"
      y="5"
      width="206"
      height="74"
      rx="8"
      fill="#FFFFFF"
      stroke="#111111"
      strokeWidth="3"
    />
    {/* Left accent block */}
    <rect
      x="11"
      y="11"
      width="44"
      height="62"
      rx="4"
      fill={accentHex}
      style={{ transition: 'fill 450ms ease' }}
    />
    {/* Mini vinyl record inside left block */}
    <circle cx="33" cy="42" r="15" fill="#111111" />
    <circle cx="33" cy="42" r="6" fill="#FFF6DF" />
    <circle cx="33" cy="42" r="2.2" fill="#111111" />
    {/* Right editorial text */}
    <text
      x="66"
      y="34"
      fill="#111111"
      fontSize="11"
      fontWeight="800"
      fontFamily="'Plus Jakarta Sans', sans-serif"
      letterSpacing="1.2"
    >
      MIXED IN BK
    </text>
    <line x1="66" y1="42" x2="198" y2="42" stroke="#111111" strokeWidth="2" />
    <text
      x="66"
      y="61"
      fill="#111111"
      fontSize="13.5"
      fontWeight="700"
      fontFamily="'Fredoka', sans-serif"
      letterSpacing="0.5"
    >
      DROP 04 // STUDIO
    </text>
  </svg>
);

/**
 * 4. Crisp starburst / sparkle die-cut accent near active garment
 */
export const StarburstAccentSticker: React.FC<StickerProps> = ({ accentHex, className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 100 100"
    className={`select-none pointer-events-none ${className}`}
    style={{ filter: 'drop-shadow(3px 3px 0px #111111)' }}
  >
    {/* White die-cut outer starburst */}
    <path
      d="M50 4 L59 32 L86 14 L68 41 L96 50 L68 59 L86 86 L59 68 L50 96 L41 68 L14 86 L32 59 L4 50 L32 41 L14 14 L41 32 Z"
      fill="#FFFFFF"
      stroke="#111111"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Inner themed starburst */}
    <path
      d="M50 15 L56.5 36.5 L77 23 L63.5 43.5 L85 50 L63.5 56.5 L77 77 L56.5 63.5 L50 85 L43.5 63.5 L23 77 L36.5 56.5 L15 50 L36.5 43.5 L23 23 L43.5 36.5 Z"
      fill={accentHex}
      stroke="#111111"
      strokeWidth="2"
      strokeLinejoin="round"
      style={{ transition: 'fill 450ms ease' }}
    />
    <circle cx="50" cy="50" r="6" fill="#FFF6DF" stroke="#111111" strokeWidth="2" />
  </svg>
);

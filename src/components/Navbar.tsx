import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { ThemePalette } from '../data/mixtapeData';

interface NavbarProps {
  cartCount: number;
  theme: ThemePalette;
  onScrollTo: (id: string) => void;
  onOpenCart: () => void;
}

const CassetteLogoIcon: React.FC<{ accentHex: string }> = ({ accentHex }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 36 24"
    className="w-7 h-5 sm:w-8 sm:h-[22px] shrink-0"
    fill="none"
  >
    <rect x="1" y="1" width="34" height="22" rx="4.5" fill="#111111" />
    <rect x="5" y="4.5" width="26" height="9.5" rx="2" fill="#FFF6DF" />
    <circle cx="12" cy="9.25" r="2.7" fill="#111111" />
    <circle cx="24" cy="9.25" r="2.7" fill="#111111" />
    <rect
      x="15.5"
      y="7.5"
      width="5"
      height="3.5"
      rx="0.8"
      fill={accentHex}
      style={{ transition: 'fill 450ms ease' }}
    />
    <path d="M8.5 23L10.5 17.5H25.5L27.5 23H8.5Z" fill="#FFF6DF" fillOpacity="0.22" />
    <circle cx="12.5" cy="20.2" r="1.1" fill="#FFF6DF" />
    <circle cx="23.5" cy="20.2" r="1.1" fill="#FFF6DF" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  theme,
  onScrollTo,
  onOpenCart,
}) => {
  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none flex justify-center">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto mixtape-pill-glass border-2 border-[#111111] rounded-full px-3 sm:px-5 py-2 flex items-center gap-3 sm:gap-7 md:gap-9 max-w-full shadow-[3px_3px_0_#111111]"
      >
        {/* Left: Cassette Icon + Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('top');
          }}
          className="inline-flex items-center gap-2 sm:gap-2.5 pl-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-full"
        >
          <CassetteLogoIcon accentHex={theme.accentHex} />
          <span className="font-fredoka font-bold text-lg sm:text-xl tracking-tight text-[#111111]">
            MIXTAPE
          </span>
        </a>

        {/* Center Links */}
        <div className="flex items-center gap-3 sm:gap-6 text-[11px] sm:text-xs font-extrabold tracking-[0.07em] text-[#111111]/80">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('top');
            }}
            className="hover:text-[#111111] transition-colors whitespace-nowrap py-1"
          >
            FIT STUDIO
          </a>
          <a
            href="#drops"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('drops');
            }}
            className="hover:text-[#111111] transition-colors whitespace-nowrap py-1"
          >
            DROPS
          </a>
        </div>

        {/* Right: Dynamic Theme Bag Pill */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open shopping bag, ${cartCount} items`}
          style={{
            backgroundColor: theme.accentHex,
            color: theme.accentTextHex,
            transition: 'background-color 450ms ease, transform 150ms ease',
          }}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold tracking-wider shadow-sm hover:brightness-95 active:scale-95 whitespace-nowrap tabular-nums"
        >
          <ShoppingBag className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
          <span>BAG ({cartCount})</span>
        </button>
      </nav>
    </header>
  );
};

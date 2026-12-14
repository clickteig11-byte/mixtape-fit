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
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF6DF]/85 backdrop-blur-md border-b border-[#111111]/10'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mix-intro-nav max-w-[1440px] mx-auto px-3.5 sm:px-8 lg:px-12 py-3.5 sm:py-5 flex items-center justify-between gap-2 sm:gap-4"
      >
        {/* Left: Cassette Icon + Bold MIXTAPE Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('top');
          }}
          className="inline-flex items-center gap-1.5 sm:gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <CassetteLogoIcon accentHex={theme.accentHex} />
          <span className="font-fredoka font-bold text-lg sm:text-2xl tracking-tight text-[#111111]">
            MIXTAPE
          </span>
        </a>

        {/* Center Links: FIT STUDIO / DROPS */}
        <div className="flex items-center gap-1.5 sm:gap-5 text-[10px] sm:text-xs font-extrabold tracking-[0.06em] sm:tracking-[0.12em] text-[#111111]">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('top');
            }}
            className="hover:opacity-65 transition-opacity whitespace-nowrap py-1"
          >
            FIT STUDIO
          </a>
          <span aria-hidden="true" className="text-[#111111]/35 select-none">
            /
          </span>
          <a
            href="#drops"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('drops');
            }}
            className="hover:opacity-65 transition-opacity whitespace-nowrap py-1"
          >
            DROPS
          </a>
        </div>

        {/* Right: Crisp BAG (N) Button */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open shopping bag, ${cartCount} items`}
          style={{
            backgroundColor: theme.accentHex,
            color: theme.accentTextHex,
            transition: 'background-color 450ms ease, transform 150ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 150ms ease',
          }}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg border-2 border-[#111111] text-[10px] sm:text-xs font-extrabold tracking-wider shadow-[2px_2px_0_#111111] hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#111111] whitespace-nowrap tabular-nums shrink-0 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
          <span>BAG ({cartCount})</span>
        </button>
      </nav>
    </header>
  );
};

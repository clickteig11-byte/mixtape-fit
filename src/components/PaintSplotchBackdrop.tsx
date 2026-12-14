import React from 'react';
import { ThemePalette } from '../data/mixtapeData';

interface PaintSplotchBackdropProps {
  theme: ThemePalette;
  backLayerRef?: React.RefObject<HTMLDivElement>;
  midLayerRef?: React.RefObject<HTMLDivElement>;
  splatterLayerRef?: React.RefObject<HTMLDivElement>;
}

/**
 * Multi-layered organic hand-painted gouache paint-splotch, brush-stroke,
 * and splatter-droplets composition that morphs color per active garment theme.
 */
export const PaintSplotchBackdrop: React.FC<PaintSplotchBackdropProps> = ({
  theme,
  backLayerRef,
  midLayerRef,
  splatterLayerRef,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center overflow-hidden"
    >
      {/* Layer 1: Primary Organic Gouache Splash */}
      <div
        ref={backLayerRef}
        className="absolute w-[min(115vw,760px)] sm:w-[min(92vw,880px)] lg:w-[min(68vw,960px)] aspect-[11/9] flex items-center justify-center will-change-transform"
      >
        <div
          className="w-full h-full mix-intro-bloom"
          style={{ animationDelay: '0ms' }}
        >
        <svg
          viewBox="0 0 1100 900"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="mixtape-gouache-edge" x="-12%" y="-12%" width="124%" height="124%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.018"
                numOctaves="3"
                seed="11"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="18"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            <pattern
              id="mixtape-paint-grain"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3" cy="3" r="1.15" fill="#111111" fillOpacity="0.11" />
              <circle cx="10" cy="10" r="0.95" fill="#FFFFFF" fillOpacity="0.16" />
            </pattern>
          </defs>

          {/* Soft offset ink-cream shadow wash for hand-printed screenprint feel */}
          <path
            d="M278 214 C356 122, 488 104, 598 142 C682 170, 774 118, 848 184 C934 260, 962 396, 916 508 C882 590, 938 684, 846 742 C748 804, 616 764, 514 786 C402 810, 266 792, 206 694 C154 608, 198 518, 168 426 C136 328, 198 308, 278 214 Z"
            fill="#111111"
            fillOpacity="0.08"
            transform="translate(14, 16)"
            filter="url(#mixtape-gouache-edge)"
          />

          {/* Main expressive gouache splash */}
          <path
            d="M262 204 C344 106, 486 92, 602 132 C688 162, 782 108, 858 176 C948 256, 974 398, 924 514 C888 598, 944 692, 850 752 C748 818, 612 772, 508 796 C392 822, 254 802, 192 700 C138 612, 186 520, 154 424 C120 322, 182 300, 262 204 Z"
            fill={theme.stageBlockHex}
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Deeper painterly inner pool */}
          <path
            d="M346 276 C432 202, 566 198, 668 254 C762 306, 824 416, 796 526 C770 630, 674 698, 558 708 C444 718, 316 672, 276 566 C236 460, 264 348, 346 276 Z"
            fill={theme.accentHex}
            fillOpacity="0.28"
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Subtle tactile grain overlay clipped to main splash */}
          <path
            d="M262 204 C344 106, 486 92, 602 132 C688 162, 782 108, 858 176 C948 256, 974 398, 924 514 C888 598, 944 692, 850 752 C748 818, 612 772, 508 796 C392 822, 254 802, 192 700 C138 612, 186 520, 154 424 C120 322, 182 300, 262 204 Z"
            fill="url(#mixtape-paint-grain)"
            filter="url(#mixtape-gouache-edge)"
          />
        </svg>
        </div>
      </div>

      {/* Layer 2: Sweeping Dry-Brush Strokes & Secondary Wash */}
      <div
        ref={midLayerRef}
        className="absolute w-[min(120vw,820px)] sm:w-[min(98vw,940px)] lg:w-[min(74vw,1040px)] aspect-[11/9] flex items-center justify-center will-change-transform"
      >
        <div
          className="w-full h-full mix-intro-bloom"
          style={{ animationDelay: '80ms' }}
        >
        <svg
          viewBox="0 0 1100 900"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Upper-left sweeping brush tail */}
          <path
            d="M92 272 C164 218, 256 184, 344 202 C372 208, 384 242, 354 256 C272 292, 196 312, 118 326 C88 332, 68 290, 92 272 Z"
            fill={theme.stageBlockHex}
            fillOpacity="0.72"
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Lower-right expressive brush swipe */}
          <path
            d="M736 672 C824 654, 916 604, 996 544 C1022 524, 1044 560, 1018 588 C948 666, 858 726, 756 748 C722 756, 706 678, 736 672 Z"
            fill={theme.accentHex}
            fillOpacity="0.62"
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Warm cream highlight brush stroke cutting across top-right */}
          <path
            d="M668 154 C746 132, 836 154, 892 214 C912 236, 886 266, 860 250 C796 210, 728 196, 666 202 C640 204, 642 162, 668 154 Z"
            fill="#FFFFFF"
            fillOpacity="0.38"
            filter="url(#mixtape-gouache-edge)"
          />

          {/* Lower-left secondary gouache lobe */}
          <path
            d="M126 576 C168 548, 232 572, 268 626 C298 672, 274 744, 218 756 C164 768, 108 718, 98 658 C92 622, 104 590, 126 576 Z"
            fill={theme.stageBlockHex}
            fillOpacity="0.58"
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
        </svg>
        </div>
      </div>

      {/* Layer 3: Organic Paint Splatter Droplets & Flecks */}
      <div
        ref={splatterLayerRef}
        className="absolute w-[min(125vw,860px)] sm:w-[min(102vw,980px)] lg:w-[min(78vw,1080px)] aspect-[11/9] flex items-center justify-center will-change-transform"
      >
        <div
          className="w-full h-full mix-intro-bloom"
          style={{ animationDelay: '160ms' }}
        >
        <svg
          viewBox="0 0 1100 900"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top-left splatter cluster */}
          <path
            d="M188 148 C206 136, 232 146, 234 166 C236 184, 212 198, 194 190 C176 182, 172 158, 188 148 Z"
            fill={theme.stageBlockHex}
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle
            cx="142"
            cy="192"
            r="10"
            fill={theme.accentHex}
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle cx="256" cy="116" r="7" fill="#111111" fillOpacity="0.22" />
          <circle
            cx="112"
            cy="232"
            r="5.5"
            fill={theme.stageBlockHex}
            style={{ transition: 'fill 520ms ease' }}
          />

          {/* Top-right splatter cluster */}
          <path
            d="M896 122 C916 112, 942 126, 938 148 C934 168, 908 176, 890 164 C876 154, 878 130, 896 122 Z"
            fill={theme.accentHex}
            fillOpacity="0.88"
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle
            cx="964"
            cy="184"
            r="11"
            fill={theme.stageBlockHex}
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle cx="852" cy="96" r="6" fill="#111111" fillOpacity="0.2" />
          <circle
            cx="996"
            cy="242"
            r="5"
            fill={theme.accentHex}
            style={{ transition: 'fill 520ms ease' }}
          />

          {/* Mid-right & bottom-right flicked droplets */}
          <path
            d="M982 396 C1002 384, 1026 398, 1022 422 C1018 442, 992 448, 976 434 C964 422, 966 406, 982 396 Z"
            fill={theme.stageBlockHex}
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle
            cx="1038"
            cy="468"
            r="8"
            fill={theme.accentHex}
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle
            cx="922"
            cy="742"
            r="13"
            fill={theme.stageBlockHex}
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle cx="964" cy="706" r="6.5" fill="#111111" fillOpacity="0.22" />

          {/* Bottom-left splatter cluster */}
          <path
            d="M124 748 C142 736, 168 748, 166 770 C164 788, 138 798, 120 786 C106 776, 108 758, 124 748 Z"
            fill={theme.accentHex}
            fillOpacity="0.86"
            filter="url(#mixtape-gouache-edge)"
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle
            cx="82"
            cy="712"
            r="7.5"
            fill={theme.stageBlockHex}
            style={{ transition: 'fill 520ms ease' }}
          />
          <circle cx="192" cy="798" r="5.5" fill="#111111" fillOpacity="0.2" />
        </svg>
        </div>
      </div>
    </div>
  );
};

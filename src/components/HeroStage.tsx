import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  GARMENTS,
  GarmentId,
  GarmentItem,
  MODEL_FITS,
  ModelFitId,
  ThemePalette,
} from '../data/mixtapeData';
import {
  CassetteSticker,
  HeavyweightTagSticker,
  PostageVinylSticker,
  StarburstAccentSticker,
} from './StreetwearStickers';
import { PaintSplotchBackdrop } from './PaintSplotchBackdrop';

interface HeroStageProps {
  activeGarmentId: GarmentId;
  activeModelFit: ModelFitId;
  activeTheme: ThemePalette;
  onTryOnGarment: (id: GarmentId) => void;
  onAddGarmentToBag: (id: GarmentId) => void;
  onScrollToDrops: () => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({
  activeGarmentId,
  activeModelFit,
  activeTheme,
  onTryOnGarment,
  onAddGarmentToBag,
  onScrollToDrops,
}) => {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const modelWrapRef = useRef<HTMLDivElement>(null);
  const backSplotchRef = useRef<HTMLDivElement>(null);
  const midSplotchRef = useRef<HTMLDivElement>(null);
  const splatterSplotchRef = useRef<HTMLDivElement>(null);
  const sticker1Ref = useRef<HTMLDivElement>(null);
  const sticker2Ref = useRef<HTMLDivElement>(null);
  const sticker3Ref = useRef<HTMLDivElement>(null);
  const sticker4Ref = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Dock pointer magnification state
  const [pointerX, setPointerX] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<GarmentId | null>(null);
  // Default resting spotlight rests on hoodie
  const [restingDockId, setRestingDockId] = useState<GarmentId>('hoodie');
  const [modelPopKey, setModelPopKey] = useState(0);

  const activeGarment: GarmentItem =
    GARMENTS.find((g) => g.id === activeGarmentId) ?? GARMENTS[GARMENTS.length - 1];
  const currentModel = MODEL_FITS[activeModelFit];

  // Bump spring pop key whenever activeModelFit or activeGarmentId triggers a swap
  const triggerTryOn = useCallback(
    (id: GarmentId) => {
      setRestingDockId(id);
      setModelPopKey((k) => k + 1);
      onTryOnGarment(id);
    },
    [onTryOnGarment]
  );

  // Keyboard arrow stepping across the dock
  const stepDock = (dir: -1 | 1) => {
    const currentIdx = GARMENTS.findIndex((g) => g.id === (hoveredId ?? restingDockId));
    const nextIdx = (currentIdx + dir + GARMENTS.length) % GARMENTS.length;
    triggerTryOn(GARMENTS[nextIdx].id);
  };

  // Smooth 2.5D pointer + scroll-driven parallax (zero React re-renders)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetMX = 0;
    let targetMY = 0;
    let curMX = 0;
    let curMY = 0;
    let targetSY = window.scrollY || 0;
    let curSY = targetSY;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'coarse') return;
      targetMX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      targetMY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };

    const handleScroll = () => {
      targetSY = window.scrollY || 0;
    };

    const tick = () => {
      curMX += (targetMX - curMX) * 0.085;
      curMY += (targetMY - curMY) * 0.085;
      curSY += (targetSY - curSY) * 0.14;

      const vh = window.innerHeight || 900;
      const scrollProgress = Math.min(Math.max(curSY / vh, 0), 1.2);

      // Paint splotches drift at distinct parallax speeds
      if (backSplotchRef.current) {
        const sy = curSY * 0.16;
        backSplotchRef.current.style.transform = `translate3d(${(-curMX * 6).toFixed(2)}px, ${(-curMY * 4 + sy).toFixed(2)}px, 0) scale(${(1 + scrollProgress * 0.05).toFixed(4)})`;
      }
      if (midSplotchRef.current) {
        const sy = curSY * -0.11;
        const rot = scrollProgress * -4;
        midSplotchRef.current.style.transform = `translate3d(${(curMX * 10).toFixed(2)}px, ${(curMY * 7 + sy).toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
      if (splatterSplotchRef.current) {
        const sy = curSY * 0.25;
        const rot = scrollProgress * 5;
        splatterSplotchRef.current.style.transform = `translate3d(${(curMX * 15).toFixed(2)}px, ${(curMY * 10 + sy).toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }

      // Streetwear stickers drift at distinct parallax speeds
      if (sticker1Ref.current) {
        sticker1Ref.current.style.transform = `translate3d(${(-curMX * 8).toFixed(2)}px, ${(curSY * -0.14).toFixed(2)}px, 0) rotate(${(-6 - scrollProgress * 6).toFixed(2)}deg)`;
      }
      if (sticker2Ref.current) {
        sticker2Ref.current.style.transform = `translate3d(${(curMX * 9).toFixed(2)}px, ${(curSY * -0.22).toFixed(2)}px, 0) rotate(${(6 + scrollProgress * 7).toFixed(2)}deg)`;
      }
      if (sticker3Ref.current) {
        sticker3Ref.current.style.transform = `translate3d(${(-curMX * 10).toFixed(2)}px, ${(curSY * 0.15).toFixed(2)}px, 0) rotate(${(-3 + scrollProgress * 5).toFixed(2)}deg)`;
      }
      if (sticker4Ref.current) {
        sticker4Ref.current.style.transform = `translate3d(${(curMX * 12).toFixed(2)}px, ${(curSY * -0.18).toFixed(2)}px, 0) rotate(${(12 + scrollProgress * 18).toFixed(2)}deg)`;
      }

      // Giant headline drifts & softens slightly on scroll
      if (headlineRef.current) {
        headlineRef.current.style.transform = `translate3d(${(-curMX * 9).toFixed(2)}px, ${(-curMY * 6 + curSY * 0.11).toFixed(2)}px, 0)`;
        headlineRef.current.style.opacity = `${Math.max(0.25, 1 - scrollProgress * 0.65).toFixed(3)}`;
      }

      // Model scales smoothly as you scroll down
      if (modelWrapRef.current) {
        const modelScale = 1 + Math.min(scrollProgress, 1) * 0.065;
        modelWrapRef.current.style.transform = `translate3d(${(curMX * 14).toFixed(2)}px, ${(curMY * 8 + curSY * 0.05).toFixed(2)}px, 0) scale(${modelScale.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Compute macOS dock magnification transform per tile
  const getTileTransform = (index: number, itemId: GarmentId) => {
    if (pointerX !== null && tileRefs.current[index]) {
      const rect = tileRefs.current[index]!.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(pointerX - center);
      const radius = 155;
      if (dist < radius) {
        const ratio = 0.5 * (1 + Math.cos((Math.PI * dist) / radius));
        const scale = 1 + 0.42 * ratio;
        const ty = -22 * ratio;
        return {
          scale,
          ty,
          zIndex: Math.round(10 + ratio * 25),
          isFocal: hoveredId === itemId,
        };
      }
      return { scale: 1, ty: 0, zIndex: 5, isFocal: false };
    }

    const focalIdx = GARMENTS.findIndex((g) => g.id === restingDockId);
    const delta = Math.abs(index - focalIdx);
    if (delta === 0) {
      return { scale: 1.28, ty: -14, zIndex: 25, isFocal: true };
    }
    if (delta === 1) {
      return { scale: 1.07, ty: -4, zIndex: 12, isFocal: false };
    }
    return { scale: 1, ty: 0, zIndex: 5, isFocal: false };
  };

  const handleDockMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setPointerX(e.clientX);
    let closestId: GarmentId | null = null;
    let bestDist = Infinity;
    tileRefs.current.forEach((btn, idx) => {
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const dist = Math.abs(e.clientX - (rect.left + rect.width / 2));
      if (dist < bestDist) {
        bestDist = dist;
        closestId = GARMENTS[idx].id;
      }
    });
    if (closestId && bestDist < 72) {
      setHoveredId(closestId);
    }
  };

  const handleDockMouseLeave = () => {
    setPointerX(null);
    setHoveredId(null);
  };

  const badgeTargetId = hoveredId ?? restingDockId;

  return (
    <section
      id="top"
      style={{ backgroundColor: activeTheme.backdropHex }}
      className="relative min-h-[100svh] w-full overflow-hidden transition-colors duration-500 flex flex-col justify-end"
    >
      {/* Dynamic Organic Hand-Painted Gouache Paint-Splotch & Splatter Backdrop */}
      <PaintSplotchBackdrop
        theme={activeTheme}
        backLayerRef={backSplotchRef}
        midLayerRef={midSplotchRef}
        splatterLayerRef={splatterSplotchRef}
      />

      {/* Tasteful Die-Cut Streetwear Stickers in Open Negative Space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15] max-w-[1440px] mx-auto"
      >
        {/* 1. Retro Cassette Tape Sticker (Upper Left) */}
        <div
          ref={sticker1Ref}
          className="hidden sm:block absolute top-24 lg:top-28 left-5 lg:left-12 w-28 sm:w-32 lg:w-40 -rotate-6 will-change-transform"
        >
          <CassetteSticker accentHex={activeTheme.accentHex} className="w-full h-auto" />
        </div>

        {/* 2. 480GSM Heavyweight Woven Tag (Upper Right) */}
        <div
          ref={sticker2Ref}
          className="hidden sm:block absolute top-24 lg:top-32 right-5 lg:right-12 w-28 sm:w-32 lg:w-40 rotate-6 will-change-transform"
        >
          <HeavyweightTagSticker accentHex={activeTheme.accentHex} className="w-full h-auto" />
        </div>

        {/* 3. MIXED IN BK // DROP 04 Postage Label (Mid Left) */}
        <div
          ref={sticker3Ref}
          className="hidden lg:block absolute bottom-44 left-8 xl:left-14 w-40 xl:w-44 -rotate-3 will-change-transform"
        >
          <PostageVinylSticker accentHex={activeTheme.accentHex} className="w-full h-auto" />
        </div>

        {/* 4. Crisp Starburst Accent Near Active Garment (Mid Right) */}
        <div
          ref={sticker4Ref}
          className="hidden md:block absolute bottom-48 right-8 lg:right-16 w-16 lg:w-20 rotate-12 will-change-transform"
        >
          <StarburstAccentSticker accentHex={activeTheme.accentHex} className="w-full h-auto" />
        </div>
      </div>

      {/* Giant Edge-to-Edge Solid Fredoka Headline BEHIND Model (z-10) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-2 sm:px-6 pb-10 sm:pb-8">
        <h1
          ref={headlineRef}
          className="font-fredoka font-bold uppercase text-[#111111] text-[clamp(3.6rem,16vw,13.5rem)] sm:text-[clamp(5rem,14vw,13.5rem)] leading-[0.88] tracking-[-0.025em] text-center select-none will-change-transform"
        >
          <span className="block whitespace-nowrap">MIX IT.</span>
          <span className="block whitespace-nowrap">LAYER IT.</span>
        </h1>
      </div>

      {/* Foreground Full-Body Model IN FRONT OF Headline (z-20) */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pt-16 sm:pt-20 pb-0">
        <div
          ref={modelWrapRef}
          className="relative h-[78svh] sm:h-[86svh] lg:h-[88svh] max-h-[840px] flex items-end justify-center origin-bottom will-change-transform"
        >
          <img
            key={`${activeModelFit}-${modelPopKey}`}
            src={currentModel.image}
            alt={currentModel.alt}
            className={`${modelPopKey > 0 ? 'model-spring-enter ' : ''}h-full w-auto max-w-[92vw] object-contain object-bottom select-none`}
            style={{
              filter: 'drop-shadow(0 20px 28px rgba(17, 17, 17, 0.16))',
            }}
          />
        </div>
      </div>

      {/* Interactive Bottom Stage: Editorial Readout + macOS-Dock Garment Bar (z-30) */}
      <div className="relative z-30 w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pb-6 sm:pb-8 lg:pb-9 pt-2 flex flex-col items-center gap-2.5 sm:gap-3 pointer-events-none">
        <div className="w-full flex items-end justify-center lg:justify-between gap-4">
          {/* Desktop Left: Bold Ink-Bordered Editorial Look Card */}
          <div className="hidden lg:flex pointer-events-auto flex-col items-start gap-1.5 bg-white border-2 border-[#111111] rounded-xl px-4 py-3 shadow-[3px_3px_0_#111111] min-w-[242px]">
            <div className="flex items-center gap-2 text-[10px] font-extrabold tracking-[0.12em] uppercase text-[#111111]/65">
              <span
                className="w-2.5 h-2.5 border border-[#111111] transition-colors duration-300"
                style={{ backgroundColor: activeTheme.accentHex }}
              />
              <span>{activeTheme.label} STUDIO</span>
            </div>
            <div className="font-fredoka font-bold text-base text-[#111111] leading-tight">
              {activeGarment.lookTitle}
            </div>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-xs font-extrabold tracking-wide text-[#111111] tabular-nums">
                ACTIVE FIT · ${activeGarment.lookPrice}
              </span>
              <button
                type="button"
                onClick={() => onAddGarmentToBag(activeGarment.id)}
                style={{ color: activeTheme.accentHex }}
                className="text-[11px] font-extrabold uppercase tracking-wider hover:underline cursor-pointer"
              >
                + BAG PIECE
              </button>
            </div>
          </div>

          {/* Center: macOS-Dock Garment Try-On Bar */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => stepDock(-1)}
              aria-label="Try previous garment"
              className="hidden sm:flex w-9 h-9 rounded-lg bg-white hover:bg-[#FFF6DF] border-2 border-[#111111] items-center justify-center shadow-[3px_3px_0_#111111] text-[#111111] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div
              ref={dockRef}
              onMouseMove={handleDockMouseMove}
              onMouseLeave={handleDockMouseLeave}
              role="toolbar"
              aria-label="Interactive garment try-on dock"
              className="mixtape-dock-glass border-2 border-[#111111] rounded-2xl px-2.5 sm:px-5 py-2 sm:py-3.5 flex items-end gap-1.5 sm:gap-3.5"
            >
              {GARMENTS.map((item, idx) => {
                const { scale, ty, zIndex } = getTileTransform(idx, item.id);
                const showTryOn = badgeTargetId === item.id;
                const isWorn = activeGarmentId === item.id;

                return (
                  <div
                    key={item.id}
                    className="relative flex flex-col items-center"
                    style={{ zIndex }}
                  >
                    <button
                      ref={(el) => {
                        tileRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => triggerTryOn(item.id)}
                      onFocus={() => setHoveredId(item.id)}
                      onBlur={() => setHoveredId(null)}
                      aria-label={`Try on ${item.name} ($${item.price})`}
                      aria-pressed={isWorn}
                      style={{
                        transform: `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                        transition:
                          pointerX !== null
                            ? 'transform 90ms cubic-bezier(0.22, 1, 0.36, 1)'
                            : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                        boxShadow: showTryOn
                          ? '3px 4px 0 #111111'
                          : '2px 2px 0 rgba(17, 17, 17, 0.22)',
                      }}
                      className="relative w-12 h-12 sm:w-[68px] sm:h-[68px] lg:w-[82px] lg:h-[82px] rounded-xl bg-white border-2 border-[#111111] flex items-center justify-center p-1 sm:p-2 cursor-pointer focus:outline-none origin-bottom"
                    >
                      <img
                        src={item.image}
                        alt={item.shortName}
                        className="w-full h-full object-contain select-none pointer-events-none"
                      />

                      {/* Rectangular Editorial TRY ON Tag on Magnified Tile */}
                      {showTryOn && (
                        <span
                          style={{
                            backgroundColor: activeTheme.accentHex,
                            color: activeTheme.accentTextHex,
                          }}
                          className="absolute -bottom-2.5 sm:-bottom-3 left-1/2 -translate-x-1/2 px-2 sm:px-2.5 py-0.5 rounded-[4px] border-2 border-[#111111] text-[8px] sm:text-[10px] font-extrabold tracking-wider uppercase whitespace-nowrap shadow-[2px_2px_0_#111111]"
                        >
                          TRY ON
                        </span>
                      )}
                    </button>

                    {/* Active Square Indicator */}
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-2 h-2 border border-[#111111] transition-transform duration-300"
                      style={{
                        backgroundColor: isWorn ? activeTheme.accentHex : 'transparent',
                        borderColor: isWorn ? '#111111' : 'transparent',
                        transform: isWorn ? 'scale(1)' : 'scale(0.4)',
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => stepDock(1)}
              aria-label="Try next garment"
              className="hidden sm:flex w-9 h-9 rounded-lg bg-white hover:bg-[#FFF6DF] border-2 border-[#111111] items-center justify-center shadow-[3px_3px_0_#111111] text-[#111111] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Desktop Right: Chunky Ink-Bordered Shop Drops Action */}
          <div className="hidden lg:flex pointer-events-auto flex-col items-end gap-1.5 min-w-[242px]">
            <button
              type="button"
              onClick={onScrollToDrops}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FFF6DF] border-2 border-[#111111] rounded-lg px-4 py-2.5 text-xs font-extrabold tracking-wider text-[#111111] shadow-[3px_3px_0_#111111] hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} />
              <span>SHOP DROP 04</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

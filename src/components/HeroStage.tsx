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
  const dockRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Dock pointer magnification state
  const [pointerX, setPointerX] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<GarmentId | null>(null);
  // Default resting spotlight rests on hoodie so initial hero mirrors hero-keyframe-ref.jpg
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

  // Smooth 2.5D pointer parallax separating model foreground from solid Fredoka background text
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetMX = 0;
    let targetMY = 0;
    let curMX = 0;
    let curMY = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'coarse') return;
      targetMX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      targetMY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };

    const tick = () => {
      curMX += (targetMX - curMX) * 0.085;
      curMY += (targetMY - curMY) * 0.085;

      if (headlineRef.current) {
        headlineRef.current.style.transform = `translate3d(${(-curMX * 9).toFixed(2)}px, ${(-curMY * 6).toFixed(2)}px, 0)`;
      }
      if (modelWrapRef.current) {
        modelWrapRef.current.style.transform = `translate3d(${(curMX * 14).toFixed(2)}px, ${(curMY * 8).toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', handleMove);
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

    // Resting spotlight state (smooth elevation on restingDockId + subtle neighbor lift)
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
    // Find closest tile under cursor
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
      {/* Dynamic Centered Radial Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-500"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${activeTheme.auraRgba} 0%, rgba(255, 246, 223, 0) 58%)`,
        }}
      />

      {/* Giant Edge-to-Edge Solid Fredoka Headline BEHIND Model (z-10) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-3 sm:px-6 pb-8 sm:pb-6">
        <h1
          ref={headlineRef}
          className="font-fredoka font-bold uppercase text-[#111111] text-[clamp(4.2rem,14vw,11rem)] sm:text-[clamp(4.8rem,11.5vw,11rem)] leading-[0.90] tracking-[-0.02em] text-center select-none will-change-transform"
        >
          <span className="block whitespace-nowrap">MIX IT.</span>
          <span className="block whitespace-nowrap">LAYER IT.</span>
        </h1>
      </div>

      {/* Foreground Full-Body Model IN FRONT OF Headline (z-20) */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pt-16 sm:pt-20 pb-0">
        <div
          ref={modelWrapRef}
          className="relative h-[78svh] sm:h-[86svh] lg:h-[88svh] max-h-[840px] flex items-end justify-center will-change-transform"
        >
          <img
            key={`${activeModelFit}-${modelPopKey}`}
            src={currentModel.image}
            alt={currentModel.alt}
            className={`${modelPopKey > 0 ? 'model-spring-enter ' : ''}h-full w-auto max-w-[92vw] object-contain object-bottom select-none`}
            style={{
              filter: 'drop-shadow(0 24px 36px rgba(17, 17, 17, 0.16))',
            }}
          />
        </div>
      </div>

      {/* Interactive Bottom Stage: Active Look Readout + macOS-Dock Garment Bar (z-30) */}
      <div className="relative z-30 w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pb-6 sm:pb-8 lg:pb-9 pt-2 flex flex-col items-center gap-2.5 sm:gap-3 pointer-events-none">
        {/* Compact Mobile / Tablet Active Fit Readout Pill */}
        <div className="lg:hidden pointer-events-auto inline-flex items-center gap-2.5 bg-white/90 backdrop-blur-md border border-black/[0.06] rounded-full px-3.5 py-1.5 shadow-sm text-[11px] font-bold">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: activeTheme.accentHex }}
          />
          <span className="uppercase tracking-wide text-[#111111]/80 truncate max-w-[175px]">
            {activeGarment.lookTitle}
          </span>
          <span className="text-[#111111] font-extrabold tabular-nums">
            ${activeGarment.lookPrice}
          </span>
        </div>

        <div className="w-full flex items-end justify-center lg:justify-between gap-4">
          {/* Desktop Left: Clean Theme + Look Readout Card */}
          <div className="hidden lg:flex pointer-events-auto flex-col items-start gap-1.5 bg-white/88 backdrop-blur-md border border-white/90 rounded-2xl px-4 py-3 shadow-[0_14px_32px_-10px_rgba(17,17,17,0.12)] min-w-[235px]">
            <div className="flex items-center gap-2 text-[10px] font-extrabold tracking-[0.12em] uppercase text-[#111111]/55">
              <span
                className="w-2 h-2 rounded-full transition-colors duration-300"
                style={{ backgroundColor: activeTheme.accentHex }}
              />
              <span>{activeTheme.label} STUDIO</span>
            </div>
            <div className="font-bold text-sm text-[#111111] leading-tight">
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
                className="text-[11px] font-extrabold uppercase tracking-wider hover:underline"
              >
                + BAG PIECE
              </button>
            </div>
          </div>

          {/* Center: macOS-Dock Garment Try-On Bar */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepDock(-1)}
              aria-label="Try previous garment"
              className="hidden sm:flex w-8 h-8 rounded-full bg-white/85 hover:bg-white border border-black/[0.06] items-center justify-center shadow-sm text-[#111111]/70 hover:text-[#111111] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={dockRef}
              onMouseMove={handleDockMouseMove}
              onMouseLeave={handleDockMouseLeave}
              role="toolbar"
              aria-label="Interactive garment try-on dock"
              className="mixtape-dock-glass border border-white/90 rounded-[26px] sm:rounded-[34px] px-2.5 sm:px-5 py-2 sm:py-3.5 flex items-end gap-1.5 sm:gap-3.5"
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
                          ? '0 16px 28px -6px rgba(17, 17, 17, 0.22), 0 0 0 2px rgba(255,255,255,0.95)'
                          : '0 6px 14px -4px rgba(17, 17, 17, 0.1)',
                      }}
                      className="relative w-12 h-12 sm:w-[68px] sm:h-[68px] lg:w-[82px] lg:h-[82px] rounded-[14px] sm:rounded-[20px] bg-white flex items-center justify-center p-1 sm:p-2 cursor-pointer focus:outline-none origin-bottom"
                    >
                      <img
                        src={item.image}
                        alt={item.shortName}
                        className="w-full h-full object-contain select-none pointer-events-none"
                      />

                      {/* Floating TRY ON Pill Badge on Magnified Tile */}
                      {showTryOn && (
                        <span
                          style={{
                            backgroundColor: activeTheme.accentHex,
                            color: activeTheme.accentTextHex,
                          }}
                          className="absolute -bottom-2.5 sm:-bottom-3 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-extrabold tracking-wider uppercase whitespace-nowrap shadow-md"
                        >
                          TRY ON
                        </span>
                      )}
                    </button>

                    {/* Subtle Active Dot Indicator */}
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: isWorn ? activeTheme.accentHex : 'transparent',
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
              className="hidden sm:flex w-8 h-8 rounded-full bg-white/85 hover:bg-white border border-black/[0.06] items-center justify-center shadow-sm text-[#111111]/70 hover:text-[#111111] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop Right: Shop Drops Jump Action */}
          <div className="hidden lg:flex pointer-events-auto flex-col items-end gap-1.5 min-w-[235px]">
            <button
              type="button"
              onClick={onScrollToDrops}
              className="inline-flex items-center gap-2 bg-white/90 hover:bg-white border border-black/[0.06] rounded-full px-4 py-2.5 text-xs font-extrabold tracking-wider text-[#111111] shadow-sm hover:-translate-y-0.5 transition-all"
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

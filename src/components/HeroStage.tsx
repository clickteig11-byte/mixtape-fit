import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, Shuffle, Sparkles } from 'lucide-react';
import {
  ALL_FIT_ASSETS,
  FitSelection,
  GARMENTS,
  GarmentId,
  ThemePalette,
  getFitSummary,
  getModelFitAsset,
} from '../data/mixtapeData';
import {
  CassetteSticker,
  HeavyweightTagSticker,
  PostageVinylSticker,
  StarburstAccentSticker,
} from './StreetwearStickers';
import { PaintSplotchBackdrop } from './PaintSplotchBackdrop';

interface HeroStageProps {
  fit: FitSelection;
  activeGarmentId: GarmentId;
  activeTheme: ThemePalette;
  onTryOnGarment: (id: GarmentId) => void;
  onSetFit: (next: FitSelection, themeId?: GarmentId) => void;
  onShuffleFit: () => void;
  onAddFullFit: () => void;
  onAddGarmentToBag: (id: GarmentId) => void;
  onScrollToDrops: () => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({
  fit,
  activeGarmentId,
  activeTheme,
  onTryOnGarment,
  onSetFit,
  onShuffleFit,
  onAddFullFit,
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
  const tileWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dockPointerXRef = useRef<number | null>(null);
  const dockLerpRef = useRef<{ scale: number; ty: number }[]>(
    GARMENTS.map(() => ({ scale: 1, ty: 0 }))
  );

  const [hoveredId, setHoveredId] = useState<GarmentId | null>(null);
  const [restingDockId, setRestingDockId] = useState<GarmentId>('cardigan');
  const [modelPopKey, setModelPopKey] = useState(0);

  const fitSummary = getFitSummary(fit);
  const currentModelSrc = getModelFitAsset(fit);
  const fitKey = `${fit.top}-${fit.bottom}-${fit.beanie ? 'beanie' : 'bare'}`;

  // Dual-layer crossfade state so outfit swaps never flash or jump
  const [displayedSrc, setDisplayedSrc] = useState(currentModelSrc);
  const [prevSrc, setPrevSrc] = useState<string | null>(null);

  useEffect(() => {
    if (currentModelSrc !== displayedSrc) {
      setPrevSrc(displayedSrc);
      setDisplayedSrc(currentModelSrc);
      const timer = window.setTimeout(() => setPrevSrc(null), 320);
      return () => window.clearTimeout(timer);
    }
  }, [currentModelSrc, displayedSrc]);

  // Preload all 12 model outfit variations for instant zero-flicker swaps
  useEffect(() => {
    ALL_FIT_ASSETS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Bump wrap key whenever fit combination changes
  const triggerTryOn = useCallback(
    (id: GarmentId) => {
      setRestingDockId(id);
      setModelPopKey((k) => k + 1);
      onTryOnGarment(id);
    },
    [onTryOnGarment]
  );

  const triggerShuffle = useCallback(() => {
    setModelPopKey((k) => k + 1);
    onShuffleFit();
  }, [onShuffleFit]);

  // Keyboard arrow stepping across the dock
  const stepDock = (dir: -1 | 1) => {
    const currentIdx = GARMENTS.findIndex((g) => g.id === (hoveredId ?? restingDockId));
    const nextIdx = (currentIdx + dir + GARMENTS.length) % GARMENTS.length;
    triggerTryOn(GARMENTS[nextIdx].id);
  };

  // Smooth 2.5D pointer + scroll-driven parallax + 60fps macOS dock magnification (zero React re-renders)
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

      // 60fps smooth macOS dock magnification lerp
      const px = dockPointerXRef.current;
      const focalIdx = GARMENTS.findIndex((g) => g.id === restingDockId);
      const radius = 165;
      for (let i = 0; i < GARMENTS.length; i++) {
        const btn = tileRefs.current[i];
        const wrap = tileWrapRefs.current[i];
        if (!btn) continue;

        let targetScale = 1;
        let targetTy = 0;
        let zIdx = 5;

        if (px !== null) {
          const rect = btn.getBoundingClientRect();
          const center = rect.left + rect.width / 2;
          const dist = Math.abs(px - center);
          if (dist < radius) {
            const ratio = 0.5 * (1 + Math.cos((Math.PI * dist) / radius));
            targetScale = 1 + 0.36 * ratio;
            targetTy = -18 * ratio;
            zIdx = Math.round(10 + ratio * 25);
          }
        } else {
          const delta = Math.abs(i - focalIdx);
          if (delta === 0) {
            targetScale = 1.2;
            targetTy = -10;
            zIdx = 25;
          } else if (delta === 1) {
            targetScale = 1.05;
            targetTy = -3;
            zIdx = 12;
          }
        }

        const cur = dockLerpRef.current[i];
        cur.scale += (targetScale - cur.scale) * 0.22;
        cur.ty += (targetTy - cur.ty) * 0.22;
        btn.style.transform = `translate3d(0, ${cur.ty.toFixed(2)}px, 0) scale(${cur.scale.toFixed(4)})`;
        if (wrap) wrap.style.zIndex = String(zIdx);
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
  }, [restingDockId]);

  const handleDockMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    dockPointerXRef.current = e.clientX;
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
    if (closestId && bestDist < 72 && closestId !== hoveredId) {
      setHoveredId(closestId);
    }
  };

  const handleDockMouseLeave = () => {
    dockPointerXRef.current = null;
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
          <div className="mix-intro-sticker" style={{ animationDelay: '320ms' }}>
            <CassetteSticker accentHex={activeTheme.accentHex} className="w-full h-auto" />
          </div>
        </div>

        {/* 2. 480GSM Heavyweight Woven Tag (Upper Right) */}
        <div
          ref={sticker2Ref}
          className="hidden sm:block absolute top-24 lg:top-32 right-5 lg:right-12 w-28 sm:w-32 lg:w-40 rotate-6 will-change-transform"
        >
          <div className="mix-intro-sticker" style={{ animationDelay: '390ms' }}>
            <HeavyweightTagSticker accentHex={activeTheme.accentHex} className="w-full h-auto" />
          </div>
        </div>

        {/* 3. MIXED IN BK // DROP 04 Postage Label (Mid Left) */}
        <div
          ref={sticker3Ref}
          className="hidden lg:block absolute bottom-44 left-8 xl:left-14 w-40 xl:w-44 -rotate-3 will-change-transform"
        >
          <div className="mix-intro-sticker" style={{ animationDelay: '460ms' }}>
            <PostageVinylSticker accentHex={activeTheme.accentHex} className="w-full h-auto" />
          </div>
        </div>

        {/* 4. Crisp Starburst Accent Near Active Garment (Mid Right) */}
        <div
          ref={sticker4Ref}
          className="hidden md:block absolute bottom-48 right-8 lg:right-16 w-16 lg:w-20 rotate-12 will-change-transform"
        >
          <div className="mix-intro-sticker" style={{ animationDelay: '530ms' }}>
            <StarburstAccentSticker accentHex={activeTheme.accentHex} className="w-full h-auto" />
          </div>
        </div>
      </div>

      {/* Giant Edge-to-Edge Solid Fredoka Headline BEHIND Model (z-10) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-1 sm:px-4 pb-10 sm:pb-8 overflow-hidden">
        <h1
          ref={headlineRef}
          className="font-fredoka font-bold uppercase text-[#111111] text-[clamp(4.1rem,18.5vw,16.5rem)] sm:text-[clamp(5.8rem,17vw,16.5rem)] leading-[0.85] tracking-[-0.03em] text-center select-none will-change-transform"
        >
          <span className="block overflow-hidden">
            <span
              className="block whitespace-nowrap mix-intro-headline-line"
              style={{ animationDelay: '100ms' }}
            >
              MIX IT.
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              className="block whitespace-nowrap mix-intro-headline-line"
              style={{ animationDelay: '190ms' }}
            >
              LAYER IT.
            </span>
          </span>
        </h1>
      </div>

      {/* Foreground Full-Body Model IN FRONT OF Headline (z-20) */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pt-16 sm:pt-20 pb-0">
        <div
          ref={modelWrapRef}
          className="relative h-[78svh] sm:h-[86svh] lg:h-[88svh] max-h-[840px] flex items-end justify-center origin-bottom will-change-transform"
        >
          <div className="relative h-full flex items-end justify-center origin-bottom mix-intro-model">
            {prevSrc && (
              <img
                src={prevSrc}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-auto max-w-[92vw] mx-auto object-contain object-bottom select-none"
                style={{
                  filter: 'drop-shadow(0 20px 28px rgba(17, 17, 17, 0.16))',
                  transform: activeGarmentId === 'sneakers' ? 'scale(1.045) translateY(-10px)' : undefined,
                }}
              />
            )}
            <img
              key={`${fitKey}-${modelPopKey}`}
              src={displayedSrc}
              alt={fitSummary.alt}
              className={`${modelPopKey > 0 ? 'model-spring-enter ' : ''}relative z-10 h-full w-auto max-w-[92vw] object-contain object-bottom select-none transition-transform duration-500`}
              style={{
                filter: 'drop-shadow(0 20px 28px rgba(17, 17, 17, 0.16))',
                transform: activeGarmentId === 'sneakers' ? 'scale(1.045) translateY(-10px)' : undefined,
              }}
            />
          </div>
        </div>
      </div>

      {/* Interactive Bottom Stage: Editorial Mix & Match Readout + macOS-Dock Garment Bar (z-30) */}
      <div className="relative z-30 w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pb-6 sm:pb-8 lg:pb-9 pt-2 flex flex-col items-center gap-2.5 sm:gap-3 pointer-events-none">
        <div className="w-full flex items-end justify-center lg:justify-between gap-4">
          {/* Desktop Left: Bold Ink-Bordered Mix & Match Studio Card */}
          <div
            className="hidden lg:flex pointer-events-auto flex-col items-start gap-2 bg-white border-2 border-[#111111] rounded-xl px-4 py-3 shadow-[3px_3px_0_#111111] min-w-[276px] mix-intro-bottom"
            style={{ animationDelay: '360ms' }}
          >
            <div className="w-full flex items-center justify-between gap-2 text-[10px] font-extrabold tracking-[0.12em] uppercase text-[#111111]/65">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 border border-[#111111] transition-colors duration-300"
                  style={{ backgroundColor: activeTheme.accentHex }}
                />
                <span>{activeTheme.label} · 12 COMBOS</span>
              </div>
              <button
                type="button"
                onClick={triggerShuffle}
                title="Shuffle random outfit"
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#111111] bg-[#FFFDF8] hover:bg-[#111111] hover:text-white text-[#111111] transition-all duration-150 active:scale-95 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" />
                <span>MIX</span>
              </button>
            </div>

            <div className="font-fredoka font-bold text-base text-[#111111] leading-tight">
              {fitSummary.title}
            </div>

            {/* Compact Slot Mixer: Head / Top / Bottom */}
            <div className="w-full grid grid-cols-3 gap-1 text-[10px] font-extrabold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => {
                  setModelPopKey((k) => k + 1);
                  onSetFit(
                    { ...fit, beanie: !fit.beanie },
                    !fit.beanie ? 'beanie' : fit.top
                  );
                }}
                style={{
                  backgroundColor: fit.beanie ? activeTheme.accentHex : '#F8F6F0',
                  color: fit.beanie ? activeTheme.accentTextHex : '#111111',
                }}
                className="px-2 py-1 rounded border border-[#111111] transition-all duration-150 active:scale-95 cursor-pointer text-center"
              >
                {fit.beanie ? '✓ Beanie' : '+ Beanie'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const order: Array<'cardigan' | 'hoodie' | 'varsity'> = [
                    'cardigan',
                    'hoodie',
                    'varsity',
                  ];
                  const nextTop = order[(order.indexOf(fit.top) + 1) % order.length];
                  setModelPopKey((k) => k + 1);
                  onSetFit({ ...fit, top: nextTop }, nextTop);
                }}
                className="px-2 py-1 rounded border border-[#111111] bg-[#F8F6F0] hover:bg-[#111111] hover:text-white text-[#111111] transition-all duration-150 active:scale-95 cursor-pointer text-center truncate"
              >
                Top: {fit.top}
              </button>
              <button
                type="button"
                onClick={() => {
                  const nextBot = fit.bottom === 'cargos' ? 'denim' : 'cargos';
                  setModelPopKey((k) => k + 1);
                  onSetFit(
                    { ...fit, bottom: nextBot },
                    nextBot === 'cargos' ? 'cargos' : fit.top
                  );
                }}
                style={{
                  backgroundColor:
                    fit.bottom === 'cargos' ? activeTheme.accentHex : '#F8F6F0',
                  color: fit.bottom === 'cargos' ? activeTheme.accentTextHex : '#111111',
                }}
                className="px-2 py-1 rounded border border-[#111111] transition-all duration-150 active:scale-95 cursor-pointer text-center"
              >
                {fit.bottom === 'cargos' ? 'Cargos' : 'Denim'}
              </button>
            </div>

            <div className="w-full flex items-center justify-between gap-3 pt-0.5">
              <span className="text-xs font-extrabold tracking-wide text-[#111111] tabular-nums">
                FIT · ${fitSummary.totalPrice}
              </span>
              <button
                type="button"
                onClick={onAddFullFit}
                style={{ color: activeTheme.accentHex }}
                className="text-[11px] font-extrabold uppercase tracking-wider hover:underline active:scale-95 transition-transform cursor-pointer"
              >
                + BAG FULL FIT
              </button>
            </div>
          </div>

          {/* Center: macOS-Dock Garment Try-On Bar */}
          <div
            className="pointer-events-auto flex items-center gap-2.5 mix-intro-bottom"
            style={{ animationDelay: '400ms' }}
          >
            <button
              type="button"
              onClick={() => stepDock(-1)}
              aria-label="Try previous garment"
              className="hidden sm:flex w-9 h-9 rounded-lg bg-white hover:bg-[#FFF6DF] border-2 border-[#111111] items-center justify-center shadow-[3px_3px_0_#111111] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#111111] text-[#111111] transition-all duration-150 cursor-pointer"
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
                const showTryOn = badgeTargetId === item.id;
                const isWorn = fitSummary.pieces.includes(item.id);
                const isThemeFocal = activeGarmentId === item.id;

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      tileWrapRefs.current[idx] = el;
                    }}
                    className="relative flex flex-col items-center"
                    style={{ zIndex: showTryOn ? 25 : 5 }}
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
                        boxShadow: showTryOn
                          ? '3px 4px 0 #111111'
                          : '2px 2px 0 rgba(17, 17, 17, 0.22)',
                      }}
                      className="relative w-12 h-12 sm:w-[68px] sm:h-[68px] lg:w-[82px] lg:h-[82px] rounded-xl bg-white border-2 border-[#111111] flex items-center justify-center p-1 sm:p-2 cursor-pointer focus:outline-none origin-bottom will-change-transform"
                    >
                      <img
                        src={item.image}
                        alt={item.shortName}
                        className="w-full h-full object-contain select-none pointer-events-none"
                      />

                      {/* Rectangular Editorial TRY ON / WORN Tag */}
                      {showTryOn && (
                        <span
                          style={{
                            backgroundColor: activeTheme.accentHex,
                            color: activeTheme.accentTextHex,
                          }}
                          className="mix-badge-pop absolute -bottom-2.5 sm:-bottom-3 left-1/2 -translate-x-1/2 px-2 sm:px-2.5 py-0.5 rounded-[4px] border-2 border-[#111111] text-[8px] sm:text-[10px] font-extrabold tracking-wider uppercase whitespace-nowrap shadow-[2px_2px_0_#111111]"
                        >
                          {item.id === 'beanie'
                            ? fit.beanie
                              ? 'ON HEAD'
                              : 'PUT ON'
                            : item.id === 'cargos'
                            ? fit.bottom === 'cargos'
                              ? 'WORN'
                              : 'SWAP ON'
                            : isWorn
                            ? 'WORN'
                            : 'TRY ON'}
                        </span>
                      )}
                    </button>

                    {/* Active Square Indicator for every piece currently worn */}
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-2 h-2 border border-[#111111] transition-transform duration-300"
                      style={{
                        backgroundColor: isWorn
                          ? isThemeFocal
                            ? activeTheme.accentHex
                            : '#111111'
                          : 'transparent',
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
              className="hidden sm:flex w-9 h-9 rounded-lg bg-white hover:bg-[#FFF6DF] border-2 border-[#111111] items-center justify-center shadow-[3px_3px_0_#111111] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#111111] text-[#111111] transition-all duration-150 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Desktop Right: Shuffle + Chunky Ink-Bordered Shop Drops Action */}
          <div
            className="hidden lg:flex pointer-events-auto flex-col items-end gap-2 min-w-[242px] mix-intro-bottom"
            style={{ animationDelay: '440ms' }}
          >
            <button
              type="button"
              onClick={onScrollToDrops}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FFF6DF] border-2 border-[#111111] rounded-lg px-4 py-2.5 text-xs font-extrabold tracking-wider text-[#111111] shadow-[3px_3px_0_#111111] hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#111111] transition-all duration-150 cursor-pointer"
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

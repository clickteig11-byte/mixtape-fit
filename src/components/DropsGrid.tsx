import React, { useEffect, useRef, useState } from 'react';
import { Check, Eye, Plus, Sparkles } from 'lucide-react';
import {
  FitSelection,
  GARMENTS,
  GarmentId,
  GarmentSize,
  ModelFitId,
  ThemePalette,
  getFitSummary,
} from '../data/mixtapeData';

interface DropsGridProps {
  fit: FitSelection;
  activeGarmentId: GarmentId;
  activeModelFit: ModelFitId;
  activeTheme: ThemePalette;
  onTryOnGarment: (id: GarmentId, scrollToTop?: boolean) => void;
  onAddToBag: (id: GarmentId, size: GarmentSize) => void;
}

type LookFilter = 'all' | ModelFitId;

const LOOK_PRESETS: { id: LookFilter; label: string; targetGarment?: GarmentId }[] = [
  { id: 'all', label: 'ALL PIECES (6)' },
  { id: 'base', label: 'CARDIGAN ROTATION', targetGarment: 'cardigan' },
  { id: 'hoodie', label: 'CASSETTE HOODIE', targetGarment: 'hoodie' },
  { id: 'varsity', label: 'VARSITY + CARGOS', targetGarment: 'varsity' },
];

export const DropsGrid: React.FC<DropsGridProps> = ({
  fit,
  activeGarmentId,
  activeTheme,
  onTryOnGarment,
  onAddToBag,
}) => {
  const wornPieces = getFitSummary(fit).pieces;
  const [filter, setFilter] = useState<LookFilter>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<GarmentId, GarmentSize>>({
    beanie: 'M',
    varsity: 'M',
    cargos: 'M',
    hoodie: 'M',
    sneakers: 'M',
    cardigan: 'M',
  });
  const [justAddedId, setJustAddedId] = useState<GarmentId | null>(null);
  const [headerRevealed, setHeaderRevealed] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const visibleGarments =
    filter === 'all' ? GARMENTS : GARMENTS.filter((g) => g.modelFit === filter);

  // Header scroll-reveal
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setHeaderRevealed(true);
      return;
    }
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHeaderRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Clean IntersectionObserver scroll-reveal for Lookbook Drop cards
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const all: Record<string, boolean> = {};
      visibleGarments.forEach((g) => {
        all[g.id] = true;
      });
      setRevealedIds(all);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-garment-id');
            if (id) {
              setRevealedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    cardRefs.current.slice(0, visibleGarments.length).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filter, visibleGarments.length]);

  const handleSizePick = (id: GarmentId, size: GarmentSize) => {
    setSelectedSizes((prev) => ({ ...prev, [id]: size }));
  };

  const handleQuickAdd = (id: GarmentId) => {
    onAddToBag(id, selectedSizes[id]);
    setJustAddedId(id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="drops"
      style={{ backgroundColor: activeTheme.belowFoldHex }}
      className="relative w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-12 border-t-2 border-[#111111] transition-colors duration-500"
    >
      <div className="max-w-[1340px] mx-auto">
        {/* Editorial Section Header */}
        <div
          ref={headerRef}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14 transition-all duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            headerRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <div
              className="inline-flex items-center gap-2 rounded-[4px] border-2 border-[#111111] px-3 py-1 text-[11px] font-extrabold tracking-[0.1em] uppercase mb-4 shadow-[2px_2px_0_#111111] transition-colors duration-500"
              style={{
                backgroundColor: activeTheme.pillTintHex,
                color: '#111111',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} />
              <span>DROP 04 // MODULAR WARDROBE</span>
            </div>
            <h2 className="font-fredoka font-bold uppercase text-[clamp(2.4rem,5.2vw,4.3rem)] leading-[0.94] tracking-[-0.02em] text-[#111111]">
              SHOP THE ACTIVE ROTATION
            </h2>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#111111]/75 max-w-[54ch]">
              Every silhouette in the Mixtape Fit Studio swaps cleanly across seasons. Pick a colorway to morph the studio palette or add single pieces below.
            </p>
          </div>

          {/* Look Preset Editorial Filter Tabs (Chunky Ink-Bordered Buttons, Zero Pill Clutter) */}
          <div
            role="tablist"
            aria-label="Filter active rotation by look"
            className="flex flex-wrap lg:flex-nowrap items-center gap-2.5 shrink-0"
          >
            {LOOK_PRESETS.map((preset) => {
              const active = filter === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(preset.id);
                    if (preset.targetGarment) {
                      onTryOnGarment(preset.targetGarment, false);
                    }
                  }}
                  style={{
                    backgroundColor: active ? activeTheme.accentHex : '#FFFFFF',
                    color: active ? activeTheme.accentTextHex : '#111111',
                  }}
                  className={`px-3.5 py-2 rounded-lg text-[11px] font-extrabold tracking-wider uppercase whitespace-nowrap transition-all duration-200 border-2 border-[#111111] cursor-pointer active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#111111] ${
                    active
                      ? 'shadow-[3px_3px_0_#111111]'
                      : 'shadow-[2px_2px_0_#111111] hover:bg-[#FFF6DF] hover:-translate-y-0.5'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3-Column Editorial Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleGarments.map((item, idx) => {
            const isActiveOnModel = wornPieces.includes(item.id) || activeGarmentId === item.id;
            const currentSize = selectedSizes[item.id];
            const isAdded = justAddedId === item.id;
            const isRevealed = Boolean(revealedIds[item.id]);

            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-garment-id={item.id}
                style={{
                  transitionDelay: `${(idx % 3) * 75}ms`,
                }}
                className={`group bg-white rounded-2xl border-2 border-[#111111] p-5 sm:p-6 shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] hover:-translate-y-1 transition-all duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between ${
                  isRevealed
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-7 scale-[0.97]'
                }`}
              >
                <div>
                  {/* Visual Studio Product Stage (Organic Paint-Splotch Backdrop) */}
                  <div
                    style={{ backgroundColor: item.theme.cardStageHex }}
                    className="relative aspect-[4/3] rounded-xl border-2 border-[#111111] flex items-center justify-center p-6 overflow-hidden transition-colors duration-300"
                  >
                    {/* Organic Hand-Painted Paint-Splotch Behind Garment */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 240 200"
                      className="pointer-events-none absolute w-48 h-44 sm:w-52 sm:h-48 opacity-45 group-hover:opacity-80 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
                    >
                      <path
                        d="M54 44 C76 20, 118 16, 148 30 C176 42, 206 38, 214 70 C222 104, 202 146, 174 166 C146 186, 102 184, 70 166 C36 146, 18 110, 28 76 C34 56, 42 54, 54 44 Z"
                        fill={item.theme.stageBlockHex}
                      />
                      <circle cx="212" cy="40" r="8" fill={item.theme.accentHex} fillOpacity="0.65" />
                      <circle cx="26" cy="152" r="6" fill={item.theme.stageBlockHex} />
                    </svg>

                    {/* Top Left Colorway Tag / Active Editorial Tag */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                      <span className="bg-white border-2 border-[#111111] px-2.5 py-0.5 rounded-[4px] text-[10px] font-extrabold tracking-wider uppercase text-[#111111]">
                        {item.colorway}
                      </span>
                      {isActiveOnModel && (
                        <span
                          style={{ backgroundColor: item.theme.accentHex }}
                          className="border-2 border-[#111111] px-2.5 py-0.5 rounded-[4px] text-[10px] font-extrabold tracking-wider uppercase text-white shadow-[2px_2px_0_#111111]"
                        >
                          ON MODEL
                        </span>
                      )}
                    </div>

                    <img
                      src={item.image}
                      alt={item.name}
                      className="relative z-10 max-h-[84%] max-w-[84%] object-contain group-hover:scale-[1.06] group-hover:-rotate-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none"
                      style={{
                        filter: 'drop-shadow(0 12px 16px rgba(17, 17, 17, 0.16))',
                      }}
                    />
                  </div>

                  {/* Metadata */}
                  <div className="mt-5 flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold tracking-[0.12em] uppercase text-[#111111]/55">
                        {item.category} · {item.fabricSpec}
                      </span>
                      <h3 className="font-fredoka font-bold text-xl sm:text-[22px] leading-snug text-[#111111] mt-1">
                        {item.name}
                      </h3>
                    </div>
                    <span className="font-extrabold text-lg text-[#111111] tabular-nums shrink-0 pt-4">
                      ${item.price}
                    </span>
                  </div>

                  <p className="mt-2 text-xs sm:text-[13px] font-medium text-[#111111]/70 leading-relaxed">
                    {item.fitNote}
                  </p>
                </div>

                {/* Size Selector + Try On / Add To Bag Controls */}
                <div className="mt-5 pt-4 border-t-2 border-[#111111]/10 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#111111]/60">
                      SIZE
                    </span>
                    <div
                      role="radiogroup"
                      aria-label={`Select size for ${item.name}`}
                      className="flex items-center gap-1.5"
                    >
                      {item.sizes.map((size) => {
                        const selected = currentSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => handleSizePick(item.id, size)}
                            style={
                              selected
                                ? {
                                    backgroundColor: '#111111',
                                    color: '#FFFFFF',
                                  }
                                : undefined
                            }
                            className={`w-8 h-7 rounded-md text-[11px] font-extrabold border-2 border-[#111111] transition-all duration-150 active:scale-95 cursor-pointer ${
                              selected
                                ? 'shadow-[2px_2px_0_rgba(17,17,17,0.35)]'
                                : 'bg-white text-[#111111] hover:bg-[#FFF6DF]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onTryOnGarment(item.id, true)}
                      className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-[#111111] bg-white hover:bg-[#FFF6DF] text-[#111111] py-2.5 px-3 text-[11px] font-extrabold tracking-wider uppercase shadow-[3px_3px_0_#111111] hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#111111] transition-all duration-150 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>TRY ON</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(item.id)}
                      style={{
                        backgroundColor: isAdded ? '#111111' : activeTheme.accentHex,
                        color: '#FFFFFF',
                      }}
                      className="col-span-3 inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-[#111111] py-2.5 px-4 text-[11px] font-extrabold tracking-wider uppercase shadow-[3px_3px_0_#111111] hover:-translate-y-0.5 hover:brightness-95 active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#111111] transition-all duration-150 cursor-pointer"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                          <span>ADDED ({currentSize})</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
                          <span>ADD TO BAG</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Editorial Studio Footer */}
        <footer className="mt-20 pt-10 border-t-2 border-[#111111]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#111111]/70">
          <div className="flex items-center gap-2.5">
            <span className="font-fredoka font-bold text-base text-[#111111]">MIXTAPE</span>
            <span>·</span>
            <span>DROP 04 MODULAR FIT STUDIO</span>
          </div>
          <div className="flex items-center gap-5 uppercase tracking-wider text-[11px] font-bold">
            <span>Heavyweight Cotton &amp; Merino</span>
            <span>·</span>
            <span>Free Express Over $150</span>
          </div>
        </footer>
      </div>
    </section>
  );
};

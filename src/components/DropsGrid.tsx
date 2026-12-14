import React, { useState } from 'react';
import { Check, Eye, Plus, Sparkles } from 'lucide-react';
import {
  GARMENTS,
  GarmentId,
  GarmentSize,
  ModelFitId,
  ThemePalette,
} from '../data/mixtapeData';

interface DropsGridProps {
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
  activeGarmentId,
  activeTheme,
  onTryOnGarment,
  onAddToBag,
}) => {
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

  const visibleGarments =
    filter === 'all' ? GARMENTS : GARMENTS.filter((g) => g.modelFit === filter);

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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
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
                  className={`px-3.5 py-2 rounded-lg text-[11px] font-extrabold tracking-wider uppercase whitespace-nowrap transition-colors duration-200 border-2 border-[#111111] cursor-pointer ${
                    active
                      ? 'shadow-[3px_3px_0_#111111]'
                      : 'shadow-[2px_2px_0_#111111] hover:bg-[#FFF6DF]'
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
          {visibleGarments.map((item) => {
            const isActiveOnModel = activeGarmentId === item.id;
            const currentSize = selectedSizes[item.id];
            const isAdded = justAddedId === item.id;

            return (
              <article
                key={item.id}
                className="group bg-white rounded-2xl border-2 border-[#111111] p-5 sm:p-6 shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] hover:-translate-y-0.5 transition-transform duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Visual Studio Product Stage (Solid Color-Block Backdrop, Zero Gradients) */}
                  <div
                    style={{ backgroundColor: item.theme.cardStageHex }}
                    className="relative aspect-[4/3] rounded-xl border-2 border-[#111111] flex items-center justify-center p-6 overflow-hidden transition-colors duration-300"
                  >
                    {/* Solid Geometric Studio Circle Behind Garment */}
                    <div
                      aria-hidden="true"
                      style={{ backgroundColor: item.theme.stageBlockHex }}
                      className="pointer-events-none absolute w-36 h-36 sm:w-40 sm:h-40 rounded-full border-2 border-[#111111]/20 opacity-45 group-hover:opacity-80 group-hover:scale-110 transition-transform duration-300"
                    />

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
                      className="relative z-10 max-h-[84%] max-w-[84%] object-contain group-hover:scale-105 transition-transform duration-300 select-none"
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
                            className={`w-8 h-7 rounded-md text-[11px] font-extrabold border-2 border-[#111111] transition-colors cursor-pointer ${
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
                      className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-[#111111] bg-white hover:bg-[#FFF6DF] text-[#111111] py-2.5 px-3 text-[11px] font-extrabold tracking-wider uppercase shadow-[3px_3px_0_#111111] transition-colors cursor-pointer"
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
                      className="col-span-3 inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-[#111111] py-2.5 px-4 text-[11px] font-extrabold tracking-wider uppercase shadow-[3px_3px_0_#111111] hover:brightness-95 active:translate-y-0.5 transition-colors cursor-pointer"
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

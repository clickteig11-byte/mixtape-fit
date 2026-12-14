import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { DropsGrid } from './components/DropsGrid';
import { BagLineItem, CartDrawer } from './components/CartDrawer';
import {
  BottomId,
  FitSelection,
  GARMENTS,
  GarmentId,
  GarmentSize,
  INITIAL_BAG_ITEMS,
  TopId,
  getFitSummary,
} from './data/mixtapeData';

function buildInitialBag(): BagLineItem[] {
  return INITIAL_BAG_ITEMS.map((entry) => {
    const garment = GARMENTS.find((g) => g.id === entry.garmentId) ?? GARMENTS[0];
    return {
      id: `${garment.id}-${entry.size}`,
      garmentId: garment.id,
      name: garment.name,
      colorway: garment.colorway,
      size: entry.size,
      price: garment.price,
      qty: entry.qty,
      image: garment.image,
    };
  });
}

export function App() {
  const [fit, setFit] = useState<FitSelection>({
    top: 'cardigan',
    bottom: 'denim',
    beanie: false,
  });
  const [activeGarmentId, setActiveGarmentId] = useState<GarmentId>('cardigan');
  const [bagItems, setBagItems] = useState<BagLineItem[]>(buildInitialBag);
  const [bagOpen, setBagOpen] = useState(false);

  const activeGarment =
    GARMENTS.find((g) => g.id === activeGarmentId) ?? GARMENTS[GARMENTS.length - 1];
  const activeTheme = activeGarment.theme;
  const activeModelFit =
    fit.top === 'varsity' ? 'varsity' : fit.top === 'hoodie' ? 'hoodie' : 'base';

  // Sync full-page theme CSS variables & body background smoothly
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--mix-bg', activeTheme.backdropHex);
    root.style.setProperty('--mix-aura', activeTheme.auraRgba);
    root.style.setProperty('--mix-accent', activeTheme.accentHex);
    root.style.setProperty('--mix-surface-tint', activeTheme.belowFoldHex);
    root.style.setProperty('--mix-card-tint', activeTheme.cardStageHex);
    document.body.style.backgroundColor = activeTheme.backdropHex;
  }, [activeTheme]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Smart layering: clicking a piece updates that slot on the model!
  // Beanie toggles on/off; Cargos toggles cargos<->denim from dock (or sets cargos from grid);
  // Tops swap the top slot while keeping current bottom + beanie!
  const handleTryOnGarment = (id: GarmentId, shouldScrollToHero = false) => {
    if (id === 'beanie') {
      setFit((prev) => {
        const nextBeanie = shouldScrollToHero ? true : !prev.beanie;
        setActiveGarmentId(nextBeanie ? 'beanie' : prev.top);
        return { ...prev, beanie: nextBeanie };
      });
    } else if (id === 'cargos') {
      setFit((prev) => {
        const nextBottom: BottomId = shouldScrollToHero
          ? 'cargos'
          : prev.bottom === 'cargos'
          ? 'denim'
          : 'cargos';
        setActiveGarmentId(nextBottom === 'cargos' ? 'cargos' : prev.top);
        return { ...prev, bottom: nextBottom };
      });
    } else if (id === 'cardigan' || id === 'hoodie' || id === 'varsity') {
      setFit((prev) => ({ ...prev, top: id }));
      setActiveGarmentId(id);
    } else {
      // sneakers spotlight
      setActiveGarmentId('sneakers');
    }

    if (shouldScrollToHero) {
      scrollTo('top');
    }
  };

  const handleSetFit = (next: FitSelection, themeId?: GarmentId) => {
    setFit(next);
    if (themeId) {
      setActiveGarmentId(themeId);
    } else if (next.beanie && !fit.beanie) {
      setActiveGarmentId('beanie');
    } else if (next.bottom === 'cargos' && fit.bottom !== 'cargos') {
      setActiveGarmentId('cargos');
    } else {
      setActiveGarmentId(next.top);
    }
  };

  const handleShuffleFit = () => {
    const tops: TopId[] = ['cardigan', 'hoodie', 'varsity'];
    const bottoms: BottomId[] = ['denim', 'cargos'];
    const combos: FitSelection[] = [];
    for (const top of tops) {
      for (const bottom of bottoms) {
        combos.push({ top, bottom, beanie: false });
        combos.push({ top, bottom, beanie: true });
      }
    }
    const others = combos.filter(
      (c) => !(c.top === fit.top && c.bottom === fit.bottom && c.beanie === fit.beanie)
    );
    const pick = others[Math.floor(Math.random() * others.length)];
    setFit(pick);
    setActiveGarmentId(pick.beanie ? 'beanie' : pick.bottom === 'cargos' ? 'cargos' : pick.top);
  };

  const handleAddToBag = (
    garmentId: GarmentId,
    size: GarmentSize = 'M',
    openDrawer = false
  ) => {
    const garment = GARMENTS.find((g) => g.id === garmentId) ?? GARMENTS[0];
    const lineId = `${garment.id}-${size}`;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === lineId);
      if (existing) {
        return prev.map((item) =>
          item.id === lineId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: lineId,
          garmentId: garment.id,
          name: garment.name,
          colorway: garment.colorway,
          size,
          price: garment.price,
          qty: 1,
          image: garment.image,
        },
      ];
    });

    if (openDrawer) {
      setBagOpen(true);
    }
  };

  const handleAddFullFit = () => {
    const { pieces } = getFitSummary(fit);
    pieces.forEach((id) => handleAddToBag(id, 'M', false));
    setBagOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div
      style={{ backgroundColor: activeTheme.backdropHex }}
      className="min-h-screen text-[#111111] transition-colors duration-500"
    >
      <Navbar
        cartCount={bagCount}
        theme={activeTheme}
        onScrollTo={scrollTo}
        onOpenCart={() => setBagOpen(true)}
      />

      <main>
        <HeroStage
          fit={fit}
          activeGarmentId={activeGarmentId}
          activeTheme={activeTheme}
          onTryOnGarment={(id) => handleTryOnGarment(id, false)}
          onSetFit={handleSetFit}
          onShuffleFit={handleShuffleFit}
          onAddFullFit={handleAddFullFit}
          onAddGarmentToBag={(id) => handleAddToBag(id, 'M', true)}
          onScrollToDrops={() => scrollTo('drops')}
        />

        <DropsGrid
          fit={fit}
          activeGarmentId={activeGarmentId}
          activeModelFit={activeModelFit}
          activeTheme={activeTheme}
          onTryOnGarment={handleTryOnGarment}
          onAddToBag={(id, size) => handleAddToBag(id, size, false)}
        />
      </main>

      <CartDrawer
        open={bagOpen}
        items={bagItems}
        theme={activeTheme}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={(id) => setBagItems((prev) => prev.filter((i) => i.id !== id))}
        onClear={() => setBagItems([])}
        onBrowseDrops={() => scrollTo('drops')}
      />
    </div>
  );
}

export default App;

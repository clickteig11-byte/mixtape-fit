import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { DropsGrid } from './components/DropsGrid';
import { BagLineItem, CartDrawer } from './components/CartDrawer';
import {
  GARMENTS,
  GarmentId,
  GarmentSize,
  INITIAL_BAG_ITEMS,
  ModelFitId,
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
  const [activeGarmentId, setActiveGarmentId] = useState<GarmentId>('cardigan');
  const [bagItems, setBagItems] = useState<BagLineItem[]>(buildInitialBag);
  const [bagOpen, setBagOpen] = useState(false);

  const activeGarment =
    GARMENTS.find((g) => g.id === activeGarmentId) ?? GARMENTS[GARMENTS.length - 1];
  const activeTheme = activeGarment.theme;
  const activeModelFit: ModelFitId = activeGarment.modelFit;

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

  const handleTryOnGarment = (id: GarmentId, shouldScrollToHero = false) => {
    setActiveGarmentId(id);
    if (shouldScrollToHero) {
      scrollTo('top');
    }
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
          activeGarmentId={activeGarmentId}
          activeModelFit={activeModelFit}
          activeTheme={activeTheme}
          onTryOnGarment={(id) => handleTryOnGarment(id, false)}
          onAddGarmentToBag={(id) => handleAddToBag(id, 'M', true)}
          onScrollToDrops={() => scrollTo('drops')}
        />

        <DropsGrid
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

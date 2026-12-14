export type GarmentId =
  | 'beanie'
  | 'varsity'
  | 'cargos'
  | 'hoodie'
  | 'sneakers'
  | 'cardigan';

export type ModelFitId = 'base' | 'hoodie' | 'varsity';
export type TopId = 'cardigan' | 'hoodie' | 'varsity';
export type BottomId = 'denim' | 'cargos';

export interface FitSelection {
  top: TopId;
  bottom: BottomId;
  beanie: boolean;
}

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface ThemePalette {
  id: string;
  label: string;
  backdropHex: string;
  stageBlockHex: string;
  auraRgba: string;
  accentHex: string;
  accentHoverHex: string;
  accentTextHex: string;
  belowFoldHex: string;
  cardStageHex: string;
  pillTintHex: string;
}

export interface GarmentItem {
  id: GarmentId;
  name: string;
  shortName: string;
  category: 'HEADWEAR' | 'OUTERWEAR' | 'TOPS' | 'BOTTOMS' | 'FOOTWEAR';
  price: number;
  image: string;
  colorway: string;
  fabricSpec: string;
  fitNote: string;
  sizes: GarmentSize[];
  modelFit: ModelFitId;
  lookTitle: string;
  lookPrice: number;
  lookPiecesSummary: string;
  theme: ThemePalette;
}

export const GARMENTS: GarmentItem[] = [
  {
    id: 'beanie',
    name: 'Cassette Stripe Rib Beanie',
    shortName: 'Stripe Beanie',
    category: 'HEADWEAR',
    price: 38,
    image: '/assets/item-beanie.png',
    colorway: 'Coral / Mustard Rib',
    fabricSpec: '100% Combed Merino-Cotton Blend',
    fitNote: 'Chunky fisherman cuff with woven MIXTAPE cassette tab.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    modelFit: 'base',
    lookTitle: 'Studio Knit Look + Beanie',
    lookPrice: 318,
    lookPiecesSummary: 'Cardigan + Beanie + Carpenter Denim + Retro Runners',
    theme: {
      id: 'coral-knit',
      label: 'Coral / Knit',
      backdropHex: '#FFF4E2',
      stageBlockHex: '#FF705C',
      auraRgba: 'rgba(235, 94, 72, 0.56)',
      accentHex: '#E85642',
      accentHoverHex: '#D64835',
      accentTextHex: '#FFFFFF',
      belowFoldHex: '#FFFBF3',
      cardStageHex: '#FFEBE4',
      pillTintHex: '#FFE8E3',
    },
  },
  {
    id: 'varsity',
    name: 'Forest Wool Varsity Bomber',
    shortName: 'Varsity Jacket',
    category: 'OUTERWEAR',
    price: 220,
    image: '/assets/item-varsity.png',
    colorway: 'Pine / Cream Leather',
    fabricSpec: '24oz Melton Wool + Grain Sleeves',
    fitNote: 'Drop-shoulder boxy cut with chenille chest patch & striped rib.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    modelFit: 'varsity',
    lookTitle: 'Pine Varsity + Cargo Fit',
    lookPrice: 448,
    lookPiecesSummary: 'Varsity Bomber + Olive Cargos + Retro Runners',
    theme: {
      id: 'pine-sage',
      label: 'Pine / Sage',
      backdropHex: '#EFF6EE',
      stageBlockHex: '#489B71',
      auraRgba: 'rgba(28, 114, 72, 0.45)',
      accentHex: '#186A43',
      accentHoverHex: '#125535',
      accentTextHex: '#FFFFFF',
      belowFoldHex: '#F6FAF5',
      cardStageHex: '#E2F0E4',
      pillTintHex: '#DFF0E4',
    },
  },
  {
    id: 'cargos',
    name: 'Relaxed Utility Twill Cargos',
    shortName: 'Olive Cargos',
    category: 'BOTTOMS',
    price: 118,
    image: '/assets/item-cargos.png',
    colorway: 'Olive Drab Washed',
    fabricSpec: '340gsm Enzyme-Washed Ripstop Twill',
    fitNote: 'Wide straight leg with bellows pockets & cinch drawcord hems.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    modelFit: 'varsity',
    lookTitle: 'Olive Cargo + Varsity Fit',
    lookPrice: 448,
    lookPiecesSummary: 'Olive Cargos + Pine Varsity + Retro Runners',
    theme: {
      id: 'olive-sand',
      label: 'Olive / Sand',
      backdropHex: '#F6F4E7',
      stageBlockHex: '#9BA664',
      auraRgba: 'rgba(130, 140, 82, 0.50)',
      accentHex: '#596432',
      accentHoverHex: '#485227',
      accentTextHex: '#FFFFFF',
      belowFoldHex: '#FAF9F1',
      cardStageHex: '#ECEBD9',
      pillTintHex: '#EAEBD8',
    },
  },
  {
    id: 'hoodie',
    name: 'Cassette Heavyweight Hoodie',
    shortName: 'Mustard Hoodie',
    category: 'TOPS',
    price: 110,
    image: '/assets/item-hoodie.png',
    colorway: 'Sunburst Mustard',
    fabricSpec: '480gsm Loopback French Terry',
    fitNote: 'Double-lined hood, vintage puff-ink cassette print & kangaroo pocket.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    modelFit: 'hoodie',
    lookTitle: 'Mustard Hoodie Fit',
    lookPrice: 318,
    lookPiecesSummary: 'Mustard Hoodie + Carpenter Denim + Retro Runners',
    theme: {
      id: 'amber-honey',
      label: 'Amber / Honey',
      backdropHex: '#FFF5D6',
      stageBlockHex: '#F59E0B',
      auraRgba: 'rgba(244, 165, 34, 0.58)',
      accentHex: '#D97706',
      accentHoverHex: '#B45309',
      accentTextHex: '#FFFFFF',
      belowFoldHex: '#FFFBF0',
      cardStageHex: '#FDEEC7',
      pillTintHex: '#FDECC8',
    },
  },
  {
    id: 'sneakers',
    name: 'Orbit Suede Studio Runners',
    shortName: 'Retro Runners',
    category: 'FOOTWEAR',
    price: 135,
    image: '/assets/item-sneakers.png',
    colorway: 'Cream / Ochre / Stone',
    fabricSpec: 'Brushed Pigskin Suede + Breathable Mesh',
    fitNote: 'Dual-density cream EVA midsole with gum waffle traction.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    modelFit: 'base',
    lookTitle: 'Studio Knit + Runners Fit',
    lookPrice: 280,
    lookPiecesSummary: 'Striped Cardigan + Carpenter Denim + Retro Runners',
    theme: {
      id: 'sand-stone',
      label: 'Sand / Cream',
      backdropHex: '#F7F3E9',
      stageBlockHex: '#D6B88D',
      auraRgba: 'rgba(198, 166, 126, 0.56)',
      accentHex: '#2B2926',
      accentHoverHex: '#111111',
      accentTextHex: '#FFFFFF',
      belowFoldHex: '#FBF9F4',
      cardStageHex: '#EFE8DA',
      pillTintHex: '#ECE6DA',
    },
  },
  {
    id: 'cardigan',
    name: 'Multi-Stripe Chunky Cardigan',
    shortName: 'Stripe Cardigan',
    category: 'TOPS',
    price: 145,
    image: '/assets/item-cardigan.png',
    colorway: 'Coral / Mustard / Sage',
    fabricSpec: '5-Gauge Brushed Mohair-Wool Knit',
    fitNote: 'Relaxed studio drape with tortoiseshell buttons & ribbed cuffs.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    modelFit: 'base',
    lookTitle: 'Signature Cardigan Fit',
    lookPrice: 280,
    lookPiecesSummary: 'Striped Cardigan + Cassette Tee + Retro Runners',
    theme: {
      id: 'coral-butter',
      label: 'Coral / Butter',
      backdropHex: '#FFF6DF',
      stageBlockHex: '#FF5C4D',
      auraRgba: 'rgba(255, 92, 77, 0.58)',
      accentHex: '#FF5C4D',
      accentHoverHex: '#EB493A',
      accentTextHex: '#FFFFFF',
      belowFoldHex: '#FFFDF6',
      cardStageHex: '#FFEBE4',
      pillTintHex: '#FFE7E4',
    },
  },
];

export const MODEL_FITS: Record<
  ModelFitId,
  {
    id: ModelFitId;
    image: string;
    alt: string;
    tag: string;
    defaultGarmentId: GarmentId;
  }
> = {
  base: {
    id: 'base',
    image: '/assets/model-base-fit.png',
    alt: 'Smiling model wearing striped knit MIXTAPE cardigan, graphic tee, carpenter jeans, and retro sneakers',
    tag: 'BASE STUDIO FIT',
    defaultGarmentId: 'cardigan',
  },
  hoodie: {
    id: 'hoodie',
    image: '/assets/model-hoodie-fit.png',
    alt: 'Smiling model wearing bright mustard MIXTAPE cassette pullover hoodie, carpenter jeans, and retro sneakers',
    tag: 'CASSETTE HOODIE FIT',
    defaultGarmentId: 'hoodie',
  },
  varsity: {
    id: 'varsity',
    image: '/assets/model-varsity-fit.png',
    alt: 'Smiling model wearing forest green and cream wool varsity jacket, olive cargo pants, and retro sneakers',
    tag: 'VARSITY + CARGO FIT',
    defaultGarmentId: 'varsity',
  },
};

export const INITIAL_BAG_ITEMS = [
  {
    garmentId: 'cardigan' as GarmentId,
    size: 'M' as GarmentSize,
    qty: 1,
  },
  {
    garmentId: 'sneakers' as GarmentId,
    size: 'M' as GarmentSize,
    qty: 1,
  },
];

export function getModelFitAsset(fit: FitSelection): string {
  if (!fit.beanie) {
    if (fit.top === 'cardigan' && fit.bottom === 'denim') return '/assets/model-base-fit.png';
    if (fit.top === 'hoodie' && fit.bottom === 'denim') return '/assets/model-hoodie-fit.png';
    if (fit.top === 'varsity' && fit.bottom === 'cargos') return '/assets/model-varsity-fit.png';
    return `/assets/model-${fit.top}-${fit.bottom}.png`;
  }
  return `/assets/model-${fit.top}-${fit.bottom}-beanie.png`;
}

export const ALL_FIT_ASSETS: string[] = [
  '/assets/model-base-fit.png',
  '/assets/model-hoodie-fit.png',
  '/assets/model-varsity-fit.png',
  '/assets/model-cardigan-denim-beanie.png',
  '/assets/model-cardigan-cargos.png',
  '/assets/model-cardigan-cargos-beanie.png',
  '/assets/model-hoodie-denim-beanie.png',
  '/assets/model-hoodie-cargos.png',
  '/assets/model-hoodie-cargos-beanie.png',
  '/assets/model-varsity-denim.png',
  '/assets/model-varsity-denim-beanie.png',
  '/assets/model-varsity-cargos-beanie.png',
];

const TOP_LABELS: Record<TopId, string> = {
  cardigan: 'Stripe Cardigan',
  hoodie: 'Mustard Hoodie',
  varsity: 'Pine Varsity',
};

const BOTTOM_LABELS: Record<BottomId, string> = {
  denim: 'Carpenter Denim',
  cargos: 'Olive Cargos',
};

export function getFitSummary(fit: FitSelection): {
  title: string;
  alt: string;
  pieces: GarmentId[];
  totalPrice: number;
} {
  const pieces: GarmentId[] = [fit.top];
  if (fit.bottom === 'cargos') pieces.push('cargos');
  if (fit.beanie) pieces.push('beanie');
  pieces.push('sneakers');

  const topPrice = GARMENTS.find((g) => g.id === fit.top)?.price ?? 0;
  const bottomPrice =
    fit.bottom === 'cargos'
      ? GARMENTS.find((g) => g.id === 'cargos')?.price ?? 0
      : 98; // Carpenter Denim studio base
  const beaniePrice = fit.beanie ? GARMENTS.find((g) => g.id === 'beanie')?.price ?? 0 : 0;
  const sneakersPrice = GARMENTS.find((g) => g.id === 'sneakers')?.price ?? 0;

  const titleParts = [TOP_LABELS[fit.top], BOTTOM_LABELS[fit.bottom]];
  if (fit.beanie) titleParts.push('Beanie');

  return {
    title: titleParts.join(' + '),
    alt: `Model wearing ${TOP_LABELS[fit.top]}, ${BOTTOM_LABELS[fit.bottom]}${
      fit.beanie ? ', Stripe Rib Beanie' : ''
    }, and Orbit Suede Runners`,
    pieces,
    totalPrice: topPrice + bottomPrice + beaniePrice + sneakersPrice,
  };
}


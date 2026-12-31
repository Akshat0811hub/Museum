export type FlowerType =
  | 'pink-rose'
  | 'tulip'
  | 'sunflower'
  | 'white-daisy'
  | 'lavender'
  | 'peony'
  | 'cherry-blossom'
  | 'babys-breath';

export interface FlowerSpec {
  id: FlowerType;
  name: string;
  meaning: string;
  accent: string;
  secondary: string;
  image: string;
  /** Visual scale tuning so roses, peonies, lavender, and baby's breath balance like a real florist bouquet */
  scaleBoost: number;
  /** Prefer back/mid/front bouquet layer for natural florist depth */
  layerBias: 'back' | 'mid' | 'front';
}

export const EUCALYPTUS_IMAGE = '/assets/flowers/eucalyptus.webp';

export const FLOWER_CATALOG: FlowerSpec[] = [
  {
    id: 'pink-rose',
    name: 'Pink Rose',
    meaning: 'Grace & gentle admiration',
    accent: '#F3B6CB',
    secondary: '#C97D98',
    image: '/assets/flowers/pink-rose.webp',
    scaleBoost: 1.06,
    layerBias: 'front',
  },
  {
    id: 'peony',
    name: 'Peony',
    meaning: 'Soft luxury & good fortune',
    accent: '#F4A6C1',
    secondary: '#FFF1E3',
    image: '/assets/flowers/peony.webp',
    scaleBoost: 1.14,
    layerBias: 'front',
  },
  {
    id: 'tulip',
    name: 'Tulip',
    meaning: 'Warmth & spring charm',
    accent: '#E99EB8',
    secondary: '#FBE4EC',
    image: '/assets/flowers/tulip.webp',
    scaleBoost: 1.0,
    layerBias: 'mid',
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    meaning: 'Pure sunlit joy',
    accent: '#E9C46A',
    secondary: '#8B5A3C',
    image: '/assets/flowers/sunflower.webp',
    scaleBoost: 1.12,
    layerBias: 'mid',
  },
  {
    id: 'white-daisy',
    name: 'White Daisy',
    meaning: 'Fresh & cheerful ease',
    accent: '#FFFAF7',
    secondary: '#E6C27A',
    image: '/assets/flowers/white-daisy.webp',
    scaleBoost: 0.98,
    layerBias: 'mid',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    meaning: 'Serenity & calm magic',
    accent: '#B79CED',
    secondary: '#E8DDF8',
    image: '/assets/flowers/lavender.webp',
    scaleBoost: 1.05,
    layerBias: 'back',
  },
  {
    id: 'cherry-blossom',
    name: 'Cherry Blossom',
    meaning: 'Fleeting everyday beauty',
    accent: '#FAD4E2',
    secondary: '#D988A6',
    image: '/assets/flowers/cherry-blossom.webp',
    scaleBoost: 1.08,
    layerBias: 'back',
  },
  {
    id: 'babys-breath',
    name: "Baby's Breath",
    meaning: 'Delicate airy sparkle',
    accent: '#FFFAF7',
    secondary: '#D6B887',
    image: '/assets/flowers/babys-breath.webp',
    scaleBoost: 1.08,
    layerBias: 'back',
  },
];

export const FLOWER_MAP: Record<FlowerType, FlowerSpec> = FLOWER_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<FlowerType, FlowerSpec>,
);

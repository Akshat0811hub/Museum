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
}

export const FLOWER_CATALOG: FlowerSpec[] = [
  {
    id: 'pink-rose',
    name: 'Pink Rose',
    meaning: 'Grace & gentle admiration',
    accent: '#F3B6CB',
    secondary: '#C97D98',
  },
  {
    id: 'tulip',
    name: 'Tulip',
    meaning: 'Warmth & spring charm',
    accent: '#E99EB8',
    secondary: '#FBE4EC',
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    meaning: 'Pure sunlit joy',
    accent: '#E9C46A',
    secondary: '#8B5A3C',
  },
  {
    id: 'white-daisy',
    name: 'White Daisy',
    meaning: 'Fresh & cheerful ease',
    accent: '#FFFAF7',
    secondary: '#E6C27A',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    meaning: 'Serenity & calm magic',
    accent: '#B79CED',
    secondary: '#E8DDF8',
  },
  {
    id: 'peony',
    name: 'Peony',
    meaning: 'Soft luxury & good fortune',
    accent: '#F4A6C1',
    secondary: '#FFF1E3',
  },
  {
    id: 'cherry-blossom',
    name: 'Cherry Blossom',
    meaning: 'Fleeting everyday beauty',
    accent: '#FAD4E2',
    secondary: '#D988A6',
  },
  {
    id: 'babys-breath',
    name: "Baby's Breath",
    meaning: 'Delicate airy sparkle',
    accent: '#FFFAF7',
    secondary: '#D6B887',
  },
];

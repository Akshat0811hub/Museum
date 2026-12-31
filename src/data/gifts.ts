export type GiftId =
  | 'little-note'
  | 'bouquet'
  | 'gallery'
  | 'compliment-machine'
  | 'butterfly-wonderland'
  | 'little-fortune'
  | 'happy-place'
  | 'secret-envelope';

export interface GiftItem {
  id: GiftId;
  number: string;
  title: string;
  subtitle: string;
  tint: string;
  borderTint: string;
  isFinal?: boolean;
}

export const GIFTS: GiftItem[] = [
  {
    id: 'little-note',
    number: '01',
    title: 'A Little Note',
    subtitle: 'A wax-sealed letter waiting to be opened',
    tint: 'from-[#FFF1E3] to-[#FBE4EC]/70',
    borderTint: 'border-[#D6B887]/45',
  },
  {
    id: 'bouquet',
    number: '02',
    title: 'Flowers Just For You',
    subtitle: 'Arrange & keep your own custom bouquet',
    tint: 'from-[#FBE4EC]/80 to-[#FFFAF7]',
    borderTint: 'border-[#F3B6CB]/65',
  },
  {
    id: 'gallery',
    number: '03',
    title: 'The Pretty Gallery',
    subtitle: 'Editorial frames & Polaroid keepsakes',
    tint: 'from-[#E8DDF8]/70 to-[#FFFAF7]',
    borderTint: 'border-[#C97D98]/35',
  },
  {
    id: 'compliment-machine',
    number: '04',
    title: 'Your Compliment Machine',
    subtitle: 'Tap for a pocket-sized pastel compliment',
    tint: 'from-[#FBE4EC]/75 to-[#E8DDF8]/55',
    borderTint: 'border-[#F3B6CB]/65',
  },
  {
    id: 'butterfly-wonderland',
    number: '05',
    title: 'Butterfly Wonderland',
    subtitle: 'Five gentle butterflies holding hidden notes',
    tint: 'from-[#E8DDF8]/80 to-[#FFF1E3]/65',
    borderTint: 'border-[#D6B887]/45',
  },
  {
    id: 'little-fortune',
    number: '06',
    title: 'A Little Fortune',
    subtitle: 'Crack open a warm golden cookie',
    tint: 'from-[#FFF1E3] to-[#FFFAF7]',
    borderTint: 'border-[#D6B887]/60',
  },
  {
    id: 'happy-place',
    number: '07',
    title: 'Your Happy Place',
    subtitle: 'Soft moods, calm breathing & tiny smiles',
    tint: 'from-[#FFFAF7] to-[#E8DDF8]/70',
    borderTint: 'border-[#C97D98]/35',
  },
  {
    id: 'secret-envelope',
    number: '08',
    title: 'The Secret Envelope',
    subtitle: 'One last thoughtfully sealed keepsake',
    tint: 'from-[#FBE4EC] via-[#FFF1E3] to-[#E8DDF8]',
    borderTint: 'border-[#D6B887]/80',
    isFinal: true,
  },
];

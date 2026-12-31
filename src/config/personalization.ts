export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subcaption: string;
  style: 'editorial' | 'polaroid' | 'film' | 'scrapbook';
  aspect: 'portrait' | 'square' | 'tall';
  rotation?: number;
  featuredHero?: boolean;
}

export interface ButterflySecret {
  id: string;
  name: string;
  primaryColor: string;
  accentColor: string;
  message: string;
  hint: string;
}

export interface PersonalizationConfig {
  websiteTitle: string;
  tagline: string;
  /** Change this to her name! Example: "Ananya" */
  herName: string;
  /** Change this to your name! */
  yourName: string;
  themeColors: {
    pearlWhite: string;
    softBlush: string;
    pastelRose: string;
    dustyRose: string;
    deepBerry: string;
    lavenderMist: string;
    champagneGold: string;
    warmCream: string;
    cocoaBrown: string;
  };
  entrance: {
    headline: string;
    secondary: string;
    buttonLabel: string;
  };
  welcome: {
    headlinePrefix: string;
    subtitle: string;
    ctaLabel: string;
    editorialNote: string;
  };
  personalLetter: {
    greeting: string;
    paragraphs: string[];
    closing: string;
  };
  finalLetter: {
    preHeading: string;
    paragraphs: string[];
    closingLine: string;
    madeForPrefix: string;
    signaturePrefix: string;
  };
  photos: PhotoItem[];
  compliments: string[];
  fortunes: string[];
  butterflyMessages: ButterflySecret[];
  balloonMessages: string[];
  scratchSurprises: string[];
  dailyMessages: string[];
  backgroundMusic: {
    /** Optional path to a royalty-free MP3/OGG placed in /public/assets/music/ (e.g. "/assets/music/soft-piano.mp3"). Leave empty to use the built-in gentle Web Audio harp & music-box soundtrack. */
    customAudioUrl: string;
    trackTitle: string;
    defaultVolume: number;
  };
  featureVisibility: {
    magicalEntrance: boolean;
    littleNote: boolean;
    bouquetBuilder: boolean;
    prettyGallery: boolean;
    complimentMachine: boolean;
    butterflyWonderland: boolean;
    littleFortune: boolean;
    happyPlace: boolean;
    littleGames: boolean;
    secretEnvelope: boolean;
    comeBackWhenever: boolean;
    flowerMascot: boolean;
    customDesktopCursor: boolean;
    soundControls: boolean;
  };
}

export const personalization: PersonalizationConfig = {
  websiteTitle: 'A Little Something For You',
  tagline: "Because you don't need a special occasion to feel special.",

  // =========================================================================
  // EDIT THESE TWO NAMES TO PERSONALISE THE ENTIRE WEBSITE IN ONE PLACE
  // =========================================================================
  herName: 'You',
  yourName: 'Akshat',

  themeColors: {
    pearlWhite: '#FFFAF7',
    softBlush: '#FBE4EC',
    pastelRose: '#F3B6CB',
    dustyRose: '#C97D98',
    deepBerry: '#793D58',
    lavenderMist: '#E8DDF8',
    champagneGold: '#D6B887',
    warmCream: '#FFF1E3',
    cocoaBrown: '#49343D',
  },

  entrance: {
    headline: 'Psst... someone made something special for you.',
    secondary: 'No special occasion. Just because.',
    buttonLabel: 'Unwrap Your Surprise 🎀',
  },

  welcome: {
    headlinePrefix: 'Hey,',
    subtitle:
      'Not your birthday. Not a special occasion. Just a little something to make your day prettier.',
    ctaLabel: 'Explore Your Surprises',
    editorialNote: 'Edition No. 01 · Crafted with care',
  },

  personalLetter: {
    greeting: 'Hey, you!',
    paragraphs: [
      'I thought your day deserved a little unexpected happiness.',
      'So instead of sending another ordinary message, I made you something a little different.',
      "I hope it makes you smile, even if it's just for a moment.",
    ],
    closing: "Enjoy your little surprises. They're all yours. ♡",
  },

  finalLetter: {
    preHeading: 'One last little thing...',
    paragraphs: [
      "I don't know everything about you yet.",
      'But some people make you curious to know them a little more.',
      'So I made this little corner of the internet just for you.',
      'No special occasion. No expectations.',
      'Just a little effort to make your day a little prettier.',
      'I hope somewhere between the flowers, butterflies and silly little surprises, you found a reason to smile.',
      'And if you did, making this was completely worth it.',
    ],
    closingLine: 'Keep smiling, pretty girl. ♡',
    madeForPrefix: 'Made especially for',
    signaturePrefix: 'From,',
  },

  // =========================================================================
  // REPLACE THESE PLACEHOLDER IMAGES WITH HER PHOTOGRAPHS IN /public/assets/photos/
  // Recommended: optimised .webp or .avif files (e.g. photo-1.webp ... photo-6.webp)
  // =========================================================================
  photos: [
    {
      id: 'photo-1',
      src: '/assets/photos/photo-1.svg',
      alt: 'Featured editorial portrait placeholder — replace with her favourite photo',
      caption: 'Main character energy.',
      subcaption: 'Frame 01 · Cover Portrait',
      style: 'editorial',
      aspect: 'portrait',
      rotation: 0,
      featuredHero: true,
    },
    {
      id: 'photo-2',
      src: '/assets/photos/photo-2.svg',
      alt: 'Editorial Polaroid placeholder — replace with her photograph',
      caption: 'Effortlessly pretty.',
      subcaption: 'Polaroid No. 02',
      style: 'polaroid',
      aspect: 'square',
      rotation: -2.2,
    },
    {
      id: 'photo-3',
      src: '/assets/photos/photo-3.svg',
      alt: 'Gallery frame placeholder — replace with her photograph',
      caption: 'Some pictures deserve their own gallery.',
      subcaption: 'Plate 03 · Archive',
      style: 'editorial',
      aspect: 'tall',
      rotation: 0,
    },
    {
      id: 'photo-4',
      src: '/assets/photos/photo-4.svg',
      alt: '35mm film frame placeholder — replace with her photograph',
      caption: 'An ordinary moment, an extraordinary picture.',
      subcaption: '35mm · Roll 04A',
      style: 'film',
      aspect: 'portrait',
      rotation: 1.5,
    },
    {
      id: 'photo-5',
      src: '/assets/photos/photo-5.svg',
      alt: 'Scrapbook print placeholder — replace with her photograph',
      caption: 'Pretty looks good on you.',
      subcaption: 'Scrapbook · No. 05',
      style: 'scrapbook',
      aspect: 'square',
      rotation: -1.6,
    },
    {
      id: 'photo-6',
      src: '/assets/photos/photo-6.svg',
      alt: 'Editorial portrait placeholder — replace with her photograph',
      caption: 'The kind of glow that makes the whole frame softer.',
      subcaption: 'Finale · Plate 06',
      style: 'polaroid',
      aspect: 'portrait',
      rotation: 1.8,
    },
  ],

  compliments: [
    'Pretty is an understatement.',
    'Your smile deserves its own fan club.',
    'Main character energy looks good on you.',
    'I hope today gives you plenty of reasons to smile.',
    'You make being adorable look effortless.',
    'The camera clearly has a favourite.',
    "You're definitely not an ordinary notification.",
    "A little reminder: you're lovely.",
    'Somehow you make even a regular Tuesday feel slightly cinematic.',
    'You have the kind of charm people try to write songs about.',
    'Graceful, bright, and genuinely hard not to admire.',
    'If elegance had a favourite colour, it would match your vibe.',
    'Honestly, your smile could fix a cloudy afternoon.',
    'You carry a quiet kind of magic without even trying.',
    'There is something effortlessly refreshing about your energy.',
    'You look like a page torn from a really good art book.',
    'Softness and confidence look incredible on you together.',
    'Every detail about your style feels thoughtfully you.',
    'You have the rare talent of making people feel lighter just by being around.',
    'A ten out of ten, and that still feels slightly conservative.',
    'If good vibes were a gallery, you would be the centrepiece.',
    'Your laugh probably makes every room a little warmer.',
    'You make kindness look unmistakably cool.',
    'Photogenic is not a strong enough word for you.',
    'You have main-character lighting wherever you go.',
    'Just seeing your name pop up makes a day noticeably better.',
    'You bring a calm, sunlit kind of pretty to everything.',
    'Not everyone can pull off effortless — somehow you do it daily.',
    'You are the pleasant plot twist of an ordinary week.',
    'Your presence feels like golden hour in human form.',
    'There is a lovely warmth in the way you carry yourself.',
    'You deserve flowers on completely random weekdays.',
    'Honestly, the standard just went up.',
    'You look like someone who makes small moments memorable.',
    'Subtle, radiant, and impossible to overlook.',
    'If charm were a currency, you would be effortlessly wealthy.',
    'Your aesthetic belongs in a museum of pretty things.',
    'You have the kind of smile that quietly steals the scene.',
    'Every frame is better when you are in it.',
    'You make ordinary conversations feel worth looking forward to.',
    'Poised, sweet, and genuinely captivating.',
    'Whatever you are doing, keep doing it — it is working remarkably well.',
    'You have that rare sparkle that cannot be faked or filtered.',
    'Even a tiny hello from you carries good energy.',
    'You are proof that thoughtful beauty never goes out of style.',
    'There is something wonderfully magnetic about your calm confidence.',
    'You make simplicity look like high fashion.',
    'A gentle reminder that you are much more remarkable than you realise.',
    'You have the sort of presence that lingers like a favourite melody.',
    'Too charming to be just another message in an inbox.',
    'You deserve every bit of softness this week can offer.',
    'If sunlight had a personality, it would look a lot like yours.',
    'You make being yourself look like an art form.',
    'Elegance looks completely natural on you.',
    'The universe definitely took its time on you.',
    'Just in case nobody told you today: you are effortlessly stunning.',
  ],

  fortunes: [
    'Something lovely is waiting for you.',
    'Today looks better with your smile in it.',
    'Good things take their own beautiful time.',
    'Your next little adventure might surprise you.',
    'A quiet moment soon will turn into a favourite memory.',
    'Someone out there is glad they crossed paths with you.',
    'A small unexpected kindness is heading your way this week.',
    'Your softest days are often where the best chapters begin.',
    'Expect a reason to grin at your phone very soon.',
    'The energy you put out is circling back with interest.',
    'A peaceful evening and a great playlist are in your near future.',
    'You are right on time for something wonderful.',
    'Curiosity will lead you somewhere genuinely delightful.',
    'A compliment you did not expect is going to stay with you all day.',
    'Little joys are quietly lining up for you.',
    'Trust the gentle pace — the best stories never rush.',
    'Something sweet is brewing just around the corner.',
    'Your natural charm is doing more good than you know.',
    'A golden-hour moment this week is going to feel extra cinematic.',
    'You will soon laugh harder than you planned to.',
    'Good coffee, soft skies, and easy conversations await you.',
    'An ordinary day is about to surprise you in the nicest way.',
    'Keep leaving room for small magic — it knows where to find you.',
    'A thoughtful gesture is closer than it looks.',
    'You are entering a chapter filled with calm and bright mornings.',
    'Let yourself enjoy being appreciated — you have earned it.',
    'The next song that catches your ear will fit your mood perfectly.',
    'A tiny spark of curiosity could turn into something lovely.',
    'Everything feels lighter when you take a slow breath and smile.',
    'Warmth follows you effortlessly wherever you choose to go.',
    'Your lucky charm today is simply being yourself.',
    'A delightful coincidence is quietly arranging itself for you.',
    'Take the scenic route — something pretty is waiting to be noticed.',
    'Tonight deserves cosy lighting and zero stress.',
    'You are about to make someone smile without even realising it.',
    'Fortune favours the genuinely kind — which puts you far ahead.',
  ],

  butterflyMessages: [
    {
      id: 'rose-monarch',
      name: 'Rose Petal Wing',
      primaryColor: '#F3B6CB',
      accentColor: '#793D58',
      message: 'You have the kind of gentle presence that makes everything feel softer.',
      hint: 'Drifting near the blush roses',
    },
    {
      id: 'lavender-swallowtail',
      name: 'Lavender Mist',
      primaryColor: '#E8DDF8',
      accentColor: '#8E6EB8',
      message: 'Effortless charm really is your superpower, whether you notice it or not.',
      hint: 'Resting by the lavender breeze',
    },
    {
      id: 'champagne-morpho',
      name: 'Champagne Glow',
      primaryColor: '#D6B887',
      accentColor: '#793D58',
      message: 'Just a tiny reminder: you are someone worth putting extra thought into.',
      hint: 'Catching the golden light',
    },
    {
      id: 'pearl-luna',
      name: 'Pearl Cloud',
      primaryColor: '#FFF1E3',
      accentColor: '#C97D98',
      message: 'Your smile has a quiet way of making any day noticeably brighter.',
      hint: 'Gliding across the warm sky',
    },
    {
      id: 'berry-admiral',
      name: 'Velvet Berry',
      primaryColor: '#C97D98',
      accentColor: '#49343D',
      message: 'Some people are easy to talk to and even easier to admire. You are one of them.',
      hint: 'Dancing above the wildflowers',
    },
  ],

  balloonMessages: [
    'You just popped a pocket of good luck! ✨',
    'Reminder: your smile is top-tier.',
    'You deserve random little surprises.',
    'Main character energy, confirmed.',
    'Today is better simply because you are in it.',
    'Effortlessly lovely, every single day.',
    'Hope something sweet happens to you today.',
    'You make good vibes look completely natural.',
    'A little burst of pastel happiness for you 🎀',
    'Honestly? Pretty iconic.',
    'Keep shining at your own peaceful pace.',
    'Someone thought you deserved a smile right now.',
  ],

  scratchSurprises: [
    'Hidden message: You are effortlessly pretty — no filter, no effort required.',
    'Golden ticket: Redeemable anytime for one sincere compliment (and you already earned ten).',
    'Secret note: Talking to you is easily one of the nicer parts of the day.',
    'Lucky reveal: You have the kind of energy people remember fondly.',
    'Atelier note: A rare blend of warmth, style, and quiet charm.',
    'Little reminder: You deserve softness, flowers, and genuinely good days.',
    'Sparkle status: Unreasonably charming, respectfully admired.',
    'Keepsake thought: Even a small smile from you upgrades the whole afternoon.',
    'Editorial verdict: Easily the highlight of the gallery.',
    'Final reveal: Someone really enjoyed making this just to see you smile. ♡',
  ],

  dailyMessages: [
    'Good things feel a little closer on days like today. Keep smiling.',
    'A quiet reminder: you are effortlessly lovely, even on ordinary days.',
    'May today bring you soft light, good music, and at least one unexpected laugh.',
    'You do not need a grand reason to celebrate yourself a little today.',
    'If today feels busy, take a slow breath — you handle everything with so much grace.',
    'Someone thinks you are genuinely wonderful. Carry that gently today.',
    'Here is your daily bouquet of good vibes and pastel skies.',
    'Pretty looks good on you, and so does peace of mind.',
    'Today’s forecast: subtle magic and a very high chance of you looking great.',
    'Never underestimate how much warmth a single smile from you carries.',
    'You deserve unhurried mornings and cosy evenings.',
    'Main-character energy is officially active for the next 24 hours.',
    'Little joys are quietly looking for you today — keep an eye out.',
    'You are the kind of person who makes small moments feel cinematic.',
    'A fresh day, a clean page, and a reminder that you are truly appreciated.',
    'Kindness and charm look completely natural on you.',
    'Hope your coffee tastes extra good and your playlists hit every note today.',
    'Even on quiet days, your sparkle never actually dims.',
    'Take up space, enjoy the moment, and let today treat you gently.',
    'Just checking in from your little corner of the internet: you are lovely.',
    'Whatever is on your list today, you have got this with effortless poise.',
    'Some days call for flowers; honestly, every day with you does.',
    'You make simple moments feel thoughtfully curated.',
    'May the rest of your day unfold as smoothly as silk ribbon.',
    'Here is a pocket-sized compliment to keep with you until tonight: you shine.',
    'No special occasion required — you are worth celebrating on a random weekday.',
    'Wishing you calm skies, warm light, and reasons to grin.',
    'Your vibe is somewhere between luxury stationery and sunlit wildflowers.',
    'Pause for five seconds, drop your shoulders, and remember you are doing great.',
    'A gentle hello from a place built solely to brighten your screen.',
    'Whenever you open this page, know that a little smile was wrapped up here for you. ♡',
  ],

  backgroundMusic: {
    customAudioUrl: '',
    trackTitle: 'Music Box in Pearl Mist',
    defaultVolume: 0.35,
  },

  featureVisibility: {
    magicalEntrance: true,
    littleNote: true,
    bouquetBuilder: true,
    prettyGallery: true,
    complimentMachine: true,
    butterflyWonderland: true,
    littleFortune: true,
    happyPlace: true,
    littleGames: true,
    secretEnvelope: true,
    comeBackWhenever: true,
    flowerMascot: true,
    customDesktopCursor: true,
    soundControls: true,
  },
};

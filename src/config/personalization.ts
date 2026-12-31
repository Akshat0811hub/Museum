export interface PhotoItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  subcaption: string;
  style: 'editorial' | 'polaroid' | 'film' | 'scrapbook';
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
  /** Change this to her name! */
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
  // PERSONALISATION NAMES
  // =========================================================================
  herName: 'Tanisha',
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
    editorialNote: 'Private Exhibition · Curated for Tanisha',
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
  // TANISHA'S 5 PHOTOGRAPHS IN /public/assets/photos/
  // Rendered strictly at natural aspect ratios — zero cropping, zero cutting.
  // =========================================================================
  photos: [
    {
      id: 'photo-1',
      src: '/assets/photos/photo-1.jpeg',
      width: 960,
      height: 1280,
      alt: 'Tanisha — Cover editorial portrait',
      caption: 'The kind of frame that makes the whole room pause for a second.',
      subcaption: 'Plate 01 · Cover Portrait',
      style: 'editorial',
      rotation: 0,
      featuredHero: true,
    },
    {
      id: 'photo-2',
      src: '/assets/photos/photo-2.jpeg',
      width: 878,
      height: 1560,
      alt: 'Tanisha — Polaroid print portrait',
      caption: 'Effortlessly pretty — like sunlight decided where its favourite place was.',
      subcaption: 'Polaroid No. 02',
      style: 'polaroid',
      rotation: -1.6,
    },
    {
      id: 'photo-3',
      src: '/assets/photos/photo-3.jpeg',
      width: 878,
      height: 1560,
      alt: 'Tanisha — Curated archive portrait',
      caption: 'Some pictures belong in a camera roll. Yours belong in a gallery.',
      subcaption: 'Plate 03 · Archive',
      style: 'editorial',
      rotation: 0,
    },
    {
      id: 'photo-4',
      src: '/assets/photos/photo-4.jpeg',
      width: 888,
      height: 1560,
      alt: 'Tanisha — 35mm film styled portrait',
      caption: 'An ordinary second, quietly turned unforgettable just by you being in it.',
      subcaption: '35mm · Frame 04A',
      style: 'film',
      rotation: 1.2,
    },
    {
      id: 'photo-5',
      src: '/assets/photos/photo-5.jpeg',
      width: 878,
      height: 1560,
      alt: 'Tanisha — Scrapbook framed portrait',
      caption: 'Grace, warmth, and an unfair amount of main-character energy.',
      subcaption: 'Scrapbook · No. 05',
      style: 'scrapbook',
      rotation: -1.3,
    },
  ],

  // 58 unique, felt, Awwwards-editorial compliments & subtle flirty lines (zero repeats)
  compliments: [
    'Pretty feels a little too small a word for the way you carry yourself, Tanisha.',
    'If a smile could rewrite the mood of an entire evening, yours already has.',
    'You are the rare kind of notification I actually hope to see when my phone lights up.',
    'Honestly, the camera is not even trying to hide who its favourite person is.',
    'There is something quietly magnetic about you — the kind of charm that never has to raise its voice.',
    'You look like the exact line in a song people replay three times just to feel it again.',
    'Not to be dramatic, but you make ordinary weekdays look suspiciously cinematic.',
    'You have that effortless softness that somehow makes the whole atmosphere calmer.',
    'Careful — being this easy to admire is going to spoil everyone else’s standards.',
    'Some people enter a frame; you completely change the lighting in it.',
    'Your smile deserves its own little fan club, and I am politely applying for early membership.',
    'Even the smallest hello from you has a way of lingering longer than it probably should.',
    'You wear grace so naturally it almost feels unfair to the rest of us.',
    'If golden hour ever took a human form, it would borrow your warmth first.',
    'You make being effortlessly adorable look like second nature.',
    'There is a softness in your presence and a quiet spark in your eyes — dangerous combination, honestly.',
    'I did not plan on smiling at my screen this much lately, yet here you are.',
    'You look like a page somebody folds the corner of in their favourite art book.',
    'A tiny truth: talking to you feels like finding the best seat in a quiet café.',
    'Pretty is an understatement — captivating is much closer to accurate.',
    'You have the kind of beauty that does not demand attention; it just gently keeps it.',
    'Somehow you manage to be both soothing and slightly distracting at the exact same time.',
    'Every detail about your style looks like it was chosen with poetry in mind.',
    'If charm were an exhibition, they would have to give you the whole wing.',
    'You are proof that the loveliest things in life never have to try too hard.',
    'Just in case today got too loud: you are genuinely, effortlessly stunning.',
    'Your energy feels like a slow Sunday morning with warm sunlight on the curtains.',
    'I am fairly certain you have no idea how effortlessly you brighten a moment.',
    'You are the pleasant plot twist an ordinary week never sees coming.',
    'There is something wonderfully refreshing about how real and warm you feel.',
    'Not everyone can make simplicity look like high fashion — you do it without blinking.',
    'Your laugh probably turns average conversations into ones worth remembering.',
    'If elegance had a signature, it would look suspiciously like your vibe.',
    'Honestly, ten out of ten still feels like we are underestimating you.',
    'You deserve random flowers on completely unremarkable Tuesdays.',
    'You have the kind of presence that stays in a room softly even after you leave.',
    'A gentle reminder: you are far more captivating than you give yourself credit for.',
    'Between your warmth and that smile, you really do not play fair.',
    'You make curiosity feel like the nicest feeling in the world.',
    'Some people look pretty in photos; you make the whole photograph feel alive.',
    'Softness and quiet confidence look remarkable together on you, Tanisha.',
    'You have a rare talent for making small moments feel worth slowing down for.',
    'If good taste were a person, it would ask you for advice.',
    'You carry a calm little magic that no filter could ever imitate.',
    'Whatever spell you accidentally cast to stay this lovely, please never break it.',
    'Talking to you is dangerously close to becoming the highlight of my day.',
    'You look like someone worth writing real letters to, not just quick texts.',
    'Even a quiet glance from you has more story in it than most whole movies.',
    'You bring a sunlit kind of poise to every frame you step into.',
    'Honestly, making this whole website just to borrow one smile from you was an easy decision.',
    'You make warmth look unmistakably cool.',
    'There is a calm radiance about you that feels rare in the nicest way.',
    'If someone asked what main-character energy looks like, I would just point to your gallery.',
    'You are the kind of lovely that makes someone want to put in a little extra thought.',
    'Every time you smile, the whole mood quietly upgrades itself.',
    'Poised, warm, a little bit unforgettable — yes, that is entirely about you.',
    'You have that effortless glow that makes people look twice and smile once.',
    'Just a soft truth for today: crossing paths with you has been genuinely lovely.',
  ],

  // 36 warm, poetic, completely unique fortunes
  fortunes: [
    'Something unexpectedly lovely is quietly making its way to you.',
    'Today already looks noticeably better with your smile in it.',
    'The best stories take their own unhurried, golden time.',
    'Your next small adventure is going to surprise you in the sweetest way.',
    'An ordinary evening soon will turn into a moment you keep replaying.',
    'Someone out there is very glad their path crossed yours.',
    'A gentle kind of luck is following you softly all week.',
    'Your calmest days are often where the prettiest chapters begin.',
    'Expect a message soon that makes you smile at your phone without meaning to.',
    'All the warmth you put into the world is circling back with interest.',
    'A slow evening, warm lighting, and the exact right song are waiting for you.',
    'You are right on time for something quietly wonderful.',
    'Following a tiny spark of curiosity will lead somewhere genuinely delightful.',
    'A compliment you did not expect is going to stay warm in your pocket all day.',
    'Little joys are quietly lining up just around your next corner.',
    'Trust the unhurried pace — rare things never need to rush.',
    'Something sweet is brewing just beyond what you can see today.',
    'Your quiet charm is brightening more moments than you realise.',
    'A golden-hour walk this week is going to feel like a scene from an indie film.',
    'You are about to laugh much harder than you planned to.',
    'Good coffee, soft skies, and easy late-night conversations are ahead of you.',
    'A regular weekday is about to surprise you with something thoughtful.',
    'Keep leaving a little space for magic — it already knows your name.',
    'A genuine, thoughtful gesture is closer than it looks.',
    'You are stepping into a stretch of soft mornings and lighter afternoons.',
    'Let yourself enjoy being appreciated — you do not have to downplay it.',
    'The next song you stumble upon will feel like it was written for your mood.',
    'A small coincidence soon will feel far too sweet to be accidental.',
    'Everything gets gentler the second you take a slow breath and let your shoulders drop.',
    'Warmth follows you effortlessly wherever you decide to wander.',
    'Your best lucky charm today is simply showing up as yourself.',
    'A delightful little plot twist is quietly arranging itself in your favour.',
    'Take the scenic route — something pretty is waiting for you to notice it.',
    'Tonight calls for soft music, zero rush, and treating yourself kindly.',
    'You are going to make someone’s whole day better without even trying.',
    'Fortune has always had a soft spot for genuinely kind hearts — you are well ahead.',
  ],

  // 5 unique butterfly notes (distinct from compliments)
  butterflyMessages: [
    {
      id: 'rose-monarch',
      name: 'Rose Petal Wing',
      primaryColor: '#F3B6CB',
      accentColor: '#793D58',
      message: 'You have a quiet grace that turns even the simplest moment into something soft.',
      hint: 'Drifting near the blush roses',
    },
    {
      id: 'lavender-swallowtail',
      name: 'Lavender Mist',
      primaryColor: '#E8DDF8',
      accentColor: '#8E6EB8',
      message: 'Somewhere between your warmth and your poise, you make admiration feel effortless.',
      hint: 'Resting by the lavender breeze',
    },
    {
      id: 'champagne-morpho',
      name: 'Champagne Glow',
      primaryColor: '#D6B887',
      accentColor: '#793D58',
      message: 'Little reminder, Tanisha: you are genuinely worth the extra thought and effort.',
      hint: 'Catching the golden light',
    },
    {
      id: 'pearl-luna',
      name: 'Pearl Cloud',
      primaryColor: '#FFF1E3',
      accentColor: '#C97D98',
      message: 'Not everyone brings calm and sparkle into the same room — somehow you do both.',
      hint: 'Gliding across the warm sky',
    },
    {
      id: 'berry-admiral',
      name: 'Velvet Berry',
      primaryColor: '#C97D98',
      accentColor: '#49343D',
      message: 'Some people are easy to talk to and even easier to think fondly of. You are definitely one of them.',
      hint: 'Dancing above the wildflowers',
    },
  ],

  // 12 unique balloon pop notes
  balloonMessages: [
    'Popped! One pocket of soft luck reserved for Tanisha ✨',
    'Truth inside this balloon: your smile is genuinely undefeated.',
    'Zero occasions needed — you deserve little surprises anyway.',
    'Confirmed: effortless elegance suits you dangerously well.',
    'Just a pastel reminder that today is brighter with you in it.',
    'You make calm confidence look completely natural.',
    'Wishing you an unexpectedly sweet moment before tonight.',
    'Honestly, your whole aesthetic deserves a standing ovation.',
    'A tiny burst of blush-pink happiness, floating straight to you 🎀',
    'Not to flatter you too much, but you really are quite memorable.',
    'Move at your own peaceful pace — you always shine anyway.',
    'Someone smiled the entire time putting these little notes together.',
  ],

  // 10 unique scratch-card reveals
  scratchSurprises: [
    'Uncovered note: Effortlessly pretty — no filter, no lighting tricks, just you.',
    'Golden pass: Good for unlimited sincere compliments (though you keep earning more).',
    'Quiet confession: Getting to know you has been easily one of the nicer parts of lately.',
    'Silver-lining reveal: You carry the exact kind of warmth people remember fondly.',
    'Atelier stamp: A rare mix of softness, wit, and undeniable charm.',
    'Pocket reminder: You deserve gentle mornings, fresh blooms, and unhurried days.',
    'Curator verdict: Smoothly stealing the spotlight without even trying.',
    'Hidden postscript: One genuine smile from you upgrades the entire afternoon.',
    'Gallery whisper: Easily the prettiest piece in this whole digital museum.',
    'Secret note: If this made your eyes crinkle with a tiny smile, mission accomplished. ♡',
  ],

  // 31 unique daily rotating notes (zero overlap with compliments/fortunes)
  dailyMessages: [
    'Good days feel closer when you start them knowing you are appreciated, Tanisha.',
    'A soft check-in: you are effortlessly lovely, even on the quietest weekdays.',
    'May today bring you warm light, a great playlist, and one laugh you did not expect.',
    'You never need a milestone on the calendar to celebrate yourself a little.',
    'If today feels fast, take one unhurried breath — you handle everything with real grace.',
    'Someone out here thinks you are genuinely wonderful. Keep that tucked nearby today.',
    'Sending you a fresh digital bouquet and the calmest kind of pastel skies.',
    'Peace of mind looks just as good on you as that smile does.',
    'Today’s quiet forecast: subtle magic and a very high chance of you turning heads.',
    'Never underestimate how much warmth a single kind word from you leaves behind.',
    'You deserve slow coffee, golden evenings, and zero unnecessary stress.',
    'Main-character glow is officially active for the next twenty-four hours.',
    'Small, lovely surprises are looking for you today — leave a little room for them.',
    'You turn ordinary afternoons into the kind of scenes worth framing.',
    'A fresh morning, a blank page, and a gentle reminder that you are admired.',
    'Warmth and style look completely effortless when you are wearing them.',
    'Hope your day flows smoothly and your favourite song plays right when you need it.',
    'Even on quieter days, your natural sparkle never actually fades.',
    'Take up space gently, enjoy the little things, and let today treat you softly.',
    'Just a small hello from your private corner of the internet: you are truly lovely.',
    'Whatever is waiting on your list today, you carry more than enough poise for it.',
    'Some days ask for flowers; honestly, every day feels nicer with a few for you.',
    'You make simple moments feel thoughtfully curated just by showing up.',
    'May the rest of your day unfold as smoothly as silk ribbon.',
    'Here is a pocket-sized truth to carry until tonight: you shine without trying.',
    'No special date needed — you are worth celebrating on a completely random day.',
    'Wishing you clear skies, soft light, and at least two reasons to grin.',
    'Your vibe lives somewhere between luxury stationery and sunlit wildflowers.',
    'Pause for five quiet seconds, unclench your jaw, and remember you are doing beautifully.',
    'A warm hello from a tiny corner built purely to brighten your screen.',
    'Whenever you open this page, Tanisha, remember a little smile was wrapped here just for you. ♡',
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

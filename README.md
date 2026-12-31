# A Little Something For You 🎀

> *Because you don't need a special occasion to feel special.*

A personalised, mobile-first, interactive digital gift experience crafted with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Designed to feel like luxury digital stationery and an interactive storybook keepsake rather than an ordinary website.

---

## Included Experiences

1. **The Magical Entrance** — Full-screen interactive 3D-style gift box with satin ribbon, floating petals, gliding butterflies, sparkle burst, and skippable intro.
2. **Hello, Pretty Girl** — Time-aware greeting, editorial welcome copy, and framed portrait showcase with gentle parallax tilt and untouched image rendering.
3. **The Surprise Wonderland** — 8 illustrated mystery gift boxes with local progress tracking (`0 of 8 surprises discovered`), automatic unlock for the final secret envelope, and an accessible early-reveal option.
4. **A Little Note** — Wax-sealed cotton envelope that opens into a softly animated letter.
5. **Build Your Own Bouquet** — Virtual floral atelier with 8 botanical flower types, 3 bouquet shapes, 5 wrapping papers, 5 satin ribbons, personal note card, and high-resolution PNG export.
6. **The Pretty Gallery** — *"The Art of Being You"* mixing editorial magazine frames, Polaroids, 35mm film frames, scrapbook cards, and an accessible full-screen lightbox with swipe & zoom controls.
7. **The Compliment Machine** — Pastel vintage dispenser with 56 original non-repeating compliments, sparkle burst, copy-to-clipboard, and locally saved favourites.
8. **Butterfly Wonderland** — Calm interactive meadow with 5 butterflies carrying hidden notes (plus accessible direct-tap pills) and a blooming keepsake flower reward.
9. **A Little Fortune** — Golden fortune cookie on a porcelain plate with 36 non-repeating warm fortunes.
10. **Your Happy Place** — Mood-based interactive spaces (`Happy`, `Tired`, `Sad`, `Stressed`, `Bored`, `Need a smile`) including a 4-4-6 visual breathing flower with optional harmonic chime.
11. **Little Games, Big Smiles** — 5 relaxing, touch-friendly mini-games: *Pop the Balloons*, *Scratch the Surprise* (HTML5 Canvas + tap-to-reveal), *Collect the Stars*, *Make a Wish* (completely private, never saved or sent), and *Memory Match*.
12. **The Secret Envelope** — Wax-sealed finale surrounded by flowers and butterflies, unfolding into the closing handwritten letter and final blooming flower animation.
13. **Come Back Whenever** — Daily rotating compliment system (deterministic local calendar hash — zero backend needed) and quick links back to the wonderland or florist.

---

## Personalisation Guide

Every piece of personal content lives in one central file:

- **`src/config/personalization.ts`**

Open that file to customise:
- `herName` — Her name (displayed in the Hero, envelopes, bouquet export, and finale)
- `yourName` — Your signature name
- `photos` — Image paths, alt text, captions, and editorial frame styles
- `welcome`, `personalLetter`, `finalLetter` — Custom messages
- `compliments`, `fortunes`, `dailyMessages`, `butterflyMessages` — Editable text collections
- `backgroundMusic.customAudioUrl` — Optional path to your own royalty-free `.mp3` / `.ogg` in `/public/assets/music/` (when left empty, a built-in Web Audio harp & music-box melody plays when toggled on)
- `featureVisibility` — Toggle individual experiences or visual enhancements on/off

### Replacing Placeholder Photographs

1. Convert her photographs to optimised **WebP** or **AVIF** (recommended max width `1400px`, quality `80–85%`).
2. Save them inside **`public/assets/photos/`** (for example `photo-1.webp` through `photo-6.webp`).
3. Update the `src` and `alt` fields inside the `photos` array in `src/config/personalization.ts`.

> **Privacy reminder:** Only publish photographs with appropriate permission. Never include private credentials in frontend code.

---

## Local Development

```bash
npm install
npm run dev
```

### Quality & Build Checks

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

---

## Deployment

### Vercel (Recommended)

`vercel.json` is preconfigured with SPA rewrites, immutable asset caching, `X-Robots-Tag: noindex, nofollow`, and strict privacy headers.

```bash
vercel --prod
```

For private password protection on Vercel, enable **Deployment Protection / Password Protection** in your Vercel Project Settings (server-side, never client-side).

### Hostinger (Static Hosting)

1. Run `npm run build`.
2. Upload the entire contents of `dist/` into your Hostinger `public_html/` directory.
3. Enable **Password Protect Directories** in Hostinger hPanel if you want private access.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

---

## Privacy & Accessibility

- `noindex, nofollow, noarchive` via `<meta>` tags, `public/robots.txt`, and `X-Robots-Tag` headers.
- Zero analytics, zero tracking pixels, zero camera/microphone/location access.
- Music is **disabled by default** and respects browser autoplay policies.
- Full keyboard accessibility, visible focus indicators, `prefers-reduced-motion` support, and tap alternatives for gesture-based mini-games.

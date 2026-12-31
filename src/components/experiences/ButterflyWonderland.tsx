import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { personalization, type ButterflySecret } from '../../config/personalization';
import { useEnvironment } from '../../hooks/useEnvironment';
import { BloomingKeepsakeFlower, ButterflySvg } from '../common/FloralIllustrations';
import { soundEngine } from '../../utils/soundEngine';

const BUTTERFLY_SPOTS = [
  { top: '18%', left: '14%', dx: [0, 22, -10, 0], dy: [0, -14, 10, 0], dur: 8.5 },
  { top: '24%', left: '68%', dx: [0, -24, 12, 0], dy: [0, 14, -12, 0], dur: 9.2 },
  { top: '52%', left: '42%', dx: [0, 18, -18, 0], dy: [0, -16, 8, 0], dur: 7.8 },
  { top: '62%', left: '16%', dx: [0, 20, -8, 0], dy: [0, -10, 14, 0], dur: 9.8 },
  { top: '58%', left: '72%', dx: [0, -18, 14, 0], dy: [0, -14, 10, 0], dur: 8.8 },
];

export function ButterflyWonderland() {
  const butterflies = personalization.butterflyMessages;
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [activeButterfly, setActiveButterfly] = useState<ButterflySecret | null>(null);
  const { prefersReducedMotion } = useEnvironment();

  const allFound = foundIds.length >= butterflies.length;

  const handleCatch = (bf: ButterflySecret) => {
    setActiveButterfly(bf);
    if (!foundIds.includes(bf.id)) {
      const next = [...foundIds, bf.id];
      setFoundIds(next);
      soundEngine.playSfx(next.length >= butterflies.length ? 'bloom' : 'sparkle');
    } else {
      soundEngine.playSfx('chime');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[#49343D]/80">
          Tap the five butterflies gliding through the garden to reveal their hidden notes.
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D6B887]/55 bg-[#FFF1E3] px-3.5 py-1 text-xs font-semibold text-[#793D58]">
          <Sparkles className="h-3.5 w-3.5 text-[#D6B887]" />
          {foundIds.length} / {butterflies.length} discovered
        </span>
      </div>

      {/* Dreamy Pastel Meadow */}
      <div className="relative h-[320px] w-full overflow-hidden rounded-[26px] border border-[#D6B887]/45 bg-gradient-to-b from-[#E8DDF8]/80 via-[#FBE4EC]/75 to-[#FFF1E3] shadow-inner sm:h-[360px]">
        {/* Soft sunlight glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-[#FFFAF7]/85 blur-2xl"
        />

        {/* Meadow hills & wildflowers SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-36 w-full"
        >
          <path d="M0 140 Q200 70 420 130 T800 110 L800 220 L0 220 Z" fill="#E3EBD9" fillOpacity="0.7" />
          <path d="M0 165 Q240 115 480 158 T800 148 L800 220 L0 220 Z" fill="#D4E2C8" fillOpacity="0.85" />
          {[75, 165, 290, 415, 535, 650, 735].map((x, idx) => (
            <g key={x} transform={`translate(${x} ${152 + (idx % 3) * 12})`}>
              <line x1="0" y1="0" x2="0" y2="28" stroke="#7A9672" strokeWidth="2.2" />
              <circle
                cx="0"
                cy="0"
                r="7"
                fill={['#F3B6CB', '#FFFAF7', '#E8DDF8', '#D6B887'][idx % 4]}
              />
              <circle cx="0" cy="0" r="2.6" fill="#D6B887" />
            </g>
          ))}
        </svg>

        {/* Five Gentle Interactive Butterflies */}
        {butterflies.map((bf, idx) => {
          const spot = BUTTERFLY_SPOTS[idx % BUTTERFLY_SPOTS.length];
          const isFound = foundIds.includes(bf.id);

          return (
            <motion.button
              key={bf.id}
              type="button"
              onClick={() => handleCatch(bf)}
              aria-label={`Tap ${bf.name} butterfly${isFound ? ' (already discovered)' : ''}`}
              style={{ top: spot.top, left: spot.left }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: spot.dx, y: spot.dy }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: spot.dur, repeat: Infinity, ease: 'easeInOut' }
              }
              whileHover={{ scale: 1.16 }}
              whileTap={{ scale: 0.92 }}
              className="group absolute flex h-16 w-16 cursor-pointer items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[#793D58]"
            >
              <ButterflySvg
                primary={bf.primaryColor}
                accent={bf.accentColor}
                className="h-12 w-12 drop-shadow-sm sm:h-14 sm:w-14"
              />
              {isFound && (
                <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#793D58] text-[#FFFAF7] shadow-xs">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Accessible direct-tap butterfly bar (mobile & keyboard friendly) */}
      <div className="flex flex-wrap justify-center gap-2">
        {butterflies.map((bf) => {
          const isFound = foundIds.includes(bf.id);
          return (
            <button
              key={bf.id}
              type="button"
              onClick={() => handleCatch(bf)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                isFound
                  ? 'border-[#C97D98] bg-[#FBE4EC] text-[#793D58]'
                  : 'border-[#D6B887]/50 bg-[#FFFAF7] text-[#49343D] hover:bg-[#FFF1E3]'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#793D58]/40"
                style={{ backgroundColor: bf.primaryColor }}
              />
              {bf.name}
              {isFound && <Check className="h-3 w-3" />}
            </button>
          );
        })}
      </div>

      {/* Revealed message card */}
      <AnimatePresence mode="wait">
        {activeButterfly && (
          <motion.div
            key={activeButterfly.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="stationery-surface rounded-2xl p-5 text-center"
          >
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#793D58] uppercase">
              {activeButterfly.name} · {activeButterfly.hint}
            </p>
            <p className="font-editorial mt-2 text-2xl text-[#49343D]">
              “{activeButterfly.message}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reward upon collecting all 5 butterflies */}
      <AnimatePresence>
        {allFound && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="flex flex-col items-center rounded-[26px] border border-[#D6B887]/70 bg-gradient-to-b from-[#FFF1E3] via-[#FBE4EC]/75 to-[#E8DDF8]/60 p-6 text-center shadow-md"
          >
            <BloomingKeepsakeFlower className="h-36 w-36" />
            <p className="font-editorial mt-2 text-2xl font-medium text-[#793D58] sm:text-3xl">
              Congratulations! You&apos;ve officially collected a little happiness.
            </p>
            <p className="text-handwritten mt-1 text-2xl text-[#C97D98]">
              A forever-blooming flower, just for you ♡
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

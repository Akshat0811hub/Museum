import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw, Sparkles } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { soundEngine } from '../../utils/soundEngine';

export function LittleFortune() {
  const fortunes = personalization.fortunes;
  const [cracked, setCracked] = useState(false);
  const [usedIndices, setUsedIndices] = useState<number[]>([]);
  const [fortuneText, setFortuneText] = useState<string>('');
  const [cookieNum, setCookieNum] = useState(1);

  const crackCookie = () => {
    if (cracked) return;
    soundEngine.playSfx('crack');

    let available = fortunes
      .map((_, i) => i)
      .filter((idx) => !usedIndices.includes(idx));
    if (available.length === 0) {
      available = fortunes.map((_, i) => i);
      setUsedIndices([]);
    }
    const chosenIdx = available[Math.floor(Math.random() * available.length)] ?? 0;
    setUsedIndices((prev) => [...prev, chosenIdx]);
    setFortuneText(fortunes[chosenIdx] ?? fortunes[0]);
    setCracked(true);
  };

  const resetCookie = () => {
    soundEngine.playSfx('chime');
    setCracked(false);
    setCookieNum((n) => n + 1);
  };

  return (
    <div className="flex flex-col items-center rounded-[26px] bg-gradient-to-b from-[#FFF1E3]/80 via-[#FFFAF7] to-[#FBE4EC]/45 px-4 py-8 text-center sm:px-8">
      <p className="text-xs font-medium tracking-[0.2em] text-[#793D58] uppercase">
        Porcelain Tea Table · Cookie #{cookieNum}
      </p>
      <p className="mt-1.5 text-sm text-[#49343D]/75">
        {cracked ? 'Here is your tiny golden fortune:' : 'Tap the golden fortune cookie on the plate to crack it open.'}
      </p>

      {/* Porcelain Plate + Animated Fortune Cookie */}
      <div className="relative mt-6 flex h-56 w-full max-w-sm items-center justify-center">
        {/* Elegant Porcelain Plate */}
        <svg
          viewBox="0 0 320 140"
          className="pointer-events-none absolute bottom-3 h-32 w-72 sm:w-80"
          aria-hidden="true"
        >
          <ellipse cx="160" cy="86" rx="142" ry="40" fill="#49343D" fillOpacity="0.08" />
          <ellipse cx="160" cy="76" rx="140" ry="38" fill="#FFFAF7" stroke="#D6B887" strokeWidth="2.5" />
          <ellipse cx="160" cy="76" rx="112" ry="27" fill="none" stroke="#D6B887" strokeOpacity="0.55" strokeDasharray="4 4" />
          {/* Tiny blush petals on plate */}
          <ellipse cx="64" cy="76" rx="10" ry="5" transform="rotate(-18 64 76)" fill="#F3B6CB" fillOpacity="0.7" />
          <ellipse cx="256" cy="72" rx="9" ry="4.5" transform="rotate(24 256 72)" fill="#E8DDF8" fillOpacity="0.85" />
        </svg>

        {/* Interactive Cookie */}
        <button
          type="button"
          onClick={crackCookie}
          disabled={cracked}
          aria-label="Crack open fortune cookie"
          className={`relative z-10 flex h-44 w-64 items-center justify-center focus-visible:outline-none ${
            cracked ? 'cursor-default' : 'cursor-pointer'
          }`}
        >
          {/* Left Cookie Half */}
          <motion.svg
            viewBox="0 0 140 120"
            className="h-28 w-28 drop-shadow-md"
            animate={
              cracked
                ? { x: -46, y: 12, rotate: -24 }
                : { x: 18, y: 0, rotate: 0 }
            }
            whileHover={!cracked ? { scale: 1.04 } : undefined}
            transition={{ type: 'spring', stiffness: 170, damping: 16 }}
            aria-hidden="true"
          >
            <path
              d="M118 58 C110 18 58 8 30 34 C10 54 14 96 44 104 C72 112 96 92 118 58Z"
              fill="#EAC78E"
              stroke="#B88E50"
              strokeWidth="2.5"
            />
            <path
              d="M42 46 C58 32 82 34 94 50"
              stroke="#FFF1E3"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.75"
            />
          </motion.svg>

          {/* Right Cookie Half */}
          <motion.svg
            viewBox="0 0 140 120"
            className="-ml-10 h-28 w-28 drop-shadow-md"
            animate={
              cracked
                ? { x: 46, y: 12, rotate: 24 }
                : { x: -18, y: 0, rotate: 0 }
            }
            whileHover={!cracked ? { scale: 1.04 } : undefined}
            transition={{ type: 'spring', stiffness: 170, damping: 16 }}
            aria-hidden="true"
          >
            <path
              d="M22 58 C30 18 82 8 110 34 C130 54 126 96 96 104 C68 112 44 92 22 58Z"
              fill="#E2BA7B"
              stroke="#B88E50"
              strokeWidth="2.5"
            />
            <path
              d="M98 46 C82 32 58 34 46 50"
              stroke="#FFF1E3"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.6"
            />
          </motion.svg>

          {/* Golden Crumb Sparkles */}
          <AnimatePresence>
            {cracked && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <motion.span
                    key={i}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                    animate={{
                      x: (i - 2.5) * 32,
                      y: -45 - (i % 3) * 18,
                      opacity: 0,
                      scale: 1.2,
                    }}
                    transition={{ duration: 0.75 }}
                    className="absolute text-base text-[#D6B887]"
                  >
                    ✦
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Sliding Rice-Paper Fortune Slip */}
      <AnimatePresence mode="wait">
        {cracked ? (
          <motion.div
            key={fortuneText}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-xl border border-[#D6B887]/75 bg-[#FFFAF7] px-6 py-5 shadow-[0_12px_28px_-14px_rgba(121,61,88,0.28)]">
              <span
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-b from-[#F3B6CB] to-[#D6B887]"
              />
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 bottom-0 w-2 bg-gradient-to-b from-[#D6B887] to-[#E8DDF8]"
              />
              <p className="font-editorial text-2xl leading-snug text-[#49343D]">
                “{fortuneText}”
              </p>
              <p className="mt-2 text-[10px] font-medium tracking-[0.22em] text-[#C97D98] uppercase">
                ✦ Lucky Note · Just For Today ✦
              </p>
            </div>

            <button
              type="button"
              onClick={resetCookie}
              className="ribbon-btn mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#793D58] px-7 py-2.5 text-sm font-medium text-[#FFFAF7] shadow-md"
            >
              <RefreshCw className="h-4 w-4" />
              Open Another Cookie
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2"
          >
            <button
              type="button"
              onClick={crackCookie}
              className="ribbon-btn inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#793D58] px-7 py-2.5 text-sm font-medium text-[#FFFAF7] shadow-md"
            >
              <Sparkles className="h-4 w-4 text-[#D6B887]" />
              Crack the Fortune Cookie
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

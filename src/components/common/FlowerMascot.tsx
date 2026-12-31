import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { personalization } from '../../config/personalization';
import { soundEngine } from '../../utils/soundEngine';

const MASCOT_WHISPERS = [
  `Psst, ${personalization.herName} — you look lovely today ♡`,
  'Tap me one more time for a tiny secret...',
  `Secret unlocked! ${personalization.herName} officially holds the prettiest energy in the room ✨`,
  'I am your pocket-sized flower cheerleader 🌸',
  'Take your time exploring every little surprise!',
];

interface FlowerMascotProps {
  discoveredCount: number;
}

export function FlowerMascot({ discoveredCount }: FlowerMascotProps) {
  const [taps, setTaps] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  if (!personalization.featureVisibility.flowerMascot) return null;

  const handleTap = () => {
    const next = taps + 1;
    setTaps(next);
    setShowBubble(true);
    soundEngine.playSfx(next === 3 ? 'unwrap' : 'sparkle');
  };

  const bubbleText =
    taps === 0
      ? discoveredCount === 0
        ? 'Tap any gift box to begin ♡'
        : `${discoveredCount} surprises discovered!`
      : MASCOT_WHISPERS[(taps - 1) % MASCOT_WHISPERS.length];

  return (
    <div
      className="fixed bottom-3 left-3 z-30 flex items-end gap-2 sm:bottom-5 sm:left-5"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <motion.button
        type="button"
        onClick={handleTap}
        whileHover={{ scale: 1.08, rotate: 4 }}
        whileTap={{ scale: 0.92 }}
        aria-label="Little flower companion — tap for a sweet note"
        className="glass-petal group relative flex h-12 w-12 items-center justify-center rounded-full shadow-md"
      >
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <g transform="translate(24 24)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-11"
                rx="5.2"
                ry="8"
                transform={`rotate(${deg})`}
                fill={deg % 120 === 0 ? '#FBE4EC' : '#F3B6CB'}
                stroke="#C97D98"
                strokeWidth="0.9"
              />
            ))}
            <circle r="7.5" fill="#FFF1E3" stroke="#D6B887" strokeWidth="1.2" />
            <circle cx="-2.4" cy="-0.8" r="1.1" fill="#49343D" />
            <circle cx="2.4" cy="-0.8" r="1.1" fill="#49343D" />
            <path
              d="M-2.2 2.2 Q0 4.2 2.2 2.2"
              stroke="#793D58"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
        {taps >= 3 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#D6B887] text-[9px] text-[#49343D]"
          >
            ✦
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, x: -8, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -8, scale: 0.94 }}
            className="glass-petal max-w-[215px] rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs leading-snug text-[#49343D]"
          >
            <p>{bubbleText}</p>
            <button
              type="button"
              onClick={() => setShowBubble(false)}
              className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#793D58] underline-offset-2 hover:underline"
            >
              Hide
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

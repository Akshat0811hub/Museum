import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarHeart, Compass, Flower2, Sparkles } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { soundEngine } from '../../utils/soundEngine';

interface ComeBackWheneverProps {
  onExploreAgain: () => void;
  onPickFlower: () => void;
  onReplayEntrance?: () => void;
}

function getDailyComplimentIndex(total: number): { index: number; dateLabel: string } {
  const now = new Date();
  const key = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const dateLabel = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  return { index: hash % total, dateLabel };
}

export function ComeBackWhenever({
  onExploreAgain,
  onPickFlower,
  onReplayEntrance,
}: ComeBackWheneverProps) {
  const [showDaily, setShowDaily] = useState(false);

  const daily = useMemo(() => {
    const messages = personalization.dailyMessages;
    const { index, dateLabel } = getDailyComplimentIndex(messages.length);
    return {
      text: messages[index] ?? messages[0],
      dateLabel,
    };
  }, []);

  return (
    <section
      id="come-back"
      aria-labelledby="comeback-heading"
      className="relative px-4 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-32"
    >
      <div className="stationery-surface relative mx-auto max-w-4xl overflow-hidden rounded-[32px] px-6 py-12 text-center sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#FBE4EC]/75 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#E8DDF8]/75 blur-3xl"
        />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D6B887]/55 bg-[#FFFAF7] px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-[#793D58] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D6B887]" />
            Always Open
          </span>

          <h2 id="comeback-heading" className="heading-section mt-4 font-medium text-[#49343D]">
            This little corner of the internet is{' '}
            <span className="italic text-[#793D58]">yours.</span>
          </h2>
          <p className="mt-3 text-base text-[#49343D]/80 sm:text-lg">
            Come back whenever you need a little smile.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('chime');
                onExploreAgain();
              }}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D6B887]/65 bg-[#FFFAF7] px-6 py-2.5 text-sm font-medium text-[#49343D] transition hover:bg-[#FBE4EC]/70"
            >
              <Compass className="h-4 w-4 text-[#793D58]" />
              Explore Again
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('unwrap');
                setShowDaily(true);
              }}
              className="ribbon-btn inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-[#793D58] via-[#9A5373] to-[#793D58] px-6 py-2.5 text-sm font-medium text-[#FFFAF7] shadow-md"
            >
              <CalendarHeart className="h-4 w-4 text-[#FBE4EC]" />
              Get Today&apos;s Compliment
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('bloom');
                onPickFlower();
              }}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D6B887]/65 bg-[#FFF1E3] px-6 py-2.5 text-sm font-medium text-[#793D58] transition hover:bg-[#FBE4EC]/80"
            >
              <Flower2 className="h-4 w-4" />
              Pick Another Flower
            </button>
          </div>

          {/* Daily Compliment Card */}
          <AnimatePresence>
            {showDaily && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                className="mx-auto mt-7 max-w-xl rounded-2xl border border-[#D6B887]/60 bg-[#FFFAF7] p-6 shadow-sm"
              >
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C97D98] uppercase">
                  Today&apos;s Note · {daily.dateLabel}
                </p>
                <p className="font-editorial mt-2 text-2xl leading-snug text-[#49343D] sm:text-[26px]">
                  “{daily.text}”
                </p>
                <p className="mt-2 text-xs text-[#793D58]/70">
                  A fresh note automatically appears each new day you visit ♡
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-10 flex flex-col items-center gap-2">
            {onReplayEntrance && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('chime');
                  onReplayEntrance();
                }}
                className="min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium text-[#793D58] underline-offset-4 hover:underline"
              >
                Unwrap the opening gift again 🎀
              </button>
            )}
            <p className="text-xs tracking-[0.18em] text-[#793D58]/60 uppercase">
              Crafted for {personalization.herName} · From {personalization.yourName}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

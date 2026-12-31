import { motion } from 'framer-motion';
import { Check, Lock, Sparkles, Unlock } from 'lucide-react';
import { GIFTS, type GiftId } from '../../data/gifts';
import { soundEngine } from '../../utils/soundEngine';

function GiftIllustration({ id }: { id: GiftId }) {
  switch (id) {
    case 'little-note':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <rect x="8" y="16" width="48" height="34" rx="5" fill="#FFFAF7" stroke="#C97D98" strokeWidth="1.8" />
          <path d="M10 18 L32 35 L54 18" stroke="#D6B887" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="34" r="6" fill="#C97D98" />
          <path d="M32 31.5 C31 30 29 30.8 29.5 32.5 C30 34 32 35.6 32 35.6 C32 35.6 34 34 34.5 32.5 C35 30.8 33 30 32 31.5Z" fill="#FFFAF7" />
        </svg>
      );
    case 'bouquet':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M22 36 L32 56 L42 36 Z" fill="#FFF1E3" stroke="#D6B887" strokeWidth="1.8" />
          <circle cx="24" cy="25" r="8" fill="#F3B6CB" stroke="#C97D98" strokeWidth="1.4" />
          <circle cx="40" cy="25" r="8" fill="#E8DDF8" stroke="#9B7ED9" strokeWidth="1.4" />
          <circle cx="32" cy="19" r="9" fill="#FBE4EC" stroke="#793D58" strokeWidth="1.5" />
          <circle cx="32" cy="19" r="3.5" fill="#D6B887" />
          <path d="M26 43 Q32 46 38 43" stroke="#C97D98" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'gallery':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <rect x="11" y="13" width="32" height="38" rx="4" transform="rotate(-7 11 13)" fill="#FFFAF7" stroke="#D6B887" strokeWidth="1.6" />
          <rect x="22" y="12" width="32" height="38" rx="4" transform="rotate(6 22 12)" fill="#FFFAF7" stroke="#C97D98" strokeWidth="1.6" />
          <rect x="26" y="16" width="23" height="22" rx="2" transform="rotate(6 26 16)" fill="#FBE4EC" />
          <circle cx="37" cy="26" r="4" fill="#D6B887" />
        </svg>
      );
    case 'compliment-machine':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <rect x="14" y="10" width="36" height="44" rx="8" fill="#FBE4EC" stroke="#793D58" strokeWidth="1.8" />
          <rect x="20" y="16" width="24" height="17" rx="4" fill="#FFFAF7" stroke="#D6B887" strokeWidth="1.5" />
          <path d="M32 28 C32 28 26 24.4 26 21.5 C26 19.7 27.5 18.5 29.1 18.5 C30.4 18.5 31.4 19.2 32 20.1 C32.6 19.2 33.6 18.5 34.9 18.5 C36.5 18.5 38 19.7 38 21.5 C38 24.4 32 28 32 28Z" fill="#C97D98" />
          <rect x="21" y="40" width="22" height="7" rx="3" fill="#FFF1E3" stroke="#C97D98" strokeWidth="1.3" />
        </svg>
      );
    case 'butterfly-wonderland':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M31 30 C20 12 6 16 11 31 C15 41 25 38 31 34Z" fill="#E8DDF8" stroke="#793D58" strokeWidth="1.5" />
          <path d="M33 30 C44 12 58 16 53 31 C49 41 39 38 33 34Z" fill="#F3B6CB" stroke="#793D58" strokeWidth="1.5" />
          <path d="M31 35 C20 39 17 52 26 52 C30 52 31 43 31 35Z" fill="#FBE4EC" stroke="#793D58" strokeWidth="1.3" />
          <path d="M33 35 C44 39 47 52 38 52 C34 52 33 43 33 35Z" fill="#FFF1E3" stroke="#793D58" strokeWidth="1.3" />
          <rect x="30.5" y="21" width="3" height="23" rx="1.5" fill="#49343D" />
        </svg>
      );
    case 'little-fortune':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="46" rx="22" ry="7" fill="#FFFAF7" stroke="#D6B887" strokeWidth="1.6" />
          <path d="M16 38 C16 21 30 16 34 25 C39 16 50 22 48 38 C46 44 37 44 32 37 C27 44 18 44 16 38Z" fill="#EAC88F" stroke="#B68B4C" strokeWidth="1.7" />
          <path d="M37 29 L52 23 L54 29 L39 34Z" fill="#FFFAF7" stroke="#C97D98" strokeWidth="1.2" />
        </svg>
      );
    case 'happy-place':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="#E8DDF8" fillOpacity="0.65" stroke="#D6B887" strokeWidth="1.5" />
          <path d="M36 18 A13 13 0 1 0 46 37 A10.5 10.5 0 1 1 36 18Z" fill="#D6B887" />
          <circle cx="44" cy="22" r="2.2" fill="#793D58" />
          <circle cx="21" cy="22" r="1.8" fill="#C97D98" />
          <circle cx="41" cy="43" r="1.6" fill="#C97D98" />
        </svg>
      );
    case 'secret-envelope':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <rect x="8" y="16" width="48" height="34" rx="6" fill="#FFFAF7" stroke="#D6B887" strokeWidth="2" />
          <path d="M10 18 L32 36 L54 18" stroke="#C97D98" strokeWidth="1.8" />
          <circle cx="32" cy="35" r="7" fill="#793D58" stroke="#D6B887" strokeWidth="1.5" />
          <text x="32" y="38.5" textAnchor="middle" fill="#FFFAF7" fontSize="9">♡</text>
          <circle cx="52" cy="13" r="2.2" fill="#D6B887" />
          <circle cx="13" cy="12" r="1.8" fill="#C97D98" />
        </svg>
      );
  }
}

interface SurpriseWonderlandProps {
  discovered: GiftId[];
  earlyUnlockSecret: boolean;
  onOpenGift: (id: GiftId) => void;
  onUnlockSecretEarly: () => void;
}

export function SurpriseWonderland({
  discovered,
  earlyUnlockSecret,
  onOpenGift,
  onUnlockSecretEarly,
}: SurpriseWonderlandProps) {
  const nonFinalCount = discovered.filter((id) => id !== 'secret-envelope').length;
  const isSecretUnlocked = nonFinalCount >= 7 || earlyUnlockSecret;
  const progressPercent = Math.round((discovered.length / 8) * 100);

  return (
    <section
      id="wonderland"
      aria-labelledby="wonderland-heading"
      className="relative px-4 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header + Progress tracker */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.22em] text-[#793D58] uppercase">
            The Surprise Wonderland
          </p>
          <h2 id="wonderland-heading" className="heading-section mt-2 font-medium text-[#49343D]">
            Eight Little Gifts, <span className="italic text-[#793D58]">Wrapped For You</span>
          </h2>
          <p className="mt-3 text-sm text-[#49343D]/75 sm:text-base">
            Explore at your own pace. Every surprise you open stays saved right here whenever you
            return.
          </p>

          {/* Progress card */}
          <div className="stationery-surface mx-auto mt-7 max-w-md rounded-2xl px-5 py-4">
            <div className="flex items-center justify-between text-xs font-medium sm:text-sm">
              <span className="flex items-center gap-1.5 text-[#793D58]">
                <Sparkles className="h-4 w-4 text-[#D6B887]" />
                {discovered.length} of 8 surprises discovered
              </span>
              <span className="text-[#49343D]/70">{progressPercent}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={discovered.length}
              aria-valuemin={0}
              aria-valuemax={8}
              aria-label={`${discovered.length} of 8 surprises discovered`}
              className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#FBE4EC]"
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#D6B887] via-[#C97D98] to-[#793D58]"
              />
            </div>
          </div>
        </div>

        {/* 8 Mystery Gift Cards */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {GIFTS.map((gift, index) => {
            const isDiscovered = discovered.includes(gift.id);
            const isLocked = Boolean(gift.isFinal && !isSecretUnlocked);

            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex flex-col"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -5, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (isLocked) {
                      soundEngine.playSfx('chime');
                      return;
                    }
                    soundEngine.playSfx('unwrap');
                    onOpenGift(gift.id);
                  }}
                  aria-disabled={isLocked}
                  className={`group relative flex h-full min-h-[186px] w-full flex-col justify-between overflow-hidden rounded-[22px] border bg-gradient-to-br p-3.5 text-left transition shadow-[0_10px_30px_-18px_rgba(121,61,88,0.22)] hover:shadow-[0_20px_38px_-16px_rgba(121,61,88,0.3)] sm:min-h-[210px] sm:rounded-[24px] sm:p-5 ${gift.tint} ${gift.borderTint} ${
                    isLocked ? 'opacity-85' : 'cursor-pointer'
                  }`}
                >
                  {/* Top row: number + status badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial text-lg font-semibold text-[#793D58]/70">
                      {gift.number}
                    </span>
                    {isDiscovered ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#793D58] px-2.5 py-1 text-[11px] font-medium text-[#FFFAF7]">
                        <Check className="h-3 w-3" />
                        Opened
                      </span>
                    ) : isLocked ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D6B887]/70 bg-[#FFFAF7]/85 px-2.5 py-1 text-[11px] font-medium text-[#793D58]">
                        <Lock className="h-3 w-3" />
                        {7 - nonFinalCount} left
                      </span>
                    ) : (
                      <span className="rounded-full border border-[#D6B887]/55 bg-[#FFFAF7]/85 px-2.5 py-1 text-[11px] font-medium text-[#793D58]">
                        {gift.isFinal ? 'Unlocked ♡' : 'Unwrap'}
                      </span>
                    )}
                  </div>

                  {/* Center illustration */}
                  <div className="my-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <GiftIllustration id={gift.id} />
                  </div>

                  {/* Title & subtitle */}
                  <div>
                    <h3 className="heading-card font-medium text-[#49343D]">{gift.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#49343D]/75">
                      {isLocked
                        ? 'Unlocks after exploring the other 7 gifts — or peek below anytime.'
                        : gift.subtitle}
                    </p>
                  </div>
                </motion.button>

                {/* Accessible bypass option for The Secret Envelope */}
                {isLocked && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('sparkle');
                      onUnlockSecretEarly();
                      onOpenGift('secret-envelope');
                    }}
                    className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#D6B887]/60 bg-[#FFFAF7] px-4 py-2 text-xs font-medium text-[#793D58] transition hover:bg-[#FBE4EC]/75"
                  >
                    <Unlock className="h-3.5 w-3.5" />
                    Reveal secret envelope early
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

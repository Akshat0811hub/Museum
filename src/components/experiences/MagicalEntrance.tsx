import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { useEnvironment } from '../../hooks/useEnvironment';
import { AmbientPetals } from '../common/AmbientPetals';
import { ButterflySvg } from '../common/FloralIllustrations';
import { soundEngine } from '../../utils/soundEngine';

interface MagicalEntranceProps {
  onComplete: () => void;
}

const BURST_PARTICLES = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2;
  const dist = 95 + (i % 4) * 34;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 45,
    rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 14),
    color: ['#F3B6CB', '#D6B887', '#E8DDF8', '#FFF1E3', '#C97D98'][i % 5],
    size: 8 + (i % 3) * 4,
  };
});

export function MagicalEntrance({ onComplete }: MagicalEntranceProps) {
  const [stage, setStage] = useState<'idle' | 'untying' | 'opening'>('idle');
  const { prefersReducedMotion, isMobile } = useEnvironment();

  const handleUnwrap = () => {
    if (stage !== 'idle') return;
    soundEngine.playSfx('unwrap');
    if (prefersReducedMotion) {
      onComplete();
      return;
    }
    setStage('untying');
    window.setTimeout(() => setStage('opening'), 520);
    window.setTimeout(() => onComplete(), 1550);
  };

  return (
    <motion.section
      aria-label="Opening surprise entrance"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="dreamy-gradient paper-grain min-h-screen-safe fixed inset-0 z-50 flex flex-col items-center justify-between overflow-x-hidden overflow-y-auto px-4 py-4 sm:px-8 sm:py-8"
    >
      <AmbientPetals density="subtle" className="absolute inset-0" />

      {/* Subtle golden ambient sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { top: '14%', left: '16%', delay: '0s' },
          { top: '24%', left: '82%', delay: '0.9s' },
          { top: '68%', left: '14%', delay: '1.6s' },
          { top: '76%', left: '84%', delay: '0.5s' },
          { top: '42%', left: '9%', delay: '1.2s' },
          { top: '38%', left: '90%', delay: '2s' },
        ].map((sp, i) => (
          <span
            key={i}
            style={{ top: sp.top, left: sp.left, animationDelay: sp.delay }}
            className="animate-sparkle absolute text-[#D6B887] text-lg"
          >
            ✦
          </span>
        ))}
      </div>

      {/* Tiny gliding butterflies */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ x: [0, 32, -12, 0], y: [0, -18, 10, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[18%] left-[10%] opacity-80 sm:left-[18%]"
          >
            <ButterflySvg primary="#F3B6CB" accent="#793D58" className="h-9 w-9 sm:h-11 sm:w-11" />
          </motion.div>
          {!isMobile && (
            <motion.div
              animate={{ x: [0, -28, 16, 0], y: [0, -14, 14, 0] }}
              transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute top-[22%] right-[16%] opacity-80"
            >
              <ButterflySvg primary="#E8DDF8" accent="#793D58" className="h-10 w-10" />
            </motion.div>
          )}
        </div>
      )}

      {/* Top bar with accessible skip intro */}
      <div className="relative z-10 flex w-full max-w-5xl items-center justify-between gap-2">
        <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[#D6B887]/45 bg-[#FFFAF7]/85 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#793D58] sm:px-3.5 sm:text-[11px] sm:tracking-[0.2em]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D6B887]" />
          <span className="truncate">{personalization.websiteTitle}</span>
        </span>

        <button
          type="button"
          onClick={onComplete}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-xs font-medium text-[#793D58]/85 transition hover:bg-[#FBE4EC]/70 hover:text-[#49343D] sm:px-4"
        >
          Skip intro
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main centrepiece: 3D-style luxury gift box + copy */}
      <div className="relative z-10 my-auto flex max-w-xl flex-col items-center py-4 text-center">
        <div className="relative mb-5 flex h-48 w-48 items-center justify-center sm:mb-9 sm:h-64 sm:w-64">
          {/* Soft ambient halo behind gift */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,241,227,0.95)_0%,rgba(243,182,203,0.4)_52%,transparent_75%)] blur-xl"
          />

          {/* Celebration burst on opening */}
          <AnimatePresence>
            {stage === 'opening' && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {BURST_PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
                    animate={{ x: p.x, y: p.y, scale: 1.15, opacity: 0, rotate: p.rotate }}
                    transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      width: `${p.size}px`,
                      height: `${Math.round(p.size * 1.3)}px`,
                      backgroundColor: p.color,
                      borderRadius: '65% 35% 70% 30%',
                    }}
                    className="absolute shadow-sm"
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Interactive 3D-style Gift Box */}
          <motion.button
            type="button"
            onClick={handleUnwrap}
            aria-label="Tap to unwrap your surprise gift box"
            whileHover={{ scale: stage === 'idle' ? 1.04 : 1 }}
            whileTap={{ scale: stage === 'idle' ? 0.97 : 1 }}
            className={`group relative cursor-pointer focus-visible:outline-none ${
              stage === 'idle' ? 'animate-float-gentle' : ''
            }`}
          >
            <div className="relative h-44 w-44 sm:h-48 sm:w-48">
              {/* Shadow beneath box */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-2 mx-auto h-6 w-36 rounded-full bg-[#793D58]/20 blur-md"
              />

              {/* Inner golden glow when lid lifts */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={
                  stage === 'opening'
                    ? { opacity: 1, scale: 1.45 }
                    : { opacity: 0, scale: 0.6 }
                }
                transition={{ duration: 0.7 }}
                className="absolute inset-x-4 top-8 h-24 rounded-full bg-[radial-gradient(circle,#FFF1E3_0%,#D6B887_45%,transparent_75%)] blur-lg"
              />

              {/* Gift Base Box */}
              <div className="absolute right-4 bottom-2 left-4 h-28 overflow-hidden rounded-b-2xl rounded-t-md border border-[#D6B887]/70 bg-gradient-to-br from-[#FBE4EC] via-[#F3B6CB] to-[#DF9EB7] shadow-[0_20px_35px_-12px_rgba(121,61,88,0.34),inset_0_2px_10px_rgba(255,255,255,0.65)]">
                {/* 3D side shading */}
                <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#793D58]/16 to-transparent" />
                <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#FFFAF7]/35 to-transparent" />
                {/* Vertical satin ribbon — centered with inset-x-0 mx-auto so Framer Motion scaleY never shifts it */}
                <motion.div
                  animate={stage !== 'idle' ? { scaleY: 0.3, opacity: 0.25 } : { scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-x-0 inset-y-0 mx-auto w-7 bg-gradient-to-r from-[#C8A46C] via-[#F5E1B9] to-[#C8A46C] shadow-inner"
                />
                {/* Subtle monogram tag tucked cleanly in bottom-right */}
                <div className="absolute right-2 bottom-2.5 rounded-full bg-[#FFFAF7]/90 px-2 py-0.5 text-[8.5px] font-semibold tracking-wider text-[#793D58] shadow-sm">
                  FOR YOU ♡
                </div>
              </div>

              {/* Gift Lid + Ribbon Bow */}
              <motion.div
                animate={
                  stage === 'opening'
                    ? { y: -74, rotate: -14, x: -16, opacity: 0 }
                    : stage === 'untying'
                      ? { y: -6, rotate: 1.5 }
                      : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-2 bottom-[108px] left-2 z-10 h-11 rounded-xl border border-[#D6B887]/80 bg-gradient-to-b from-[#FFFAF7] via-[#FBE4EC] to-[#F3B6CB] shadow-[0_8px_18px_-6px_rgba(121,61,88,0.28)]"
              >
                {/* Lid ribbon stripe — exact same centered alignment as base ribbon */}
                <div className="absolute inset-x-0 inset-y-0 mx-auto w-7 bg-gradient-to-r from-[#C8A46C] via-[#F7E6C4] to-[#C8A46C]" />

                {/* Sculpted Satin Bow — centered with inset-x-0 mx-auto so Framer Motion scale never shifts it */}
                <motion.svg
                  viewBox="0 0 120 56"
                  className="absolute inset-x-0 -top-9 mx-auto h-14 w-28 drop-shadow-sm"
                  animate={
                    stage === 'untying'
                      ? { scaleX: 1.28, scaleY: 0.72, opacity: 0.35 }
                      : stage === 'opening'
                        ? { scale: 0.4, opacity: 0, y: -20 }
                        : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.48 }}
                  aria-hidden="true"
                >
                  <path
                    d="M60 36 C44 10 12 10 16 30 C20 46 46 42 60 36Z"
                    fill="#E5C896"
                    stroke="#B68F55"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M60 36 C76 10 108 10 104 30 C100 46 74 42 60 36Z"
                    fill="#E5C896"
                    stroke="#B68F55"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M54 38 L36 54 L46 54 L58 41Z"
                    fill="#D6B887"
                  />
                  <path
                    d="M66 38 L84 54 L74 54 L62 41Z"
                    fill="#D6B887"
                  />
                  <circle cx="60" cy="35" r="8" fill="#F5E1B9" stroke="#B68F55" strokeWidth="1.4" />
                </motion.svg>
              </motion.div>
            </div>
          </motion.button>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="heading-section max-w-lg font-medium text-[#49343D]"
        >
          {personalization.entrance.headline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-3 text-base text-[#793D58]/85 sm:text-lg"
        >
          {personalization.entrance.secondary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-7 sm:mt-8"
        >
          <button
            type="button"
            onClick={handleUnwrap}
            disabled={stage !== 'idle'}
            className="ribbon-btn inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#D6B887]/70 bg-gradient-to-r from-[#793D58] via-[#9C5473] to-[#793D58] px-8 py-3.5 text-sm font-medium tracking-wide text-[#FFFAF7] shadow-[0_14px_32px_-10px_rgba(121,61,88,0.55)] hover:shadow-[0_18px_38px_-10px_rgba(121,61,88,0.68)] disabled:opacity-75 sm:text-base"
          >
            {stage === 'idle' ? personalization.entrance.buttonLabel : 'Unwrapping your gift...'}
          </button>
        </motion.div>
      </div>

      {/* Subtle footer note */}
      <p className="relative z-10 text-center text-xs tracking-wide text-[#793D58]/65">
        {personalization.tagline}
      </p>
    </motion.section>
  );
}

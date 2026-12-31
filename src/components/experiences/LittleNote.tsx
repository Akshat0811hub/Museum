import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { AmbientPetals } from '../common/AmbientPetals';
import { soundEngine } from '../../utils/soundEngine';

export function LittleNote() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    soundEngine.playSfx('unwrap');
    setOpened(true);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#FFF1E3]/70 via-[#FFFAF7] to-[#FBE4EC]/50 px-4 py-8 sm:px-8 sm:py-10">
      <AmbientPetals density="subtle" className="absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center"
            >
              <p className="text-xs font-medium tracking-[0.2em] text-[#793D58] uppercase">
                Wax-Sealed Stationery
              </p>
              <p className="mt-2 text-sm text-[#49343D]/75">
                Tap the wax seal to open your little note.
              </p>

              {/* Interactive Cream Cotton Envelope */}
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Open wax-sealed envelope"
                className="group relative mt-8 w-full max-w-[340px] cursor-pointer focus-visible:outline-none"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#D6B887]/70 bg-gradient-to-br from-[#FFFAF7] via-[#FFF1E3] to-[#F8E7D8] shadow-[0_20px_44px_-16px_rgba(121,61,88,0.28)]">
                  {/* Envelope flap lines */}
                  <svg
                    viewBox="0 0 340 230"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 6 L170 128 L334 6"
                      fill="#FBE4EC"
                      fillOpacity="0.45"
                      stroke="#D6B887"
                      strokeWidth="1.6"
                    />
                    <path d="M6 224 L132 118" stroke="#D6B887" strokeOpacity="0.5" strokeWidth="1.2" />
                    <path d="M334 224 L208 118" stroke="#D6B887" strokeOpacity="0.5" strokeWidth="1.2" />
                  </svg>

                  {/* Embossed Wax Seal */}
                  <div className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E9D1A8] bg-gradient-to-br from-[#C97D98] to-[#793D58] text-[#FFFAF7] shadow-[0_8px_18px_rgba(121,61,88,0.42)] transition-transform duration-300 group-hover:scale-110">
                    <span className="text-xl">♡</span>
                  </div>

                  <span className="text-handwritten absolute bottom-3 left-1/2 -translate-x-1/2 text-lg text-[#793D58]/80">
                    For {personalization.herName}
                  </span>
                </div>
              </motion.button>

              <button
                type="button"
                onClick={handleOpen}
                className="ribbon-btn mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#793D58] px-7 py-2.5 text-sm font-medium text-[#FFFAF7] shadow-md"
              >
                <Sparkles className="h-4 w-4 text-[#D6B887]" />
                Break the Seal & Read
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="opened-letter"
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="stationery-surface relative mx-auto rounded-[24px] p-6 text-left sm:p-10"
            >
              {/* Delicate stationery double border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#D6B887]/35"
              />

              <div className="relative z-10 space-y-5">
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 }}
                  className="text-handwritten text-3xl text-[#793D58] sm:text-4xl"
                >
                  {personalization.personalLetter.greeting}
                </motion.p>

                {personalization.personalLetter.paragraphs.map((line, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28 + idx * 0.18, duration: 0.5 }}
                    className="font-editorial text-xl leading-relaxed text-[#49343D] sm:text-2xl"
                  >
                    {line}
                  </motion.p>
                ))}

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.95, duration: 0.55 }}
                  className="text-handwritten pt-2 text-2xl text-[#C97D98] sm:text-3xl"
                >
                  {personalization.personalLetter.closing}
                </motion.p>

                <div className="flex justify-end pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('chime');
                      setOpened(false);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D6B887]/50 bg-[#FFFAF7] px-4 py-2 text-xs font-medium text-[#793D58] transition hover:bg-[#FBE4EC]/65"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Seal & Replay
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

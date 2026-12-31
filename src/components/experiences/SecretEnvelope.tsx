import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { AmbientPetals } from '../common/AmbientPetals';
import { BloomingKeepsakeFlower, ButterflySvg } from '../common/FloralIllustrations';
import { soundEngine } from '../../utils/soundEngine';

export function SecretEnvelope() {
  const [opened, setOpened] = useLocalStorage<boolean>('alsfy_secret_opened_v1', false);

  const handleOpen = () => {
    if (opened) return;
    soundEngine.playSfx('bloom');
    setOpened(true);
  };

  return (
    <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-b from-[#FBE4EC]/65 via-[#FFF1E3]/80 to-[#E8DDF8]/65 px-4 py-8 sm:px-8 sm:py-12">
      <AmbientPetals density="festive" className="absolute inset-0" />

      {/* Decorative flanking butterflies */}
      <div aria-hidden="true" className="pointer-events-none absolute top-6 left-5 opacity-80">
        <ButterflySvg primary="#E8DDF8" accent="#793D58" className="h-10 w-10" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-8 right-5 opacity-80">
        <ButterflySvg primary="#F3B6CB" accent="#793D58" className="h-10 w-10" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#793D58] uppercase">
          The Finale
        </p>
        <h3 className="font-editorial mt-2 text-3xl font-medium text-[#49343D] sm:text-4xl">
          {personalization.finalLetter.preHeading}
        </h3>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed-finale"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -14 }}
              className="mt-8 flex flex-col items-center"
            >
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Break wax seal on the secret envelope"
                className="group relative w-full max-w-[360px] cursor-pointer focus-visible:outline-none"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] border-2 border-[#D6B887]/80 bg-gradient-to-br from-[#FFFAF7] via-[#FFF1E3] to-[#FBE4EC] shadow-[0_24px_54px_-16px_rgba(121,61,88,0.34)]">
                  <svg
                    viewBox="0 0 360 248"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 8 L180 136 L352 8"
                      fill="#F3B6CB"
                      fillOpacity="0.32"
                      stroke="#D6B887"
                      strokeWidth="2"
                    />
                    <path d="M8 240 L142 124" stroke="#D6B887" strokeOpacity="0.55" strokeWidth="1.3" />
                    <path d="M352 240 L218 124" stroke="#D6B887" strokeOpacity="0.55" strokeWidth="1.3" />
                  </svg>

                  {/* Gold & Berry Wax Seal */}
                  <div className="absolute top-1/2 left-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F5E1B9] bg-gradient-to-br from-[#793D58] via-[#9D5675] to-[#C97D98] text-[#FFFAF7] shadow-[0_10px_24px_rgba(121,61,88,0.48)] transition-transform duration-300 group-hover:scale-110">
                    <span className="text-2xl">♡</span>
                  </div>

                  <span className="text-handwritten absolute bottom-3.5 left-1/2 -translate-x-1/2 text-xl text-[#793D58]">
                    For {personalization.herName} · Open Gently
                  </span>
                </div>
              </motion.button>

              <button
                type="button"
                onClick={handleOpen}
                className="ribbon-btn mt-7 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-gradient-to-r from-[#793D58] via-[#9B5474] to-[#793D58] px-8 py-3 text-sm font-medium text-[#FFFAF7] shadow-lg"
              >
                <Sparkles className="h-4 w-4 text-[#D6B887]" />
                Open the Secret Envelope
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="revealed-finale"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="stationery-surface relative mt-7 rounded-[26px] p-6 text-left sm:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#D6B887]/40"
              />

              <div className="relative z-10 space-y-4">
                {personalization.finalLetter.paragraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + idx * 0.07, duration: 0.4 }}
                    className="font-editorial text-xl leading-relaxed text-[#49343D] sm:text-[23px]"
                  >
                    {paragraph}
                  </motion.p>
                ))}

                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.58, duration: 0.45 }}
                  className="text-handwritten pt-2 text-3xl text-[#C97D98] sm:text-4xl"
                >
                  {personalization.finalLetter.closingLine}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.72, duration: 0.45 }}
                  className="mt-6 border-t border-[#D6B887]/35 pt-6 text-center"
                >
                  <p className="text-xs font-medium tracking-[0.2em] text-[#793D58]/80 uppercase">
                    {personalization.finalLetter.madeForPrefix} {personalization.herName}
                  </p>
                  <p className="text-handwritten mt-1.5 text-3xl text-[#793D58]">
                    {personalization.finalLetter.signaturePrefix} {personalization.yourName}
                  </p>

                  {/* Final flower-blooming animation */}
                  <div className="mt-4 flex justify-center">
                    <BloomingKeepsakeFlower className="h-36 w-36" />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('chime');
                      setOpened(false);
                    }}
                    className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D6B887]/50 bg-[#FFFAF7] px-4 py-2 text-xs font-medium text-[#793D58] transition hover:bg-[#FBE4EC]/65"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Seal &amp; Replay
                  </button>
                </motion.div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

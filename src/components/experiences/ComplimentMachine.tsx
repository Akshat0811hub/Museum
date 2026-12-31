import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Check, Copy, Heart, Sparkles } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { soundEngine } from '../../utils/soundEngine';

function createShuffledDeck(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function ComplimentMachine() {
  const compliments = personalization.compliments;
  const [deck, setDeck] = useLocalStorage<number[]>(
    'alsfy_compliment_deck_v1',
    createShuffledDeck(compliments.length),
  );
  const [favorites, setFavorites] = useLocalStorage<string[]>('alsfy_favorite_compliments_v1', []);
  const [currentText, setCurrentText] = useState<string | null>(null);
  const [dispensing, setDispensing] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  const exploredCount = compliments.length - deck.length;

  const dispense = () => {
    if (dispensing) return;
    setDispensing(true);
    soundEngine.playSfx('unwrap');

    window.setTimeout(() => {
      let workingDeck = deck.length > 0 ? [...deck] : createShuffledDeck(compliments.length);
      const nextIdx = workingDeck.shift() ?? 0;
      if (workingDeck.length === 0) {
        workingDeck = createShuffledDeck(compliments.length);
      }
      setDeck(workingDeck);
      setCurrentText(compliments[nextIdx] ?? compliments[0]);
      setBurstKey((k) => k + 1);
      setDispensing(false);
    }, 360);
  };

  const toggleFavorite = (text: string) => {
    soundEngine.playSfx('sparkle');
    setFavorites((prev) =>
      prev.includes(text) ? prev.filter((item) => item !== text) : [text, ...prev],
    );
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      soundEngine.playSfx('chime');
      window.setTimeout(() => setCopiedText(null), 1600);
    } catch {
      // Clipboard not available
    }
  };

  const isCurrentFav = currentText ? favorites.includes(currentText) : false;

  return (
    <div className="space-y-6">
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        {/* Vintage Pastel Dispenser Machine */}
        <motion.div
          animate={
            dispensing
              ? { x: [0, -5, 5, -3, 3, 0], rotate: [0, -1, 1, 0] }
              : { x: 0, rotate: 0 }
          }
          transition={{ duration: 0.36 }}
          className="relative w-full max-w-md rounded-[32px] border-2 border-[#D6B887]/70 bg-gradient-to-b from-[#FBE4EC] via-[#F7D7E3] to-[#E8DDF8]/85 p-5 shadow-[0_22px_50px_-18px_rgba(121,61,88,0.34)] sm:p-7"
        >
          {/* Decorative lights */}
          <div aria-hidden="true" className="mb-4 flex items-center justify-center gap-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                style={{ animationDelay: `${i * 0.25}s` }}
                className={`h-2.5 w-2.5 rounded-full border border-[#D6B887] ${
                  dispensing ? 'animate-ping bg-[#FFF1E3]' : 'bg-[#FFF1E3]'
                }`}
              />
            ))}
          </div>

          <div className="text-center">
            <p className="font-editorial text-2xl font-semibold tracking-wide text-[#793D58]">
              Atelier Compliment Dispenser
            </p>
            <p className="mt-0.5 text-[11px] tracking-[0.18em] text-[#49343D]/65 uppercase">
              {exploredCount === 0 ? compliments.length : exploredCount} of {compliments.length}{' '}
              in this cycle · Zero repeats
            </p>
          </div>

          {/* Glass Window */}
          <div className="relative mt-5 min-h-[168px] overflow-hidden rounded-2xl border border-[#D6B887]/65 bg-gradient-to-b from-[#FFFAF7] to-[#FFF1E3]/80 p-5 shadow-inner">
            {/* Subtle sparkle burst on dispense */}
            <AnimatePresence>
              {burstKey > 0 && (
                <div
                  key={burstKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                    const angle = (i / 8) * Math.PI * 2;
                    return (
                      <motion.span
                        key={i}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                        animate={{
                          x: Math.cos(angle) * 85,
                          y: Math.sin(angle) * 58,
                          opacity: 0,
                          scale: 1.2,
                        }}
                        transition={{ duration: 0.7 }}
                        className="absolute text-sm text-[#D6B887]"
                      >
                        ✦
                      </motion.span>
                    );
                  })}
                </div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {currentText ? (
                <motion.div
                  key={currentText}
                  initial={{ opacity: 0, y: -28, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 18, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 230, damping: 20 }}
                  className="flex min-h-[128px] flex-col items-center justify-center text-center"
                >
                  <p className="font-editorial text-2xl leading-snug text-[#49343D] sm:text-[26px]">
                    “{currentText}”
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleFavorite(currentText)}
                      aria-pressed={isCurrentFav}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        isCurrentFav
                          ? 'bg-[#C97D98] text-[#FFFAF7]'
                          : 'border border-[#D6B887]/55 bg-[#FFFAF7] text-[#793D58] hover:bg-[#FBE4EC]/70'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${isCurrentFav ? 'fill-current' : ''}`} />
                      {isCurrentFav ? 'Saved' : 'Save Favourite'}
                    </button>

                    <button
                      type="button"
                      onClick={() => void copyText(currentText)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D6B887]/55 bg-[#FFFAF7] px-3.5 py-1.5 text-xs font-medium text-[#49343D] hover:bg-[#FFF1E3]"
                    >
                      {copiedText === currentText ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#793D58]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex min-h-[128px] flex-col items-center justify-center text-center text-[#793D58]/75"
                >
                  <Sparkles className="mb-2 h-6 w-6 text-[#D6B887]" />
                  <p className="text-sm">Press the button below to dispense a freshly written card.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dispense Chute Slot */}
          <div className="mt-5 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={dispense}
              disabled={dispensing}
              className="ribbon-btn inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#D6B887]/80 bg-gradient-to-r from-[#793D58] via-[#9B5474] to-[#793D58] px-6 py-3 text-sm font-medium text-[#FFFAF7] shadow-[0_12px_26px_-8px_rgba(121,61,88,0.55)] sm:text-base"
            >
              {dispensing ? 'Dispensing...' : 'Give Me a Compliment ♡'}
            </button>

            <button
              type="button"
              onClick={() => setShowFavorites((s) => !s)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#793D58] hover:bg-[#FFFAF7]/60"
            >
              <Bookmark className="h-3.5 w-3.5" />
              Saved Favourites ({favorites.length})
            </button>
          </div>
        </motion.div>

        {/* Saved Favourites Drawer */}
        <AnimatePresence>
          {showFavorites && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="stationery-surface mt-5 w-full max-w-md rounded-2xl p-5"
            >
              <h4 className="text-xs font-semibold tracking-[0.18em] text-[#793D58] uppercase">
                Your Saved Compliments
              </h4>
              {favorites.length === 0 ? (
                <p className="mt-2 text-sm text-[#49343D]/70">
                  Tap “Save Favourite” on any compliment card to keep it right here.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {favorites.map((fav) => (
                    <li
                      key={fav}
                      className="flex items-start justify-between gap-2 rounded-xl border border-[#D6B887]/35 bg-[#FFFAF7] px-3.5 py-2.5 text-sm text-[#49343D]"
                    >
                      <span>“{fav}”</span>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(fav)}
                        aria-label={`Remove favourite: ${fav}`}
                        className="shrink-0 text-xs text-[#C97D98] hover:text-[#793D58]"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import { lazy, Suspense, useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { personalization } from './config/personalization';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AmbientPetals } from './components/common/AmbientPetals';
import { AudioControl } from './components/common/AudioControl';
import { CustomCursor } from './components/common/CustomCursor';
import { FlowerMascot } from './components/common/FlowerMascot';
import { Modal } from './components/common/Modal';
import { MagicalEntrance } from './components/experiences/MagicalEntrance';
import { HelloHero } from './components/experiences/HelloHero';
import { GIFTS, type GiftId } from './data/gifts';
import { SurpriseWonderland } from './components/experiences/SurpriseWonderland';
import { ComeBackWhenever } from './components/experiences/ComeBackWhenever';
import { soundEngine } from './utils/soundEngine';

// Code-split experiences & mini-games for fast LCP and minimal initial bundle
const LittleNote = lazy(() =>
  import('./components/experiences/LittleNote').then((m) => ({ default: m.LittleNote })),
);
const BouquetBuilder = lazy(() =>
  import('./components/experiences/BouquetBuilder').then((m) => ({ default: m.BouquetBuilder })),
);
const PrettyGallery = lazy(() =>
  import('./components/experiences/PrettyGallery').then((m) => ({ default: m.PrettyGallery })),
);
const ComplimentMachine = lazy(() =>
  import('./components/experiences/ComplimentMachine').then((m) => ({
    default: m.ComplimentMachine,
  })),
);
const ButterflyWonderland = lazy(() =>
  import('./components/experiences/ButterflyWonderland').then((m) => ({
    default: m.ButterflyWonderland,
  })),
);
const LittleFortune = lazy(() =>
  import('./components/experiences/LittleFortune').then((m) => ({ default: m.LittleFortune })),
);
const HappyPlace = lazy(() =>
  import('./components/experiences/HappyPlace').then((m) => ({ default: m.HappyPlace })),
);
const SecretEnvelope = lazy(() =>
  import('./components/experiences/SecretEnvelope').then((m) => ({ default: m.SecretEnvelope })),
);
const LittleGames = lazy(() =>
  import('./components/experiences/LittleGames').then((m) => ({ default: m.LittleGames })),
);

function SectionLoader() {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 text-[#793D58]">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#F3B6CB] border-t-[#793D58]" />
      <p className="text-xs tracking-[0.18em] uppercase">Preparing your surprise...</p>
    </div>
  );
}

export function App() {
  const [entered, setEntered] = useState(!personalization.featureVisibility.magicalEntrance);
  const [discovered, setDiscovered] = useLocalStorage<GiftId[]>('alsfy_discovered_gifts_v1', []);
  const [earlyUnlockSecret, setEarlyUnlockSecret] = useLocalStorage<boolean>(
    'alsfy_early_secret_v1',
    false,
  );
  const [activeGift, setActiveGift] = useState<GiftId | null>(null);
  const [petalShower, setPetalShower] = useState(false);

  const handleOpenGift = useCallback(
    (id: GiftId) => {
      setActiveGift(id);
      setDiscovered((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [setDiscovered],
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const triggerEasterEgg = () => {
    soundEngine.playSfx('bloom');
    setPetalShower(true);
    window.setTimeout(() => setPetalShower(false), 5000);
  };

  const activeGiftMeta = activeGift ? GIFTS.find((g) => g.id === activeGift) : null;

  return (
    <div className="paper-grain relative min-h-screen-safe bg-[#FFFAF7] text-[#49343D]">
      <CustomCursor />

      {/* Experience 01 — The Magical Entrance */}
      <AnimatePresence>
        {!entered && <MagicalEntrance onComplete={() => setEntered(true)} />}
      </AnimatePresence>

      {/* Hidden Easter Egg Rose-Petal Shower */}
      <AnimatePresence>
        {petalShower && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-40"
          >
            <AmbientPetals density="festive" className="absolute inset-0" />
            <div className="fixed top-20 left-1/2 -translate-x-1/2 rounded-full border border-[#D6B887]/70 bg-[#FFFAF7]/95 px-5 py-2 text-xs font-medium text-[#793D58] shadow-lg">
              ✦ Hidden Rose Petal Shower Unlocked ✦
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Experience Shell — mounted cleanly after unwrapping */}
      {entered && (
      <div className="opacity-100 transition-opacity duration-500">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#wonderland"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#793D58] focus:px-4 focus:py-2 focus:text-xs focus:text-[#FFFAF7]"
        >
          Skip to surprises
        </a>

        {/* Minimal Luxury Floating Navigation Bar */}
        <header className="fixed top-0 right-0 left-0 z-30 px-3 pt-3 sm:px-6 sm:pt-4">
          <nav
            aria-label="Primary navigation"
            className="glass-petal mx-auto flex max-w-5xl items-center justify-between gap-2 overflow-hidden rounded-full px-3.5 py-1.5 sm:px-6 sm:py-2"
          >
            <button
              type="button"
              onClick={() => scrollToSection('welcome')}
              className="flex min-h-[40px] min-w-0 flex-1 items-center gap-1.5 text-left font-editorial text-base font-semibold text-[#49343D] sm:flex-initial sm:text-xl"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#D6B887]" />
              <span className="truncate">{personalization.websiteTitle}</span>
            </button>

            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => scrollToSection('wonderland')}
                className="hidden min-h-[40px] items-center rounded-full px-3 py-1.5 text-xs font-medium text-[#49343D]/85 transition hover:bg-[#FBE4EC]/70 hover:text-[#793D58] sm:inline-flex"
              >
                Surprises
              </button>
              {personalization.featureVisibility.littleGames && (
                <button
                  type="button"
                  onClick={() => scrollToSection('little-games')}
                  className="hidden min-h-[40px] rounded-full px-3 py-1.5 text-xs font-medium text-[#49343D]/85 transition hover:bg-[#FBE4EC]/70 hover:text-[#793D58] md:inline-flex md:items-center"
                >
                  Mini-Games
                </button>
              )}
              <button
                type="button"
                onClick={() => scrollToSection('wonderland')}
                aria-label={`${discovered.length} of 8 surprises discovered`}
                className="inline-flex min-h-[36px] shrink-0 items-center rounded-full border border-[#D6B887]/55 bg-[#FFF1E3] px-3 py-1 text-[11px] font-semibold text-[#793D58] transition hover:bg-[#FBE4EC]/80"
              >
                {discovered.length}/8
              </button>
            </div>
          </nav>
        </header>

        <main>
          {/* Experience 02 — Hello, Pretty Girl */}
          <HelloHero
            onExplore={() => scrollToSection('wonderland')}
            onHeartEasterEgg={triggerEasterEgg}
          />

          {/* Experience 03 — The Surprise Wonderland */}
          <SurpriseWonderland
            discovered={discovered}
            earlyUnlockSecret={earlyUnlockSecret}
            onOpenGift={handleOpenGift}
            onUnlockSecretEarly={() => setEarlyUnlockSecret(true)}
          />

          {/* Experience 11 — Little Games, Big Smiles */}
          {personalization.featureVisibility.littleGames && (
            <Suspense fallback={<SectionLoader />}>
              <LittleGames />
            </Suspense>
          )}

          {/* Experience 13 — Come Back Whenever */}
          {personalization.featureVisibility.comeBackWhenever && (
            <ComeBackWhenever
              onExploreAgain={() => scrollToSection('wonderland')}
              onPickFlower={() => handleOpenGift('bouquet')}
              onReplayEntrance={
                personalization.featureVisibility.magicalEntrance
                  ? () => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      setEntered(false);
                    }
                  : undefined
              }
            />
          )}
        </main>

        {/* Interactive Modal Experience Stage for Gifts 01 - 08 */}
        <Modal
          open={activeGift !== null}
          onClose={() => setActiveGift(null)}
          title={activeGiftMeta?.title ?? 'Your Surprise'}
          subtitle={activeGiftMeta?.subtitle}
          maxWidthClass={
            activeGift === 'bouquet' || activeGift === 'gallery' ? 'max-w-5xl' : 'max-w-3xl'
          }
        >
          <Suspense fallback={<SectionLoader />}>
            {activeGift === 'little-note' && <LittleNote />}
            {activeGift === 'bouquet' && <BouquetBuilder />}
            {activeGift === 'gallery' && <PrettyGallery />}
            {activeGift === 'compliment-machine' && <ComplimentMachine />}
            {activeGift === 'butterfly-wonderland' && <ButterflyWonderland />}
            {activeGift === 'little-fortune' && <LittleFortune />}
            {activeGift === 'happy-place' && (
              <HappyPlace
                onOpenArcade={() => {
                  setActiveGift(null);
                  window.setTimeout(() => scrollToSection('little-games'), 220);
                }}
              />
            )}
            {activeGift === 'secret-envelope' && <SecretEnvelope />}
          </Suspense>
        </Modal>

        {/* Floating Mascot & Sound Controls */}
        <FlowerMascot discoveredCount={discovered.length} />
        <AudioControl />
      </div>
      )}
    </div>
  );
}

export default App;

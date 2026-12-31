import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, RefreshCw, Sparkles, Star } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { soundEngine } from '../../utils/soundEngine';

type MiniGameTab = 'balloons' | 'scratch' | 'stars' | 'wish' | 'memory';

const TABS: Array<{ id: MiniGameTab; label: string }> = [
  { id: 'balloons', label: 'Pop Balloons' },
  { id: 'scratch', label: 'Scratch Card' },
  { id: 'stars', label: 'Collect Stars' },
  { id: 'wish', label: 'Make a Wish' },
  { id: 'memory', label: 'Memory Match' },
];

// ---------------------------------------------------------------------------
// 1. POP THE BALLOONS
// ---------------------------------------------------------------------------
const BALLOON_COLORS = ['#F3B6CB', '#E8DDF8', '#FFF1E3', '#D6B887', '#FBE4EC', '#C97D98'];

function PopBalloonsGame() {
  const messages = personalization.balloonMessages;
  const [popped, setPopped] = useState<number[]>([]);
  const [lastMessage, setLastMessage] = useState<string>(
    'Tap any floating pastel balloon to pop a sweet little note.',
  );

  const balloons = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    color: BALLOON_COLORS[i % BALLOON_COLORS.length],
    msg: messages[i % messages.length],
  }));

  const pop = (id: number, msg: string) => {
    if (popped.includes(id)) return;
    soundEngine.playSfx('pop');
    setPopped((p) => [...p, id]);
    setLastMessage(msg);
  };

  return (
    <div className="space-y-5 text-center">
      <div className="grid grid-cols-3 justify-items-center gap-3 py-4 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-6">
        {balloons.map((b, idx) => {
          const isPopped = popped.includes(b.id);
          return (
            <div key={b.id} className="flex h-32 w-20 items-center justify-center">
              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.button
                    key="balloon"
                    type="button"
                    onClick={() => pop(b.id, b.msg)}
                    animate={{ y: [0, -8 - (idx % 3) * 3, 0] }}
                    transition={{
                      duration: 3.2 + idx * 0.35,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.85 }}
                    exit={{ scale: 1.45, opacity: 0 }}
                    aria-label={`Pop pastel balloon ${idx + 1}`}
                    className="flex flex-col items-center cursor-pointer focus-visible:outline-none"
                  >
                    <span
                      style={{ backgroundColor: b.color }}
                      className="relative flex h-20 w-16 items-center justify-center rounded-[50%_50%_46%_46%] border border-[#793D58]/25 shadow-md"
                    >
                      <span className="absolute top-3 left-3 h-4 w-2 rounded-full bg-white/55" />
                      <span className="text-xs text-[#793D58]">♡</span>
                    </span>
                    <span className="h-8 w-[1.5px] bg-[#C97D98]/55" />
                  </motion.button>
                ) : (
                  <motion.span
                    key="popped"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-xl text-[#D6B887]"
                  >
                    ✦
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="stationery-surface mx-auto max-w-md rounded-2xl px-5 py-4">
        <p className="font-editorial text-xl text-[#49343D] sm:text-2xl">{lastMessage}</p>
      </div>

      {popped.length === balloons.length && (
        <button
          type="button"
          onClick={() => {
            soundEngine.playSfx('chime');
            setPopped([]);
            setLastMessage('Fresh pastel balloons inflated! Tap to pop another.');
          }}
          className="ribbon-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#793D58] px-6 py-2.5 text-sm font-medium text-[#FFFAF7]"
        >
          <RefreshCw className="h-4 w-4" />
          Inflate Fresh Balloons
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. SCRATCH THE SURPRISE (HTML5 Canvas + Accessible Tap Alternative)
// ---------------------------------------------------------------------------
function ScratchSurpriseGame() {
  const surprises = personalization.scratchSurprises;
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef(0);

  const initScratchLayer = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    strokesRef.current = 0;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#E7CFA1');
    grad.addColorStop(0.5, '#D6B887');
    grad.addColorStop(1, '#E9C6D3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'rgba(255, 250, 247, 0.85)';
    ctx.font = '600 18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦ Scratch gently with finger or mouse ✦', canvas.width / 2, canvas.height / 2 + 6);
  };

  useEffect(() => {
    if (!revealed) {
      initScratchLayer();
    }
  }, [cardIndex, revealed]);

  const scratchAt = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
    if (strokesRef.current > 24) {
      soundEngine.playSfx('unwrap');
      setRevealed(true);
    }
  };

  const nextCard = () => {
    soundEngine.playSfx('chime');
    setRevealed(false);
    setCardIndex((i) => (i + 1) % surprises.length);
  };

  return (
    <div className="flex flex-col items-center space-y-4 text-center">
      <div className="relative h-44 w-full max-w-md overflow-hidden rounded-[24px] border-2 border-[#D6B887]/70 bg-gradient-to-br from-[#FFFAF7] via-[#FFF1E3] to-[#FBE4EC] shadow-md">
        <div className="flex h-full items-center justify-center px-6">
          <p className="font-editorial text-xl leading-snug text-[#49343D] sm:text-2xl">
            {surprises[cardIndex]}
          </p>
        </div>

        {!revealed && (
          <canvas
            ref={canvasRef}
            width={440}
            height={176}
            onPointerDown={(e) => {
              drawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e);
            }}
            onPointerMove={(e) => {
              if (drawingRef.current) scratchAt(e);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none"
          />
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-2.5">
        {!revealed && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playSfx('unwrap');
              setRevealed(true);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D6B887]/65 bg-[#FFFAF7] px-5 py-2 text-xs font-medium text-[#793D58] hover:bg-[#FBE4EC]/70"
          >
            <Eye className="h-3.5 w-3.5" />
            Tap to Reveal Instead
          </button>
        )}

        <button
          type="button"
          onClick={nextCard}
          className="ribbon-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#793D58] px-5 py-2 text-xs font-medium text-[#FFFAF7]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          New Scratch Card
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. COLLECT THE STARS
// ---------------------------------------------------------------------------
const STAR_POSITIONS = [
  { id: 1, x: 18, y: 30 },
  { id: 2, x: 38, y: 65 },
  { id: 3, x: 52, y: 24 },
  { id: 4, x: 72, y: 58 },
  { id: 5, x: 84, y: 28 },
];

function CollectStarsGame() {
  const [collected, setCollected] = useState<number[]>([]);

  const toggleStar = (id: number) => {
    if (collected.includes(id)) return;
    const next = [...collected, id];
    setCollected(next);
    soundEngine.playSfx(next.length === STAR_POSITIONS.length ? 'unwrap' : 'sparkle');
  };

  const allCollected = collected.length === STAR_POSITIONS.length;

  return (
    <div className="space-y-4 text-center">
      <div className="relative h-56 w-full overflow-hidden rounded-[24px] border border-[#D6B887]/45 bg-gradient-to-b from-[#332642] via-[#4B3657] to-[#793D58]/90 shadow-inner">
        {/* Constellation lines connecting collected stars */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          {collected.map((id, idx) => {
            if (idx === 0) return null;
            const prev = STAR_POSITIONS.find((s) => s.id === collected[idx - 1]);
            const curr = STAR_POSITIONS.find((s) => s.id === id);
            if (!prev || !curr) return null;
            return (
              <line
                key={`${prev.id}-${curr.id}`}
                x1={prev.x}
                y1={prev.y}
                x2={curr.x}
                y2={curr.y}
                stroke="#FFF1E3"
                strokeOpacity="0.65"
                strokeWidth="0.6"
                strokeDasharray="2 2"
              />
            );
          })}
        </svg>

        {STAR_POSITIONS.map((s) => {
          const isLit = collected.includes(s.id);
          return (
            <motion.button
              key={s.id}
              type="button"
              onClick={() => toggleStar(s.id)}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              animate={isLit ? { scale: [1, 1.25, 1] } : { scale: [0.95, 1.1, 0.95] }}
              transition={{ duration: isLit ? 0.5 : 2.6, repeat: isLit ? 0 : Infinity }}
              aria-label={`Collect star ${s.id}`}
              className={`absolute -mt-6 -ml-6 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition ${
                isLit
                  ? 'bg-[#FFF1E3]/25 text-[#FFF1E3] shadow-[0_0_24px_rgba(255,241,227,0.8)]'
                  : 'text-[#D6B887] hover:scale-125'
              }`}
            >
              <Star className={`h-6 w-6 ${isLit ? 'fill-[#FFF1E3]' : 'fill-[#D6B887]/40'}`} />
            </motion.button>
          );
        })}

        <span className="absolute right-3 bottom-2.5 rounded-full bg-black/25 px-3 py-1 text-[11px] text-[#FFF1E3]">
          {collected.length} / 5 stars lit
        </span>
      </div>

      {allCollected ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="stationery-surface rounded-2xl p-4"
        >
          <p className="font-editorial text-2xl text-[#793D58]">
            You lit up the whole constellation — honestly, not surprising at all. ✨
          </p>
          <button
            type="button"
            onClick={() => setCollected([])}
            className="mt-3 text-xs font-medium text-[#C97D98] underline-offset-2 hover:underline"
          >
            Play Again
          </button>
        </motion.div>
      ) : (
        <p className="text-sm text-[#49343D]/75">
          Tap all five glowing stars to complete the little constellation.
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. MAKE A WISH (Private — never collected or transmitted)
// ---------------------------------------------------------------------------
function MakeAWishGame() {
  const [wishDraft, setWishDraft] = useState('');
  const [wished, setWished] = useState(false);
  const [shootCount, setShootCount] = useState(0);

  const launchWish = () => {
    soundEngine.playSfx('unwrap');
    setWishDraft(''); // Immediately cleared — never stored or sent anywhere
    setWished(true);
    setShootCount((c) => c + 1);
  };

  return (
    <div className="space-y-4 text-center">
      <div className="relative flex h-52 w-full flex-col items-center justify-center overflow-hidden rounded-[24px] border border-[#D6B887]/45 bg-gradient-to-br from-[#2B2038] via-[#473357] to-[#793D58] px-5 text-[#FFFAF7]">
        {/* Animated shooting star */}
        <motion.div
          key={shootCount}
          initial={wished ? { x: -220, y: -60, opacity: 1 } : { x: -220, y: -60, opacity: 0 }}
          animate={wished ? { x: 260, y: 75, opacity: [0, 1, 1, 0] } : undefined}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          aria-hidden="true"
          className="pointer-events-none absolute flex items-center"
        >
          <span className="h-[2px] w-28 bg-gradient-to-r from-transparent via-[#FFF1E3] to-white" />
          <span className="text-lg text-[#FFF1E3] drop-shadow-[0_0_12px_#FFF1E3]">✦</span>
        </motion.div>

        <button
          type="button"
          onClick={launchWish}
          className="group relative z-10 flex min-h-[52px] items-center gap-2 rounded-full border border-[#FFF1E3]/45 bg-white/15 px-4 py-3 text-xs font-medium text-[#FFFAF7] backdrop-blur-sm transition hover:bg-white/25 sm:px-6 sm:text-sm"
        >
          <Sparkles className="h-4 w-4 text-[#D6B887] transition group-hover:rotate-12" />
          Tap the Shooting Star & Make a Wish
        </button>

        {wished && (
          <motion.p
            key={`msg-${shootCount}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-handwritten mt-4 text-2xl text-[#FBE4EC]"
          >
            Sent quietly into stardust. May it find its way to you ✨
          </motion.p>
        )}
      </div>

      <div className="mx-auto max-w-md space-y-1.5">
        <input
          type="text"
          value={wishDraft}
          onChange={(e) => setWishDraft(e.target.value)}
          placeholder="Optional: whisper a silent wish here (vanishes on tap)..."
          aria-label="Optional private wish that is never saved or transmitted"
          className="min-h-[44px] w-full rounded-full border border-[#D6B887]/50 bg-[#FFFAF7] px-4 py-2 text-center text-sm text-[#49343D] placeholder:text-[#793D58]/45"
        />
        <p className="text-[11px] text-[#793D58]/70">
          Your wishes stay completely private — nothing typed here is ever saved or sent anywhere.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. MEMORY MATCH (Flowers, Butterflies, Ribbons & Stars)
// ---------------------------------------------------------------------------
interface MatchCard {
  uid: number;
  pairId: string;
  symbol: string;
  label: string;
  bg: string;
}

const MATCH_PAIRS = [
  { pairId: 'rose', symbol: '🌷', label: 'Tulip', bg: '#FBE4EC' },
  { pairId: 'butterfly', symbol: '🦋', label: 'Butterfly', bg: '#E8DDF8' },
  { pairId: 'ribbon', symbol: '🎀', label: 'Ribbon', bg: '#FFF1E3' },
  { pairId: 'star', symbol: '✦', label: 'Gold Star', bg: '#F7ECD9' },
  { pairId: 'blossom', symbol: '🌸', label: 'Blossom', bg: '#FADFE9' },
  { pairId: 'heart', symbol: '♡', label: 'Heart', bg: '#EFE6FA' },
];

function createShuffledCards(): MatchCard[] {
  const doubled = [...MATCH_PAIRS, ...MATCH_PAIRS].map((item, idx) => ({
    ...item,
    uid: idx,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

function MemoryMatchGame() {
  const [cards, setCards] = useState<MatchCard[]>(createShuffledCards);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const handleFlip = (card: MatchCard) => {
    if (locked || flipped.includes(card.uid) || matchedPairs.includes(card.pairId)) return;
    soundEngine.playSfx('chime');

    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairId === card.pairId) {
        soundEngine.playSfx('sparkle');
        setMatchedPairs((prev) => [...prev, card.pairId]);
        setFlipped([]);
        setLocked(false);
      } else {
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 760);
      }
    }
  };

  const resetGame = () => {
    soundEngine.playSfx('chime');
    setCards(createShuffledCards());
    setFlipped([]);
    setMatchedPairs([]);
    setMoves(0);
    setLocked(false);
  };

  const won = matchedPairs.length === MATCH_PAIRS.length;

  return (
    <div className="space-y-4 text-center">
      <div className="flex items-center justify-between text-xs font-medium text-[#793D58]">
        <span>Pairs found: {matchedPairs.length} / {MATCH_PAIRS.length}</span>
        <span>Gentle moves: {moves}</span>
      </div>

      <div className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-3">
        {cards.map((card) => {
          const isOpen = flipped.includes(card.uid) || matchedPairs.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              aria-label={isOpen ? card.label : 'Hidden memory card'}
              className="perspective-1000 aspect-square w-full cursor-pointer focus-visible:outline-none"
            >
              <motion.div
                animate={{ rotateY: isOpen ? 180 : 0 }}
                transition={{ duration: 0.4 }}
                className="preserve-3d relative h-full w-full"
              >
                {/* Card Back */}
                <div className="backface-hidden absolute inset-0 flex items-center justify-center rounded-2xl border border-[#D6B887]/65 bg-gradient-to-br from-[#FBE4EC] to-[#E8DDF8] text-[#793D58] shadow-sm">
                  <span className="text-lg">✦</span>
                </div>
                {/* Card Front */}
                <div
                  style={{ backgroundColor: card.bg }}
                  className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#C97D98]/55 shadow-sm"
                >
                  <span className="text-2xl sm:text-3xl">{card.symbol}</span>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>

      {won && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="stationery-surface rounded-2xl p-4"
        >
          <p className="font-editorial text-2xl text-[#793D58]">
            Beautifully matched in {moves} moves! ✨
          </p>
        </motion.div>
      )}

      <button
        type="button"
        onClick={resetGame}
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D6B887]/60 bg-[#FFFAF7] px-5 py-2 text-xs font-medium text-[#793D58] hover:bg-[#FBE4EC]/70"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Shuffle New Board
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MAIN EXPERIENCE 11 CONTAINER
// ---------------------------------------------------------------------------
export function LittleGames() {
  const [activeTab, setActiveTab] = useState<MiniGameTab>('balloons');

  return (
    <section
      id="little-games"
      aria-labelledby="games-heading"
      className="relative px-4 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.22em] text-[#793D58] uppercase">
            Playful Interlude
          </p>
          <h2 id="games-heading" className="heading-section mt-2 font-medium text-[#49343D]">
            Little Games, <span className="italic text-[#793D58]">Big Smiles</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#49343D]/75 sm:text-base">
            Five cosy, zero-pressure mini-games crafted purely for fun and tiny moments of delight.
          </p>
        </div>

        {/* Game tabs */}
        <div
          role="tablist"
          aria-label="Choose a mini-game"
          className="mt-7 flex flex-wrap justify-center gap-2"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  soundEngine.playSfx('chime');
                  setActiveTab(tab.id);
                }}
                className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-medium transition sm:px-5 sm:text-sm ${
                  active
                    ? 'bg-[#793D58] text-[#FFFAF7] shadow-md'
                    : 'border border-[#D6B887]/50 bg-[#FFFAF7] text-[#49343D] hover:bg-[#FBE4EC]/65'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Game Stage */}
        <div className="stationery-surface mt-6 rounded-[28px] p-5 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {activeTab === 'balloons' && <PopBalloonsGame />}
              {activeTab === 'scratch' && <ScratchSurpriseGame />}
              {activeTab === 'stars' && <CollectStarsGame />}
              {activeTab === 'wish' && <MakeAWishGame />}
              {activeTab === 'memory' && <MemoryMatchGame />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

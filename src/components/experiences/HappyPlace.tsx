import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloudMoon, Flower2, Gamepad2, Heart, Smile, Sparkles, Sun, Wind } from 'lucide-react';
import { BloomingKeepsakeFlower } from '../common/FloralIllustrations';
import { soundEngine } from '../../utils/soundEngine';

type MoodId = 'happy' | 'tired' | 'sad' | 'stressed' | 'bored' | 'need-smile';

interface MoodOption {
  id: MoodId;
  label: string;
  tagline: string;
  bgClass: string;
  icon: typeof Sun;
}

const MOODS: MoodOption[] = [
  {
    id: 'happy',
    label: 'Happy',
    tagline: 'Celebrate the glow',
    bgClass: 'from-[#FFF1E3] via-[#FBE4EC]/85 to-[#E8DDF8]/70',
    icon: Sun,
  },
  {
    id: 'tired',
    label: 'Tired',
    tagline: 'Rest under soft moonlight',
    bgClass: 'from-[#372B47] via-[#4C395A] to-[#6B4A68]',
    icon: CloudMoon,
  },
  {
    id: 'sad',
    label: 'Sad',
    tagline: 'A gentle bloom & warmth',
    bgClass: 'from-[#FBE4EC]/80 via-[#FFF1E3]/90 to-[#E8DDF8]/70',
    icon: Flower2,
  },
  {
    id: 'stressed',
    label: 'Stressed',
    tagline: 'Slow visual breathing',
    bgClass: 'from-[#E8DDF8]/85 via-[#FFFAF7] to-[#FFF1E3]/80',
    icon: Wind,
  },
  {
    id: 'bored',
    label: 'Bored',
    tagline: 'Quick sparkle mini-game',
    bgClass: 'from-[#FFF1E3] via-[#FBE4EC]/75 to-[#E8DDF8]/75',
    icon: Gamepad2,
  },
  {
    id: 'need-smile',
    label: 'Need a smile',
    tagline: 'Playful companion & cheer',
    bgClass: 'from-[#FBE4EC] via-[#FFF1E3] to-[#FFFAF7]',
    icon: Smile,
  },
];

const SMILE_QUIPS = [
  'Official notice: your smile is far too disarming to keep hidden today.',
  'Here is a tiny flower companion waving wildly just to make you grin 🌸',
  'Small spoiler: you are still effortlessly adorable, even on slow days.',
  'Delivering one pocket-sized ray of golden hour straight to your screen.',
  'Quiet truth: you have the kind of charm that makes ordinary days feel softer.',
];

interface HappyPlaceProps {
  onOpenArcade?: () => void;
}

export function HappyPlace({ onOpenArcade }: HappyPlaceProps) {
  const [mood, setMood] = useState<MoodId>('happy');
  // Happy: planted flowers
  const [flowersPlanted, setFlowersPlanted] = useState<Array<{ id: number; x: number; color: string }>>([
    { id: 1, x: 24, color: '#F3B6CB' },
    { id: 2, x: 52, color: '#D6B887' },
    { id: 3, x: 76, color: '#E8DDF8' },
  ]);
  // Tired: lantern glow level
  const [softStars, setSoftStars] = useState(true);
  // Sad: rose bloom progress
  const [roseBloomed, setRoseBloomed] = useState(false);
  // Stressed: breathing cycle
  const [breathing, setBreathing] = useState(false);
  const [breathSound, setBreathSound] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhale slowly' | 'Hold gently' | 'Exhale softly'>(
    'Inhale slowly',
  );
  // Bored: quick sparkle tap game
  const [sparkleScore, setSparkleScore] = useState(0);
  const [sparklePos, setSparklePos] = useState({ x: 50, y: 45 });
  // Need a smile: mascot bounce
  const [smileIdx, setSmileIdx] = useState(0);
  const [mascotBounce, setMascotBounce] = useState(0);

  useEffect(() => {
    if (!breathing || mood !== 'stressed') return;

    let cancelled = false;
    const runCycle = () => {
      if (cancelled) return;
      setBreathPhase('Inhale slowly');
      if (breathSound) soundEngine.playSfx('breath');

      window.setTimeout(() => {
        if (!cancelled) setBreathPhase('Hold gently');
      }, 4000);

      window.setTimeout(() => {
        if (!cancelled) setBreathPhase('Exhale softly');
      }, 7500);
    };

    runCycle();
    const interval = window.setInterval(runCycle, 13000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [breathing, breathSound, mood]);

  const activeMood = MOODS.find((m) => m.id === mood) ?? MOODS[0];
  const isDarkMood = mood === 'tired';

  const plantFlower = () => {
    soundEngine.playSfx('bloom');
    const palette = ['#F3B6CB', '#E8DDF8', '#D6B887', '#C97D98', '#FFF1E3'];
    setFlowersPlanted((prev) => [
      ...prev.slice(-11),
      {
        id: Date.now(),
        x: 10 + Math.floor(Math.random() * 80),
        color: palette[prev.length % palette.length],
      },
    ]);
  };

  const catchSparkle = () => {
    soundEngine.playSfx('sparkle');
    setSparkleScore((s) => s + 1);
    setSparklePos({
      x: 14 + Math.floor(Math.random() * 72),
      y: 18 + Math.floor(Math.random() * 64),
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="font-editorial text-3xl font-medium text-[#49343D]">
          How are you feeling today?
        </h3>
        <p className="mt-1 text-sm text-[#49343D]/75">
          Choose a mood to step into a calm little corner tailored to this moment.
        </p>
      </div>

      {/* Mood Selector Grid */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {MOODS.map((item) => {
          const Icon = item.icon;
          const selected = mood === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playSfx('chime');
                setMood(item.id);
              }}
              aria-pressed={selected}
              className={`flex min-h-[56px] items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition ${
                selected
                  ? 'border-[#793D58] bg-[#793D58] text-[#FFFAF7] shadow-md'
                  : 'border-[#D6B887]/45 bg-[#FFFAF7] text-[#49343D] hover:bg-[#FBE4EC]/55'
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${selected ? 'text-[#FBE4EC]' : 'text-[#C97D98]'}`} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{item.label}</p>
                <p className={`truncate text-[11px] ${selected ? 'text-[#FFFAF7]/80' : 'text-[#793D58]/70'}`}>
                  {item.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Mood Environment */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mood}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className={`relative overflow-hidden rounded-[26px] border border-[#D6B887]/50 bg-gradient-to-br p-6 sm:p-8 ${activeMood.bgClass} ${
            isDarkMood ? 'text-[#FFFAF7]' : 'text-[#49343D]'
          }`}
        >
          {/* HAPPY */}
          {mood === 'happy' && (
            <div className="space-y-5 text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#793D58] uppercase">
                Sunlit Celebration Garden
              </p>
              <p className="font-editorial text-2xl sm:text-3xl">
                Hold onto that bright feeling — you wear happiness beautifully.
              </p>
              <div className="relative mx-auto h-36 max-w-md overflow-hidden rounded-2xl border border-[#D6B887]/40 bg-[#FFFAF7]/65">
                {flowersPlanted.map((f) => (
                  <motion.div
                    key={f.id}
                    initial={{ scale: 0, y: 24 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                    style={{ left: `${f.x}%` }}
                    className="absolute bottom-3 -ml-4 flex flex-col items-center"
                  >
                    <span
                      style={{ backgroundColor: f.color }}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#793D58]/30 shadow-sm"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFF1E3]" />
                    </span>
                    <span className="h-8 w-1 rounded-full bg-[#7A9672]" />
                  </motion.div>
                ))}
              </div>
              <button
                type="button"
                onClick={plantFlower}
                className="ribbon-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#793D58] px-6 py-2.5 text-sm font-medium text-[#FFFAF7]"
              >
                <Sparkles className="h-4 w-4 text-[#D6B887]" />
                Bloom Another Celebration Flower
              </button>
            </div>
          )}

          {/* TIRED */}
          {mood === 'tired' && (
            <div className="space-y-5 text-center">
              <div className="relative mx-auto flex h-40 max-w-md items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#2A2038]/60">
                {/* Moon */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-16 w-16 rounded-full bg-gradient-to-br from-[#FFF1E3] to-[#D6B887] shadow-[0_0_38px_rgba(255,241,227,0.55)]"
                />
                {softStars &&
                  [
                    { t: '18%', l: '18%' },
                    { t: '26%', l: '78%' },
                    { t: '70%', l: '25%' },
                    { t: '66%', l: '80%' },
                    { t: '38%', l: '12%' },
                  ].map((s, i) => (
                    <span
                      key={i}
                      style={{ top: s.t, left: s.l, animationDelay: `${i * 0.4}s` }}
                      className="animate-sparkle absolute text-sm text-[#FFF1E3]"
                    >
                      ✦
                    </span>
                  ))}
              </div>
              <p className="font-editorial text-2xl sm:text-3xl">
                You do not have to be productive every minute. Rest gently tonight.
              </p>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('chime');
                  setSoftStars((s) => !s);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D6B887]/60 bg-white/10 px-5 py-2 text-xs font-medium text-[#FFFAF7] hover:bg-white/20"
              >
                {softStars ? 'Dim the Starlight' : 'Turn Starlight Back On'}
              </button>
            </div>
          )}

          {/* SAD */}
          {mood === 'sad' && (
            <div className="flex flex-col items-center space-y-4 text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#793D58] uppercase">
                A Soft Quiet Space
              </p>
              <p className="font-editorial max-w-lg text-2xl sm:text-3xl">
                Whatever feels heavy right now, you do not have to rush past it. Be extra gentle
                with yourself today.
              </p>
              <BloomingKeepsakeFlower
                animateBloom={roseBloomed}
                className={`h-36 w-36 transition-transform duration-700 ${
                  roseBloomed ? 'scale-110' : 'scale-90 opacity-85'
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('bloom');
                  setRoseBloomed(true);
                }}
                className="ribbon-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#793D58] px-6 py-2.5 text-sm font-medium text-[#FFFAF7]"
              >
                <Heart className="h-4 w-4 text-[#F3B6CB]" />
                {roseBloomed ? 'Freshly Bloomed For You ♡' : 'Bloom a Gentle Flower'}
              </button>
            </div>
          )}

          {/* STRESSED */}
          {mood === 'stressed' && (
            <div className="flex flex-col items-center space-y-5 text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#793D58] uppercase">
                Visual Breathing Pause
              </p>
              <div className="relative flex h-48 w-48 items-center justify-center">
                <motion.div
                  animate={
                    breathing
                      ? {
                          scale:
                            breathPhase === 'Inhale slowly'
                              ? 1.28
                              : breathPhase === 'Hold gently'
                                ? 1.28
                                : 0.82,
                        }
                      : { scale: 1 }
                  }
                  transition={{
                    duration:
                      breathPhase === 'Exhale softly' ? 5.2 : breathPhase === 'Inhale slowly' ? 3.8 : 0.8,
                    ease: 'easeInOut',
                  }}
                  className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-[#C97D98]/60 bg-gradient-to-br from-[#FBE4EC] via-[#E8DDF8] to-[#FFF1E3] shadow-[0_0_40px_rgba(201,125,152,0.28)]"
                >
                  <span className="font-editorial px-3 text-lg font-medium text-[#793D58]">
                    {breathing ? breathPhase : 'Ready'}
                  </span>
                </motion.div>
              </div>
              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playSfx('breath');
                    setBreathing((b) => !b);
                  }}
                  className="ribbon-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#793D58] px-6 py-2.5 text-sm font-medium text-[#FFFAF7]"
                >
                  {breathing ? 'Pause Breathing' : 'Begin Slow Breath'}
                </button>
                <button
                  type="button"
                  onClick={() => setBreathSound((s) => !s)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#D6B887]/60 bg-[#FFFAF7] px-5 py-2 text-xs font-medium text-[#793D58]"
                >
                  Soft Chime: {breathSound ? 'On' : 'Off'}
                </button>
              </div>
            </div>
          )}

          {/* BORED */}
          {mood === 'bored' && (
            <div className="space-y-4 text-center">
              <div className="flex items-center justify-between text-xs font-semibold text-[#793D58]">
                <span className="uppercase tracking-[0.16em]">Catch the Wandering Sparkle</span>
                <span>Caught: {sparkleScore}</span>
              </div>
              <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#D6B887]/45 bg-[#FFFAF7]/80">
                <motion.button
                  type="button"
                  onClick={catchSparkle}
                  animate={{ left: `${sparklePos.x}%`, top: `${sparklePos.y}%` }}
                  transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                  aria-label="Catch the floating sparkle"
                  className="absolute -mt-7 -ml-7 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#F3B6CB] to-[#D6B887] text-xl text-[#FFFAF7] shadow-md"
                >
                  ✦
                </motion.button>
              </div>
              {onOpenArcade && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playSfx('chime');
                    onOpenArcade();
                  }}
                  className="ribbon-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#793D58] px-6 py-2.5 text-sm font-medium text-[#FFFAF7]"
                >
                  <Gamepad2 className="h-4 w-4" />
                  Play All 5 Little Mini-Games
                </button>
              )}
            </div>
          )}

          {/* NEED A SMILE */}
          {mood === 'need-smile' && (
            <div className="flex flex-col items-center space-y-4 text-center">
              <motion.button
                type="button"
                key={mascotBounce}
                initial={{ scale: 0.9, rotate: -6 }}
                animate={{ scale: [1, 1.12, 1], rotate: [0, 6, -4, 0] }}
                transition={{ duration: 0.55 }}
                onClick={() => {
                  soundEngine.playSfx('sparkle');
                  setMascotBounce((b) => b + 1);
                  setSmileIdx((i) => (i + 1) % SMILE_QUIPS.length);
                }}
                aria-label="Tap cute flower character for another cheerful message"
                className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border border-[#D6B887]/60 bg-[#FFFAF7] shadow-md"
              >
                <svg viewBox="0 0 64 64" className="h-20 w-20" aria-hidden="true">
                  <g transform="translate(32 32)">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <ellipse
                        key={deg}
                        cx="0"
                        cy="-16"
                        rx="6.5"
                        ry="10"
                        transform={`rotate(${deg})`}
                        fill={deg % 90 === 0 ? '#F3B6CB' : '#FBE4EC'}
                      />
                    ))}
                    <circle r="11" fill="#FFF1E3" stroke="#D6B887" strokeWidth="1.4" />
                    <circle cx="-3.5" cy="-1.2" r="1.5" fill="#49343D" />
                    <circle cx="3.5" cy="-1.2" r="1.5" fill="#49343D" />
                    <circle cx="-6" cy="2" r="1.8" fill="#F3B6CB" />
                    <circle cx="6" cy="2" r="1.8" fill="#F3B6CB" />
                    <path d="M-3.5 3 Q0 6.5 3.5 3" stroke="#793D58" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                  </g>
                </svg>
              </motion.button>
              <p className="font-editorial max-w-md text-2xl text-[#49343D]">
                “{SMILE_QUIPS[smileIdx]}”
              </p>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('sparkle');
                  setMascotBounce((b) => b + 1);
                  setSmileIdx((i) => (i + 1) % SMILE_QUIPS.length);
                }}
                className="ribbon-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#793D58] px-6 py-2.5 text-sm font-medium text-[#FFFAF7]"
              >
                Give Me Another Little Smile ♡
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Music, Sparkles, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalization } from '../../config/personalization';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { soundEngine } from '../../utils/soundEngine';

export function AudioControl() {
  const [musicOn, setMusicOn] = useState(false); // Strictly disabled by default
  const [sfxOn, setSfxOn] = useLocalStorage<boolean>('alsfy_sfx_enabled', true);
  const [volume, setVolume] = useLocalStorage<number>(
    'alsfy_audio_volume',
    personalization.backgroundMusic.defaultVolume,
  );
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    soundEngine.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    soundEngine.setSfxEnabled(sfxOn);
  }, [sfxOn]);

  const handleToggleMusic = () => {
    const playing = soundEngine.toggleMusic(!musicOn);
    setMusicOn(playing);
    if (playing) {
      soundEngine.playSfx('chime');
    }
  };

  if (!personalization.featureVisibility.soundControls) return null;

  return (
    <div
      className="fixed right-3 bottom-3 z-40 sm:right-5 sm:bottom-5"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="glass-petal mb-2.5 w-64 max-w-[calc(100vw-24px)] rounded-2xl p-4 text-[#49343D]"
            role="region"
            aria-label="Music and sound settings"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D6B887]/30">
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#793D58]">
                  Ambient Soundtrack
                </p>
                <p className="truncate text-xs text-[#49343D]/75">
                  {personalization.backgroundMusic.trackTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Collapse sound panel"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#FBE4EC]/70"
              >
                <ChevronDown className="h-4 w-4 text-[#793D58]" />
              </button>
            </div>

            <div className="mt-3 space-y-3">
              <button
                type="button"
                onClick={handleToggleMusic}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                  musicOn
                    ? 'bg-[#793D58] text-[#FFFAF7]'
                    : 'bg-[#FBE4EC]/65 text-[#49343D] hover:bg-[#FBE4EC]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Music className="h-4 w-4" />
                  Soft Music
                </span>
                <span className="text-xs opacity-90">{musicOn ? 'Playing' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !sfxOn;
                  setSfxOn(next);
                  soundEngine.setSfxEnabled(next);
                  if (next) soundEngine.playSfx('sparkle');
                }}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#D6B887]/35 bg-[#FFFAF7] px-3 py-2 text-sm font-medium text-[#49343D] transition hover:bg-[#FFF1E3]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#C97D98]" />
                  Gentle Chimes
                </span>
                <span className="text-xs text-[#793D58]">{sfxOn ? 'On' : 'Muted'}</span>
              </button>

              <label className="block">
                <div className="mb-1 flex items-center justify-between text-xs text-[#49343D]/80">
                  <span className="flex items-center gap-1.5">
                    {volume === 0 ? (
                      <VolumeX className="h-3.5 w-3.5" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                    Volume
                  </span>
                  <span>{Math.round(volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Audio volume"
                  className="h-2 w-full cursor-pointer accent-[#C97D98]"
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-pressed={musicOn}
          aria-label={musicOn ? 'Pause background music' : 'Play soft background music'}
          className={`glass-petal flex h-11 items-center gap-2 rounded-full px-3.5 text-xs font-medium transition ${
            musicOn
              ? 'border-[#C97D98] bg-[#793D58] text-[#FFFAF7]'
              : 'text-[#49343D] hover:bg-[#FBE4EC]/80'
          }`}
        >
          <Music className={`h-4 w-4 ${musicOn ? 'animate-pulse' : 'text-[#793D58]'}`} />
          <span className="hidden sm:inline">{musicOn ? 'Music On' : 'Soft Music'}</span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Open sound and volume settings"
          className="glass-petal flex h-11 w-11 items-center justify-center rounded-full text-[#793D58] transition hover:bg-[#FBE4EC]/80"
        >
          {musicOn || sfxOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

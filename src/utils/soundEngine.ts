import { personalization } from '../config/personalization';

type SfxName = 'chime' | 'unwrap' | 'bloom' | 'pop' | 'sparkle' | 'crack' | 'breath';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private musicEnabled = false;
  private sfxEnabled = true;
  private volume = personalization.backgroundMusic.defaultVolume;
  private stepIndex = 0;
  private pausedByVisibility = false;

  // Dreamy Fmaj9 / Dm9 music-box & harp frequencies (Hz)
  private readonly melodyNotes = [
    349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0,
    293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 349.23, 329.63,
    466.16, 523.25, 587.33, 698.46, 659.25, 587.33, 523.25, 440.0,
    392.0, 440.0, 523.25, 659.25, 523.25, 440.0, 392.0, 349.23,
  ];

  private readonly bassNotes = [174.61, 146.83, 233.08, 196.0];

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private handleVisibilityChange = () => {
    if (document.hidden) {
      if (this.musicEnabled) {
        this.pausedByVisibility = true;
        this.stopMusicLoop();
      }
    } else if (this.pausedByVisibility && this.musicEnabled) {
      this.pausedByVisibility = false;
      this.startMusicLoop();
    }
  };

  setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
  }

  getVolume(): number {
    return this.volume;
  }

  setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  isMusicPlaying(): boolean {
    return this.musicEnabled;
  }

  toggleMusic(enable?: boolean): boolean {
    const next = typeof enable === 'boolean' ? enable : !this.musicEnabled;
    this.musicEnabled = next;
    if (next) {
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
    return this.musicEnabled;
  }

  private startMusicLoop() {
    if (personalization.backgroundMusic.customAudioUrl) {
      if (!this.customAudio) {
        this.customAudio = new Audio(personalization.backgroundMusic.customAudioUrl);
        this.customAudio.loop = true;
      }
      this.customAudio.volume = this.volume;
      void this.customAudio.play().catch(() => {});
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (this.musicTimer !== null) return;

    const scheduleStep = () => {
      if (!this.musicEnabled || !this.ctx || !this.masterGain || document.hidden) return;
      const now = this.ctx.currentTime;
      const freq = this.melodyNotes[this.stepIndex % this.melodyNotes.length];

      // Soft music-box bell tone
      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      harmonic.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      harmonic.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.065, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

      const hGain = this.ctx.createGain();
      hGain.gain.value = 0.14;

      osc.connect(gain);
      harmonic.connect(hGain);
      hGain.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 1.65);
      harmonic.stop(now + 1.65);

      // Warm bass pad every 8 steps
      if (this.stepIndex % 8 === 0) {
        const bassFreq = this.bassNotes[Math.floor(this.stepIndex / 8) % this.bassNotes.length];
        const pad = this.ctx.createOscillator();
        const padGain = this.ctx.createGain();
        pad.type = 'sine';
        pad.frequency.setValueAtTime(bassFreq, now);
        padGain.gain.setValueAtTime(0.0001, now);
        padGain.gain.linearRampToValueAtTime(0.04, now + 0.6);
        padGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
        pad.connect(padGain);
        padGain.connect(this.masterGain);
        pad.start(now);
        pad.stop(now + 4.6);
      }

      this.stepIndex += 1;
    };

    scheduleStep();
    this.musicTimer = window.setInterval(scheduleStep, 760);
  }

  private stopMusicLoop() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
  }

  playSfx(name: SfxName) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const tone = (
      freq: number,
      startOffset: number,
      duration: number,
      peak = 0.08,
      type: OscillatorType = 'sine',
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(peak, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.03);
    };

    switch (name) {
      case 'unwrap':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.075, 0.7, 0.085, 'sine'));
        break;
      case 'bloom':
        [440, 554.37, 659.25, 880].forEach((f, i) => tone(f, i * 0.06, 0.55, 0.065, 'triangle'));
        break;
      case 'sparkle':
        [880, 1174.66, 1318.5].forEach((f, i) => tone(f, i * 0.045, 0.32, 0.05, 'sine'));
        break;
      case 'pop':
        tone(420, 0, 0.09, 0.08, 'triangle');
        tone(760, 0.03, 0.14, 0.05, 'sine');
        break;
      case 'crack':
        tone(280, 0, 0.08, 0.07, 'triangle');
        tone(620, 0.05, 0.35, 0.06, 'sine');
        break;
      case 'breath':
        tone(349.23, 0, 1.4, 0.045, 'sine');
        tone(523.25, 0.1, 1.3, 0.03, 'sine');
        break;
      case 'chime':
      default:
        tone(587.33, 0, 0.42, 0.065, 'sine');
        tone(880, 0.07, 0.45, 0.045, 'sine');
        break;
    }
  }
}

export const soundEngine = new SoundEngine();

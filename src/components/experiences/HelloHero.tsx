import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { personalization } from '../../config/personalization';
import { useEnvironment } from '../../hooks/useEnvironment';
import { soundEngine } from '../../utils/soundEngine';

interface HelloHeroProps {
  onExplore: () => void;
  onHeartEasterEgg: () => void;
}

export function HelloHero({ onExplore, onHeartEasterEgg }: HelloHeroProps) {
  const { greeting, isFinePointer, prefersReducedMotion } = useEnvironment();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [heartClicks, setHeartClicks] = useState(0);

  const heroPhoto =
    personalization.photos.find((p) => p.featuredHero) ?? personalization.photos[0];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    setTilt({ x: rx, y: ry });
  };

  const handleHeartClick = () => {
    const next = heartClicks + 1;
    setHeartClicks(next);
    soundEngine.playSfx('sparkle');
    if (next % 5 === 0) {
      onHeartEasterEgg();
    }
  };

  return (
    <section
      id="welcome"
      aria-label="Personalised welcome"
      className="relative overflow-hidden px-5 pt-24 pb-16 sm:px-8 sm:pt-32 sm:pb-24"
    >
      {/* Ambient pastel halos */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-12 -left-24 h-72 w-72 rounded-full bg-[#FBE4EC]/75 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute top-24 -right-24 h-80 w-80 rounded-full bg-[#E8DDF8]/70 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-72 rounded-full bg-[#FFF1E3]/80 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Editorial Left Copy */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D6B887]/50 bg-[#FFFAF7]/85 px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#793D58] uppercase shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D6B887]" />
            <span>{greeting}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="heading-hero mt-6 font-medium text-[#49343D]"
          >
            {personalization.welcome.headlinePrefix}{' '}
            <span className="italic text-[#793D58]">{personalization.herName}</span>{' '}
            <button
              type="button"
              onClick={handleHeartClick}
              aria-label="Decorative heart"
              title="Psst..."
              className="inline-block cursor-pointer text-[#C97D98] transition hover:scale-125 focus-visible:scale-110"
            >
              ♡
            </button>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24 }}
            className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#49343D]/85 sm:text-lg lg:mx-0"
          >
            {personalization.welcome.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="text-handwritten mt-4 text-2xl text-[#C97D98] sm:text-3xl"
          >
            {personalization.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('chime');
                onExplore();
              }}
              className="ribbon-btn inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-[#D6B887]/75 bg-gradient-to-r from-[#793D58] via-[#96506F] to-[#793D58] px-8 py-3.5 text-sm font-medium tracking-wide text-[#FFFAF7] shadow-[0_14px_30px_-10px_rgba(121,61,88,0.5)] sm:text-base"
            >
              {personalization.welcome.ctaLabel}
              <ArrowDown className="h-4 w-4" />
            </button>
          </motion.div>

          <p className="mt-6 text-xs tracking-[0.18em] text-[#793D58]/65 uppercase">
            {personalization.welcome.editorialNote}
          </p>
        </div>

        {/* Editorial Right Photo Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-md lg:col-span-6 lg:max-w-lg"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Decorative botanical gold corner accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -top-6 -right-5 z-20 h-20 w-20 text-[#D6B887] sm:h-24 sm:w-24"
            fill="none"
          >
            <path
              d="M15 95 C45 85 75 55 95 15"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <ellipse cx="64" cy="48" rx="14" ry="7" transform="rotate(-38 64 48)" fill="#F3B6CB" fillOpacity="0.65" />
            <ellipse cx="82" cy="30" rx="11" ry="6" transform="rotate(-24 82 30)" fill="#E8DDF8" fillOpacity="0.8" />
            <circle cx="95" cy="15" r="4" fill="#D6B887" />
          </svg>

          <motion.div
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: 'spring', stiffness: 140, damping: 18 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="stationery-surface relative rounded-[30px] p-3.5 sm:p-5"
          >
            {/* Inner champagne museum matte — zero cropping, exact natural proportions */}
            <div className="relative overflow-hidden rounded-[22px] border border-[#D6B887]/40 bg-[#FFF1E3]/70">
              <img
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                width={heroPhoto.width}
                height={heroPhoto.height}
                loading="eager"
                decoding="async"
                className="block h-auto max-h-[580px] w-full object-contain"
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
              <p className="text-handwritten text-2xl text-[#793D58]">{heroPhoto.caption}</p>
              <span className="shrink-0 text-[10px] font-medium tracking-[0.2em] text-[#49343D]/60 uppercase">
                {heroPhoto.subcaption}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

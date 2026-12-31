import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { personalization, type PhotoItem } from '../../config/personalization';
import { soundEngine } from '../../utils/soundEngine';

type ViewStyle = 'all' | 'editorial' | 'polaroid' | 'film';

export function PrettyGallery() {
  const [viewMode, setViewMode] = useState<ViewStyle>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const touchStartX = useRef<number | null>(null);
  const pinchStartDist = useRef<number | null>(null);

  const photos = personalization.photos;

  const openLightbox = (index: number) => {
    soundEngine.playSfx('chime');
    setZoom(1);
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    setZoom(1);
  }, []);

  const stepPhoto = useCallback(
    (delta: number) => {
      soundEngine.playSfx('sparkle');
      setZoom(1);
      setActiveIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + photos.length) % photos.length;
      });
    },
    [photos.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepPhoto(1);
      if (e.key === 'ArrowLeft') stepPhoto(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, closeLightbox, stepPhoto]);

  const handleTouchStart = (e: TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist.current = Math.hypot(dx, dy);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDist.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchStartDist.current;
      setZoom(Math.max(1, Math.min(2.5, Number(ratio.toFixed(2)))));
    }
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (e.changedTouches.length === 1 && touchStartX.current !== null && zoom <= 1.05) {
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(deltaX) > 48) {
        stepPhoto(deltaX < 0 ? 1 : -1);
      }
    }
    touchStartX.current = null;
    pinchStartDist.current = null;
  };

  const getCardStyle = (photo: PhotoItem): PhotoItem['style'] => {
    if (viewMode === 'all') return photo.style;
    return viewMode;
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-xs font-medium tracking-[0.22em] text-[#793D58] uppercase">
            Curated Exhibition
          </p>
          <h3 className="font-editorial text-3xl font-medium text-[#49343D] sm:text-4xl">
            The Art of Being <span className="italic text-[#793D58]">You</span>
          </h3>
        </div>

        {/* Layout switch */}
        <div
          role="group"
          aria-label="Gallery presentation style"
          className="flex flex-wrap justify-center gap-1.5 rounded-full border border-[#D6B887]/40 bg-[#FFF1E3]/70 p-1"
        >
          {(
            [
              { id: 'all', label: 'Editorial Mix' },
              { id: 'polaroid', label: 'Polaroids' },
              { id: 'film', label: '35mm Film' },
              { id: 'editorial', label: 'Magazine' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => {
                soundEngine.playSfx('chime');
                setViewMode(mode.id);
              }}
              className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                viewMode === mode.id
                  ? 'bg-[#793D58] text-[#FFFAF7]'
                  : 'text-[#49343D]/80 hover:text-[#793D58]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Curated Magazine + Polaroid + Film Masonry — 100% uncropped natural proportions */}
      <div className="mx-auto max-w-[380px] columns-1 gap-6 space-y-6 px-1 py-2 sm:max-w-none sm:columns-2 lg:columns-3">
        {photos.map((photo, index) => {
          const style = getCardStyle(photo);
          const rotation =
            style === 'polaroid' || style === 'scrapbook' ? (photo.rotation ?? 0) : 0;

          return (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -4, rotate: 0 }}
              style={{ rotate: `${rotation}deg` }}
              className={`group relative break-inside-avoid transition-transform ${
                style === 'film'
                  ? 'rounded-xl bg-[#49343D] p-3 text-[#FFF1E3] shadow-lg'
                  : style === 'polaroid'
                    ? 'rounded-md border border-[#E5D7CE] bg-[#FFFAF7] p-3 pb-5 shadow-[0_14px_30px_-14px_rgba(73,52,61,0.28)]'
                    : style === 'scrapbook'
                      ? 'rounded-2xl border border-[#D6B887]/55 bg-[#FFF1E3]/85 p-3.5 shadow-md'
                      : 'stationery-surface rounded-[24px] p-3.5'
              }`}
            >
              {/* Washi tape for scrapbook */}
              {style === 'scrapbook' && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 -rotate-2 rounded bg-[#F3B6CB]/65 backdrop-blur-sm"
                />
              )}

              {/* Film sprocket holes */}
              {style === 'film' && (
                <div
                  aria-hidden="true"
                  className="mb-2 flex items-center justify-between px-1 text-[9px] tracking-[0.2em] text-[#D6B887]"
                >
                  <span>▣ ▣ ▣</span>
                  <span>KODAK ROSE 400</span>
                  <span>▣ ▣ ▣</span>
                </div>
              )}

              <button
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`View full screen: ${photo.caption}`}
                className="relative block w-full overflow-hidden rounded-lg bg-[#FFF1E3]/40 focus-visible:outline-none"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="absolute right-2.5 bottom-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFAF7]/90 text-[#793D58] opacity-90 shadow-sm transition group-hover:scale-110">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="mt-3 px-1">
                <p
                  className={`text-handwritten text-[22px] leading-snug ${
                    style === 'film' ? 'text-[#FBE4EC]' : 'text-[#793D58]'
                  }`}
                >
                  {photo.caption}
                </p>
                <p
                  className={`mt-1 text-[10px] tracking-[0.18em] uppercase ${
                    style === 'film' ? 'text-[#D6B887]/80' : 'text-[#49343D]/55'
                  }`}
                >
                  {photo.subcaption}
                </p>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>

      {/* Fullscreen Accessible Lightbox with Swipe & Pinch-to-Zoom */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-between bg-[#2D1F25]/92 p-4 text-[#FFFAF7] backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Full screen photo viewer"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Top controls */}
            <div className="flex w-full max-w-4xl items-center justify-between gap-2">
              <span className="text-xs tracking-[0.18em] text-[#FBE4EC]/85 uppercase">
                {activeIndex + 1} / {photos.length} · {activePhoto.subcaption}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                  aria-label="Zoom out"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.35).toFixed(2))))}
                  aria-label="Zoom in"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close full screen viewer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FBE4EC] text-[#49343D] hover:bg-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Center image + prev/next */}
            <div className="relative my-3 flex w-full max-w-4xl flex-1 items-center justify-center overflow-hidden">
              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous photograph"
                className="absolute left-1 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm hover:bg-black/55 sm:left-3"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <motion.img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: zoom }}
                transition={{ duration: 0.25 }}
                onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 1.75))}
                className="max-h-[72vh] max-w-[90vw] w-auto h-auto rounded-2xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label="Next photograph"
                className="absolute right-1 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm hover:bg-black/55 sm:right-3"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Caption */}
            <div className="text-center">
              <p className="text-handwritten text-3xl text-[#FBE4EC]">{activePhoto.caption}</p>
              <p className="mt-1 text-xs text-white/65">
                Swipe, use arrow keys, or pinch/double-tap to zoom
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

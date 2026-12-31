import { useEffect, useRef } from 'react';
import { personalization } from '../../config/personalization';
import { useEnvironment } from '../../hooks/useEnvironment';

export function CustomCursor() {
  const { isFinePointer, prefersReducedMotion } = useEnvironment();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!personalization.featureVisibility.customDesktopCursor) return;
    if (!isFinePointer || prefersReducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
      }
    };

    const handleLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 15}px, ${ringY - 15}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, prefersReducedMotion]);

  if (
    !personalization.featureVisibility.customDesktopCursor ||
    !isFinePointer ||
    prefersReducedMotion
  ) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-[30px] w-[30px] rounded-full border border-[#C97D98]/55 bg-[#FBE4EC]/15 opacity-0 transition-opacity duration-300"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#793D58]/80 opacity-0 transition-opacity duration-200"
      />
    </div>
  );
}

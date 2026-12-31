import { useEffect, useMemo, useState } from 'react';

export function useEnvironment() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const fineMq = window.matchMedia('(pointer: fine)');

    const sync = () => {
      setPrefersReducedMotion(motionMq.matches);
      setIsMobile(mobileMq.matches);
      setIsFinePointer(fineMq.matches);
    };

    const handleVis = () => setIsVisible(!document.hidden);

    sync();
    handleVis();

    motionMq.addEventListener('change', sync);
    mobileMq.addEventListener('change', sync);
    fineMq.addEventListener('change', sync);
    document.addEventListener('visibilitychange', handleVis);

    return () => {
      motionMq.removeEventListener('change', sync);
      mobileMq.removeEventListener('change', sync);
      fineMq.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', handleVis);
    };
  }, []);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Good morning, sunshine';
    if (hour >= 12 && hour < 17) return 'Good afternoon, lovely';
    if (hour >= 17 && hour < 21) return 'Good evening, pretty';
    return 'A little late-night sparkle';
  }, []);

  return {
    prefersReducedMotion,
    isMobile,
    isFinePointer,
    isVisible,
    greeting,
  };
}

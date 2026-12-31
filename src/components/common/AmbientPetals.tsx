import { useMemo } from 'react';
import { useEnvironment } from '../../hooks/useEnvironment';

interface AmbientPetalsProps {
  density?: 'subtle' | 'festive';
  className?: string;
}

export function AmbientPetals({ density = 'subtle', className = '' }: AmbientPetalsProps) {
  const { prefersReducedMotion, isMobile, isVisible } = useEnvironment();

  const petals = useMemo(() => {
    const count = density === 'festive' ? (isMobile ? 9 : 16) : isMobile ? 5 : 10;
    return Array.from({ length: count }, (_, idx) => {
      const left = ((idx * 17 + 7) % 94) + 3;
      const delay = (idx * 1.45) % 10;
      const duration = 11 + ((idx * 2.3) % 7);
      const size = 11 + ((idx * 3) % 9);
      const colors = ['#F3B6CB', '#FBE4EC', '#E8DDF8', '#FFF1E3', '#D6B887'];
      return {
        id: idx,
        left: `${left}%`,
        delay: `${delay}s`,
        duration: `${duration}s`,
        size,
        color: colors[idx % colors.length],
      };
    });
  }, [density, isMobile]);

  if (prefersReducedMotion || !isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          style={{
            position: 'absolute',
            top: '-32px',
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.35)}px`,
            background: `radial-gradient(circle at 30% 30%, #FFFAF7 0%, ${petal.color} 80%)`,
            borderRadius: '65% 35% 70% 30% / 55% 45% 55% 45%',
            opacity: 0.72,
            willChange: 'transform, opacity',
            animation: `petal-drift ${petal.duration} linear ${petal.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

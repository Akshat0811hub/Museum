import { motion } from 'framer-motion';
import type { FlowerType } from '../../data/flowers';

export function FlowerStemSvg({
  type,
  className = 'w-14 h-24',
}: {
  type: FlowerType;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 140" className={className} fill="none" aria-hidden="true">
      {/* Stem & leaves */}
      <path d="M40 136 Q38 92 40 48" stroke="#6F8C6A" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M39 98 C25 90 19 80 28 74 C35 74 39 86 39 98Z" fill="#88A57F" />
      <path d="M40 84 C55 76 60 66 51 61 C44 62 41 72 40 84Z" fill="#789670" />

      {type === 'pink-rose' && (
        <g transform="translate(40 36)">
          <circle r="20" fill="#F3B6CB" />
          <path d="M-15 -6 C-12 -20 12 -20 15 -6 C18 8 8 18 0 18 C-10 18 -18 8 -15 -6Z" fill="#E397B3" />
          <path d="M-9 -4 C-6 -14 8 -14 10 -4 C12 5 4 11 -2 10 C-8 9 -11 2 -9 -4Z" fill="#C97D98" />
          <path d="M-4 -1 C-2 -6 4 -6 5 -1 C5 3 1 5 -2 4" stroke="#793D58" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}

      {type === 'tulip' && (
        <g transform="translate(40 38)">
          <path d="M-16 -14 C-18 8 -8 18 0 18 C8 18 18 8 16 -14 C9 -6 5 -12 0 -20 C-5 -12 -9 -6 -16 -14Z" fill="#E89CB7" stroke="#C97D98" strokeWidth="1.2" />
          <path d="M-8 -16 C-8 4 -2 16 0 16 C2 16 8 4 8 -16 C4 -10 2 -14 0 -20 C-2 -14 -4 -10 -8 -16Z" fill="#FBE4EC" fillOpacity="0.55" />
        </g>
      )}

      {type === 'sunflower' && (
        <g transform="translate(40 38)">
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-17"
              rx="4.6"
              ry="10"
              transform={`rotate(${i * 30})`}
              fill={i % 2 === 0 ? '#F2C96B' : '#E2AE4B'}
            />
          ))}
          <circle r="11" fill="#6D4432" stroke="#49343D" strokeWidth="1.2" />
          <circle cx="-3" cy="-2" r="1.2" fill="#D6B887" />
          <circle cx="3" cy="-3" r="1.2" fill="#D6B887" />
          <circle cx="1" cy="3" r="1.2" fill="#D6B887" />
        </g>
      )}

      {type === 'white-daisy' && (
        <g transform="translate(40 38)">
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-15"
              rx="4.4"
              ry="10.5"
              transform={`rotate(${i * 36})`}
              fill="#FFFAF7"
              stroke="#E8D7C8"
              strokeWidth="0.9"
            />
          ))}
          <circle r="8.2" fill="#E8C268" stroke="#D6B887" strokeWidth="1.2" />
        </g>
      )}

      {type === 'lavender' && (
        <g transform="translate(40 44)">
          {[-28, -20, -12, -4, 4, 12].map((y, idx) => (
            <g key={y}>
              <ellipse
                cx={idx % 2 === 0 ? -5 : -4}
                cy={y}
                rx="5.2"
                ry="3.2"
                transform={`rotate(-28 ${idx % 2 === 0 ? -5 : -4} ${y})`}
                fill={idx % 2 === 0 ? '#B79CED' : '#9B7ED9'}
              />
              <ellipse
                cx={idx % 2 === 0 ? 5 : 4}
                cy={y - 2}
                rx="5.2"
                ry="3.2"
                transform={`rotate(28 ${idx % 2 === 0 ? 5 : 4} ${y - 2})`}
                fill={idx % 2 === 0 ? '#D2BEF6' : '#B79CED'}
              />
            </g>
          ))}
          <ellipse cx="0" cy="-35" rx="4.2" ry="6.2" fill="#C4AEF2" />
        </g>
      )}

      {type === 'peony' && (
        <g transform="translate(40 36)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={deg}
              cx="0"
              cy="-11"
              r="11"
              transform={`rotate(${deg})`}
              fill={deg % 90 === 0 ? '#F7C6D7' : '#F3B6CB'}
              fillOpacity="0.88"
            />
          ))}
          {[22, 112, 202, 292].map((deg) => (
            <circle
              key={deg}
              cx="0"
              cy="-6"
              r="8.5"
              transform={`rotate(${deg})`}
              fill="#FBE4EC"
            />
          ))}
          <circle r="6" fill="#D6B887" fillOpacity="0.85" />
        </g>
      )}

      {type === 'cherry-blossom' && (
        <g transform="translate(40 38)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 0 C-7 -8 -9 -20 -2 -22 L0 -18 L2 -22 C9 -20 7 -8 0 0Z"
              transform={`rotate(${deg})`}
              fill="#FAD6E4"
              stroke="#DC98B4"
              strokeWidth="0.9"
            />
          ))}
          <circle r="4" fill="#C97D98" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx="0"
              cy="-6.5"
              r="1.1"
              transform={`rotate(${deg})`}
              fill="#D6B887"
            />
          ))}
        </g>
      )}

      {type === 'babys-breath' && (
        <g transform="translate(40 42)">
          <path d="M0 10 L-16 -14 M0 6 L16 -16 M0 2 L-8 -26 M0 2 L10 -24" stroke="#89A481" strokeWidth="1.6" />
          {[
            [-16, -15],
            [16, -17],
            [-8, -27],
            [10, -25],
            [0, -18],
            [-18, -4],
            [17, -5],
            [0, -32],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx} ${cy})`}>
              <circle r="4.6" fill="#FFFAF7" stroke="#E8DDD2" strokeWidth="0.8" />
              <circle r="1.4" fill="#D6B887" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export function ButterflySvg({
  primary = '#F3B6CB',
  accent = '#793D58',
  className = 'w-12 h-12',
}: {
  primary?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <g className="animate-wing">
        <path
          d="M31 30 C21 10 4 14 9 30 C12 40 24 38 31 34Z"
          fill={primary}
          stroke={accent}
          strokeWidth="1.4"
        />
        <path
          d="M33 30 C43 10 60 14 55 30 C52 40 40 38 33 34Z"
          fill={primary}
          stroke={accent}
          strokeWidth="1.4"
        />
        <path
          d="M31 35 C19 39 14 54 25 54 C30 54 31 44 31 35Z"
          fill={primary}
          fillOpacity="0.8"
          stroke={accent}
          strokeWidth="1.2"
        />
        <path
          d="M33 35 C45 39 50 54 39 54 C34 54 33 44 33 35Z"
          fill={primary}
          fillOpacity="0.8"
          stroke={accent}
          strokeWidth="1.2"
        />
        <circle cx="19" cy="25" r="2.2" fill="#FFFAF7" fillOpacity="0.85" />
        <circle cx="45" cy="25" r="2.2" fill="#FFFAF7" fillOpacity="0.85" />
      </g>
      <rect x="30.5" y="21" width="3" height="24" rx="1.5" fill={accent} />
      <path d="M31 21 Q27 14 24 15" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M33 21 Q37 14 40 15" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function BloomingKeepsakeFlower({
  animateBloom = true,
  className = 'w-40 h-40',
}: {
  animateBloom?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 180" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="bloomGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF1E3" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FBE4EC" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="90" cy="90" r="82" fill="url(#bloomGlow)" />
      <g transform="translate(90 90)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
          <motion.ellipse
            key={`outer-${deg}`}
            cx="0"
            cy="-38"
            rx="18"
            ry="34"
            transform={`rotate(${deg})`}
            fill={idx % 2 === 0 ? '#F3B6CB' : '#E8DDF8'}
            fillOpacity="0.82"
            stroke="#C97D98"
            strokeWidth="1"
            initial={animateBloom ? { scale: 0.2, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 0.9 }}
            transition={{ duration: 0.9, delay: 0.1 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg, idx) => (
          <motion.ellipse
            key={`inner-${deg}`}
            cx="0"
            cy="-22"
            rx="12"
            ry="22"
            transform={`rotate(${deg})`}
            fill="#FFFAF7"
            fillOpacity="0.92"
            stroke="#D6B887"
            strokeWidth="1"
            initial={animateBloom ? { scale: 0.15, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 0.95 }}
            transition={{ duration: 0.85, delay: 0.45 + idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <motion.circle
          r="15"
          fill="#D6B887"
          stroke="#793D58"
          strokeWidth="1.4"
          initial={animateBloom ? { scale: 0 } : false}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.85, type: 'spring' }}
        />
        <circle r="6" fill="#FFF1E3" />
      </g>
    </svg>
  );
}

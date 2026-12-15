import type { CSSProperties } from 'react';
import { PETAL_PATH, PETAL_VEIN_PATH, seeded } from '../../utils/petal';

interface PetalSvgProps {
  gradientId: string;
  from: string;
  to: string;
  className?: string;
}

/** A single papery bougainvillea bract. */
export function PetalSvg({ gradientId, from, to, className = '' }: PetalSvgProps) {
  return (
    <svg
      viewBox="0 0 24 30"
      className={`h-full w-full drop-shadow-[0_3px_4px_rgba(28,38,32,0.15)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <path d={PETAL_PATH} fill={`url(#${gradientId})`} />
      <path
        d={PETAL_VEIN_PATH}
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="0.7"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

interface PetalConfig {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  flutter: number;
  opacity: number;
  blur: number;
  colors: [string, string];
}

const PETAL_COLORS: [string, string][] = [
  ['#FBD3DF', '#C95D78'],
  ['#F7C1D1', '#D9708F'],
  ['#F4A6BE', '#B8456A'],
  ['#FCE1E9', '#E07A9A'],
  ['#E3EFE6', '#6FA383'], // occasional variegated leaf
];

function makePetals(
  count: number,
  salt: number,
  opts: {
    minSize: number;
    maxSize: number;
    minDur: number;
    maxDur: number;
    blur: number;
    minOpacity: number;
    maxOpacity: number;
  },
): PetalConfig[] {
  return Array.from({ length: count }, (_, i) => {
    const r = (k: number) => seeded(i + 1, salt + k);
    const duration = opts.minDur + r(3) * (opts.maxDur - opts.minDur);
    return {
      left: 2 + r(1) * 96,
      size: opts.minSize + r(2) * (opts.maxSize - opts.minSize),
      duration,
      // Negative delay: petals are already mid-air on first paint (great for screenshots)
      delay: -r(4) * duration,
      drift: (r(5) - 0.5) * 180,
      flutter: 2.6 + r(6) * 3,
      opacity: opts.minOpacity + r(7) * (opts.maxOpacity - opts.minOpacity),
      blur: opts.blur,
      colors: PETAL_COLORS[i % 5 === 4 ? 4 : i % 4],
    };
  });
}

const BACK_PETALS = makePetals(18, 1, {
  minSize: 12,
  maxSize: 26,
  minDur: 13,
  maxDur: 23,
  blur: 0,
  minOpacity: 0.55,
  maxOpacity: 0.95,
});

const FRONT_PETALS = makePetals(4, 40, {
  minSize: 34,
  maxSize: 50,
  minDur: 17,
  maxDur: 26,
  blur: 2.5,
  minOpacity: 0.45,
  maxOpacity: 0.7,
});

interface FallingPetalsProps {
  layer?: 'back' | 'front';
  className?: string;
}

/** Bougainvillea petals tumbling down in 3D through the section. */
export function FallingPetals({ layer = 'back', className = '' }: FallingPetalsProps) {
  const petals = layer === 'back' ? BACK_PETALS : FRONT_PETALS;

  return (
    <div
      aria-hidden="true"
      className={`petal-layer pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {petals.map((petal, i) => {
        const fallStyle = {
          left: `${petal.left}%`,
          animationDuration: `${petal.duration}s`,
          animationDelay: `${petal.delay}s`,
          '--drift': `${petal.drift}px`,
          '--petal-opacity': petal.opacity,
        } as CSSProperties;

        return (
          <span
            key={`${layer}-${i}`}
            className={`petal-fall ${layer === 'back' && i >= 10 ? 'max-sm:hidden' : ''}`}
            style={fallStyle}
          >
            <span
              className="petal-flutter"
              style={{
                width: petal.size,
                height: petal.size * 1.25,
                animationDuration: `${petal.flutter}s`,
                animationDirection: i % 2 === 0 ? 'normal' : 'reverse',
                filter: petal.blur ? `blur(${petal.blur}px)` : undefined,
              }}
            >
              <PetalSvg
                gradientId={`fp-${layer}-${i}`}
                from={petal.colors[0]}
                to={petal.colors[1]}
              />
            </span>
          </span>
        );
      })}
    </div>
  );
}

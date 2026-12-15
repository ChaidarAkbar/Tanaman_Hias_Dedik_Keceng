import { useId } from 'react';

interface BougainvilleaSprigProps {
  className?: string;
  tone?: 'rose' | 'magenta';
}

const BRACT_PATH = 'M0 0C-10 -5 -13.5 -18 -3 -27Q0 -29 3 -27C13.5 -18 10 -5 0 0Z';
const LEAF_PATH = 'M0 0C8 -9.5 26 -9.5 34 0C26 9.5 8 9.5 0 0Z';

const FLOWERS = [
  { x: 168, y: 62, s: 1.15, r: -12 },
  { x: 204, y: 34, s: 0.95, r: 28 },
  { x: 140, y: 88, s: 0.92, r: 42 },
  { x: 214, y: 72, s: 0.8, r: -38 },
  { x: 126, y: 58, s: 0.74, r: 8 },
  { x: 158, y: 108, s: 0.72, r: 64 },
  { x: 94, y: 122, s: 0.78, r: -22 },
  { x: 230, y: 16, s: 0.58, r: 14 },
];

const LEAVES = [
  { x: 40, y: 203, r: -150, s: 0.85 },
  { x: 64, y: 178, r: -40, s: 1 },
  { x: 82, y: 159, r: 160, s: 0.8 },
  { x: 100, y: 140, r: -120, s: 0.85 },
  { x: 118, y: 124, r: 22, s: 0.85 },
  { x: 138, y: 106, r: -62, s: 0.7 },
  { x: 156, y: 90, r: 70, s: 0.62 },
  { x: 178, y: 70, r: -112, s: 0.58 },
];

const TONES = {
  rose: { light: '#FCD9E4', mid: '#E07A9A', deep: '#C95D78', stroke: '#9E3A5A' },
  magenta: { light: '#F8BDD0', mid: '#C95D78', deep: '#9E3A5A', stroke: '#7A2744' },
};

/** Hand-drawn SVG bougainvillea branch used as a 3D "pop-out" ornament. */
export function BougainvilleaSprig({ className = '', tone = 'rose' }: BougainvilleaSprigProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const c = TONES[tone];

  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-bract`} cx="50%" cy="100%" r="100%">
          <stop offset="0" stopColor={c.light} />
          <stop offset="0.55" stopColor={c.mid} />
          <stop offset="1" stopColor={c.deep} />
        </radialGradient>
        <linearGradient id={`${uid}-leaf`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2B593F" />
          <stop offset="1" stopColor="#6FA383" />
        </linearGradient>
        <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#1C2620" floodOpacity="0.22" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-shadow)`}>
        {/* Woody branch & twigs */}
        <path
          d="M8 236C40 200 70 170 100 140S160 80 200 50S228 20 236 10"
          stroke="#6B4F3A"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M130 113C126 96 124 78 126 60" stroke="#6B4F3A" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M182 66C194 74 204 76 214 72" stroke="#6B4F3A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M104 136C98 132 95 128 94 122" stroke="#6B4F3A" strokeWidth="1.8" strokeLinecap="round" fill="none" />

        {/* Leaves */}
        {LEAVES.map((leaf) => (
          <g key={`${leaf.x}-${leaf.y}`} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}>
            <path d={LEAF_PATH} fill={`url(#${uid}-leaf)`} />
            <path d="M2 0L31 0" stroke="#EBF1EC" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
          </g>
        ))}

        {/* Bract clusters (3 papery bracts + tiny cream florets) */}
        {FLOWERS.map((f) => (
          <g key={`${f.x}-${f.y}`} transform={`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`}>
            {[0, 120, 240].map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <path
                  d={BRACT_PATH}
                  fill={`url(#${uid}-bract)`}
                  stroke={c.stroke}
                  strokeOpacity="0.3"
                  strokeWidth="0.7"
                />
                <path d="M0 -3V-23" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="0.8" strokeLinecap="round" />
              </g>
            ))}
            {[60, 180, 300].map((angle) => (
              <circle key={angle} cx="0" cy="-3.4" r="1.7" transform={`rotate(${angle})`} fill="#FFF7EA" />
            ))}
            <circle r="1.3" fill="#F1D9A8" />
          </g>
        ))}
      </g>
    </svg>
  );
}

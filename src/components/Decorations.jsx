import { Heart } from 'lucide-react';

const LEAF = 'M0 0 C 9 -15 30 -18 40 -7 C 30 4 10 7 0 0 Z';
const LEAF_ROWS = [
  { y: 172, scale: 1 },
  { y: 140, scale: 0.95 },
  { y: 108, scale: 0.85 },
  { y: 78, scale: 0.72 },
  { y: 52, scale: 0.58 },
];

/** A hand-drawn style botanical sprig. Purely decorative. */
export function Sprig({ className = '', style }) {
  return (
    <svg
      viewBox="0 0 120 200"
      className={`sprig ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M60 198 C 57 150 63 96 60 26"
        fill="none"
        stroke="var(--sage)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {LEAF_ROWS.map(({ y, scale }) => (
        <g key={y} fill="var(--sage)" fillOpacity="0.55" stroke="var(--sage)" strokeWidth="1">
          <path d={LEAF} transform={`translate(60 ${y}) rotate(-28) scale(${scale})`} />
          <path d={LEAF} transform={`translate(60 ${y - 12}) scale(-1 1) rotate(-28) scale(${scale})`} />
        </g>
      ))}
      <circle cx="60" cy="20" r="6" fill="var(--rose)" />
      <circle cx="52" cy="30" r="4" fill="var(--rose)" fillOpacity="0.7" />
      <circle cx="68" cy="31" r="3.5" fill="var(--gold)" fillOpacity="0.8" />
    </svg>
  );
}

/** Hairline — heart — hairline. */
export function Divider({ className = '' }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <Heart size={14} fill="currentColor" strokeWidth={0} />
    </div>
  );
}

import { memo } from 'react';
import { Heart, Sparkle } from 'lucide-react';

/**
 * Slow, sparse hearts and sparkles drifting upwards behind the content.
 * Positions are derived from the index so the layout is stable between renders.
 * Hidden entirely when the visitor prefers reduced motion (see animations.css).
 */
function FloatingHearts({ count = 10, contained = false }) {
  const items = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: (i * 37 + 9) % 96,
    size: 10 + ((i * 7) % 12),
    duration: 18 + ((i * 5) % 12),
    delay: -((i * 3.7) % 24),
    sway: i % 2 === 0 ? 22 : -18,
    opacity: 0.22 + ((i * 3) % 4) * 0.06,
    sparkle: i % 4 === 3,
  }));

  return (
    <div className={`floating-hearts ${contained ? 'floating-hearts--contained' : ''}`} aria-hidden="true">
      {items.map((item) => {
        const Icon = item.sparkle ? Sparkle : Heart;
        return (
          <span
            key={item.id}
            className={`floating-hearts__item ${item.sparkle ? 'floating-hearts__item--gold' : ''}`}
            style={{
              left: `${item.left}%`,
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
              '--sway': `${item.sway}px`,
              '--heart-opacity': item.opacity,
            }}
          >
            <Icon size={item.size} fill="currentColor" strokeWidth={0} />
          </span>
        );
      })}
    </div>
  );
}

export default memo(FloatingHearts);

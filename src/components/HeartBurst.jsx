import { memo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

/**
 * A one-off burst of little hearts, used when something is revealed.
 * Position it by placing it inside a `position: relative` parent.
 */
function HeartBurst({ count = 14, spread = 110 }) {
  const pieces = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + 0.3;
    const distance = spread * (0.6 + ((i * 29) % 50) / 100);
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - spread * 0.35,
      size: 12 + ((i * 5) % 12),
      delay: (i % 5) * 0.05,
      gold: i % 3 === 0,
    };
  });

  return (
    <span className="heart-burst" aria-hidden="true">
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          className={piece.gold ? 'is-gold' : undefined}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
          animate={{ opacity: [0, 1, 1, 0], x: piece.x, y: piece.y, scale: 1 }}
          transition={{ duration: 1.6, delay: piece.delay, ease: 'easeOut' }}
        >
          <Heart size={piece.size} fill="currentColor" strokeWidth={0} />
        </motion.span>
      ))}
    </span>
  );
}

export default memo(HeartBurst);

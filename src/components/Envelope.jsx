import { Heart } from 'lucide-react';

/**
 * A paper envelope drawn in CSS. When `open` is true the flap lifts
 * and the letter slides up out of the pocket. Purely visual: the
 * element that contains it is responsible for the click and the label.
 * size: 'md' (surprise cards) | 'lg' (the final letter)
 */
export default function Envelope({ open = false, size = 'md' }) {
  return (
    <span className={`envelope envelope--${size} ${open ? 'is-open' : ''}`} aria-hidden="true">
      <span className="envelope__back" />
      <span className="envelope__letter">
        <span />
        <span />
        <span />
      </span>
      <span className="envelope__front" />
      <span className="envelope__flap" />
      <span className="envelope__seal">
        <Heart size={size === 'lg' ? 20 : 13} fill="currentColor" strokeWidth={0} />
      </span>
    </span>
  );
}

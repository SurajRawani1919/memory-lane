import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { asset } from '../utils/content';

/**
 * An <img> that lazy-loads and never shows a broken-image icon:
 * if the file is missing (or no path was given) a gentle
 * "photo coming soon" panel is shown in its place.
 */
export default function SmartImage({ src, alt, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={`${alt} (photo not added yet)`}>
        <ImageOff size={26} strokeWidth={1.5} aria-hidden="true" />
        <span>Photo coming soon</span>
      </div>
    );
  }

  return (
    <img
      src={asset(src)}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

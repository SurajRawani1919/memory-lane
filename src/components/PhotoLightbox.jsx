import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Modal from './Modal';
import SmartImage from './SmartImage';

/**
 * Full-screen photo viewer.
 * Close with the X button, the Escape key, or a click outside the photo.
 * Move between photos with the arrow buttons or the ← → keys.
 */
export default function PhotoLightbox({ items, index, onChange, onClose }) {
  const memory = items[index];
  const hasSiblings = items.length > 1;
  const goPrevious = () => onChange((index - 1 + items.length) % items.length);
  const goNext = () => onChange((index + 1) % items.length);

  useEffect(() => {
    if (!hasSiblings) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [hasSiblings, index, items.length, onChange]);

  if (!memory) return null;

  return (
    <Modal onClose={onClose} labelledBy="lightbox-caption" className="lightbox">
      <button type="button" className="icon-button lightbox__close" aria-label="Close photo" onClick={onClose}>
        <X size={20} aria-hidden="true" />
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.figure
          key={memory.id}
          className="lightbox__figure"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="lightbox__photo">
            <SmartImage src={memory.image} alt={memory.caption} eager />
          </div>
          <figcaption className="lightbox__info">
            <p className="lightbox__meta">
              <span>{memory.category}</span>
              <span>{memory.date}</span>
            </p>
            <h2 id="lightbox-caption" className="lightbox__caption hand">
              {memory.caption}
            </h2>
            {memory.description && <p className="lightbox__description">{memory.description}</p>}
          </figcaption>
        </motion.figure>
      </AnimatePresence>

      {hasSiblings && (
        <div className="lightbox__controls">
          <button type="button" className="icon-button" aria-label="Previous photo" onClick={goPrevious}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <p aria-live="polite">
            <span className="visually-hidden">Photo </span>
            {index + 1} <span aria-hidden="true">/</span>
            <span className="visually-hidden"> of </span> {items.length}
          </p>
          <button type="button" className="icon-button" aria-label="Next photo" data-autofocus onClick={goNext}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}
    </Modal>
  );
}

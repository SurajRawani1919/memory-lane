import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Plus } from 'lucide-react';
import { personalize } from '../utils/content';

/** A note that opens to reveal its full message. */
export default function AppreciationCard({ item, number, open, onToggle }) {
  const panelId = `appreciation-${item.id}`;

  return (
    <article className={`appreciation-card ${open ? 'is-open' : ''}`}>
      <h2 className="appreciation-card__heading">
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
          <span className="appreciation-card__number" aria-hidden="true">
            {String(number).padStart(2, '0')}
          </span>
          <span className="appreciation-card__title">{personalize(item.heading)}</span>
          <span className="appreciation-card__icon" aria-hidden="true">
            <Plus size={18} />
          </span>
        </button>
      </h2>
      <p className="appreciation-card__short">{personalize(item.short)}</p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="appreciation-card__panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="appreciation-card__message">
              {item.full.map((paragraph) => (
                <p key={paragraph}>{personalize(paragraph)}</p>
              ))}
              <motion.span
                className="appreciation-card__heart"
                aria-hidden="true"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 14 }}
              >
                <Heart size={20} fill="currentColor" strokeWidth={0} />
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

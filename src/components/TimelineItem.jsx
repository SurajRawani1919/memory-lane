import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';
import SmartImage from './SmartImage';

const COLLAPSED_HEIGHT = 84; // about three lines of text
const LONG_TEXT = 130; // only offer "Read more" when there is more to read

export default function TimelineItem({ entry }) {
  const [expanded, setExpanded] = useState(false);
  const canExpand = entry.description.length > LONG_TEXT;
  const textId = `timeline-text-${entry.id}`;

  return (
    <Reveal as="li" className="timeline-item">
      <p className="timeline-item__date">{entry.date}</p>

      <article className="timeline-card">
        {entry.image && (
          <div className="timeline-card__photo">
            <SmartImage src={entry.image} alt={entry.title} />
          </div>
        )}
        <div className="timeline-card__body">
          {entry.category && <p className="eyebrow">{entry.category}</p>}
          <h2 className="timeline-card__title">{entry.title}</h2>

          <motion.div
            id={textId}
            className={`timeline-card__text ${canExpand && !expanded ? 'is-clamped' : ''}`}
            initial={false}
            animate={{ height: !canExpand || expanded ? 'auto' : COLLAPSED_HEIGHT }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{entry.description}</p>
          </motion.div>

          {canExpand && (
            <button
              type="button"
              className="timeline-card__toggle"
              aria-expanded={expanded}
              aria-controls={textId}
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? 'Show less' : 'Read the whole memory'}
              <ChevronDown size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </Reveal>
  );
}

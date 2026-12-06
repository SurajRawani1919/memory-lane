import { Expand } from 'lucide-react';
import SmartImage from './SmartImage';
import { Sprig } from './Decorations';

/** The large "featured memory" at the top of the gallery. */
export default function MemoryCard({ memory, onOpen }) {
  return (
    <article className="featured-memory">
      <Sprig className="featured-memory__sprig" />
      <button
        type="button"
        className="featured-memory__photo"
        onClick={onOpen}
        aria-label={`Open photo: ${memory.caption}`}
      >
        <span className="polaroid__tape" aria-hidden="true" />
        <SmartImage src={memory.image} alt={memory.caption} eager />
        <span className="featured-memory__expand" aria-hidden="true">
          <Expand size={16} />
        </span>
      </button>
      <div className="featured-memory__text">
        <p className="eyebrow">Featured memory · {memory.date}</p>
        <h2 className="featured-memory__caption">{memory.caption}</h2>
        <p className="lead">{memory.description}</p>
        <p className="featured-memory__category">{memory.category}</p>
      </div>
    </article>
  );
}

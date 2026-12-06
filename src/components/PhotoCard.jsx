import SmartImage from './SmartImage';

/**
 * A Polaroid-style photo: white frame, handwritten caption, small date.
 * With `onOpen` it is a button that opens the lightbox; without, a static figure.
 */
export default function PhotoCard({ memory, tilt = 0, tape = false, onOpen, className = '' }) {
  const interactive = typeof onOpen === 'function';
  const Tag = interactive ? 'button' : 'div';
  const props = interactive
    ? { type: 'button', onClick: onOpen, 'aria-label': `Open photo: ${memory.caption}` }
    : {};

  return (
    <Tag
      className={`polaroid ${interactive ? 'polaroid--interactive' : ''} ${className}`}
      style={{ '--tilt': `${tilt}deg` }}
      {...props}
    >
      {tape && <span className="polaroid__tape" aria-hidden="true" />}
      <span className="polaroid__photo">
        <SmartImage src={memory.image} alt={memory.caption} />
      </span>
      <span className="polaroid__caption hand">{memory.caption}</span>
      <span className="polaroid__meta">
        <span>{memory.category}</span>
        <span>{memory.date}</span>
      </span>
    </Tag>
  );
}

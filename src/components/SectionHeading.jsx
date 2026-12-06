import { Divider } from './Decorations';

/**
 * Centred heading block used at the top of every page and section.
 * `as` controls the heading level ('h1' for page titles, 'h2' for sections).
 */
export default function SectionHeading({ eyebrow, title, subtitle, as: Tag = 'h1', id }) {
  return (
    <header className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id}>{title}</Tag>
      {subtitle && <p className="section-heading__subtitle lead">{subtitle}</p>}
      <Divider />
    </header>
  );
}

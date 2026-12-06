import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { navigation } from '../data/navigation';

/** "Next chapter" link at the foot of a page, following the navigation order. */
export default function ChapterLink() {
  const { pathname } = useLocation();
  const index = navigation.findIndex((item) => item.path === pathname);
  const next = navigation[index + 1];
  if (index === -1 || !next) return null;

  return (
    <nav className="chapter-link" aria-label="Next chapter">
      <span className="eyebrow">Turn the page</span>
      <Link to={next.path} className="chapter-link__title">
        {next.title}
        <ArrowRight size={22} strokeWidth={1.5} aria-hidden="true" />
      </Link>
    </nav>
  );
}

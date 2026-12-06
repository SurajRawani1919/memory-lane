import { Heart } from 'lucide-react';

/** Friendly panel shown when a data file has no entries yet. */
export default function EmptyState({ icon: Icon = Heart, title, children }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon" aria-hidden="true">
        <Icon size={26} strokeWidth={1.5} />
      </span>
      <h2 className="empty-state__title" style={{ fontSize: '1.75rem' }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

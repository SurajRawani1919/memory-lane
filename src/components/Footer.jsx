import { BookHeart } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { personalize } from '../utils/content';
import Button from './Button';

export default function Footer({ onReturnToCover }) {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__note hand">{personalize(siteConfig.welcome.footnote)}</p>
        <p className="footer__meta">
          {siteConfig.title} · made for {siteConfig.recipientName} by {siteConfig.senderName}
        </p>
        <Button variant="ghost" onClick={onReturnToCover}>
          <BookHeart size={16} aria-hidden="true" />
          Close the book and return to the cover
        </Button>
      </div>
    </footer>
  );
}

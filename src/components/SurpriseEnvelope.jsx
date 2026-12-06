import { MailOpen } from 'lucide-react';
import Envelope from './Envelope';
import { personalize } from '../utils/content';

/** One sealed envelope on the Surprises page. */
export default function SurpriseEnvelope({ surprise, opened, opening, onOpen }) {
  return (
    <button
      type="button"
      className={`surprise-card ${opened ? 'is-opened' : ''}`}
      onClick={onOpen}
      aria-haspopup="dialog"
    >
      <Envelope open={opened || opening} />
      <span className="surprise-card__title">{personalize(surprise.title)}</span>
      <span className="surprise-card__invitation hand">{personalize(surprise.invitation)}</span>
      <span className="surprise-card__status">
        {opened ? (
          <>
            <MailOpen size={14} aria-hidden="true" /> Opened · read again
          </>
        ) : (
          'Tap to open'
        )}
      </span>
    </button>
  );
}

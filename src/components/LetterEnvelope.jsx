import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import Button from './Button';
import Envelope from './Envelope';
import { Sprig } from './Decorations';
import { siteConfig } from '../data/siteConfig';

/** The sealed envelope shown before the final letter is opened. */
export default function LetterEnvelope({ opening, onOpen }) {
  return (
    <motion.div
      className="letter-envelope"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="letter-envelope__stage">
        <Sprig className="letter-envelope__sprig letter-envelope__sprig--left sway" style={{ '--rest': '-18deg' }} />
        <Sprig className="letter-envelope__sprig letter-envelope__sprig--right sway" style={{ '--rest': '16deg' }} />
        <Envelope size="lg" open={opening} />
      </div>
      <p className="letter-envelope__address hand">For {siteConfig.recipientName}</p>
      <Button size="large" onClick={onOpen} disabled={opening}>
        <Mail size={18} aria-hidden="true" />
        Open Your Letter
      </Button>
    </motion.div>
  );
}

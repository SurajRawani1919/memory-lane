import { motion } from 'framer-motion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

/** Wraps every routed page: sets the tab title and plays the page-turn transition. */
export default function Page({ title, className = '', children }) {
  useDocumentTitle(title);

  return (
    <motion.div
      className={`page ${className}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

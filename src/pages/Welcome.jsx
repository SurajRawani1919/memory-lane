import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import Button from '../components/Button';
import FloatingHearts from '../components/FloatingHearts';
import { Divider, Sprig } from '../components/Decorations';
import { siteConfig } from '../data/siteConfig';
import { personalize } from '../utils/content';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.25 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

/** The full-screen cover of the memory book: the first thing the recipient sees. */
export default function Welcome({ onOpen }) {
  const { welcome, theme } = siteConfig;

  return (
    <motion.section
      className="welcome"
      aria-labelledby="welcome-heading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -48 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="welcome__inner">
      {theme.floatingHearts && <FloatingHearts contained count={12} />}
      <div className="welcome__frame" aria-hidden="true" />
      <Sprig className="welcome__sprig welcome__sprig--top sway" style={{ '--rest': '128deg' }} />
      <Sprig className="welcome__sprig welcome__sprig--bottom sway" style={{ '--rest': '-52deg' }} />

      <motion.div className="welcome__content" variants={container} initial="hidden" animate="show">
        <motion.p className="eyebrow" variants={item}>
          {personalize(welcome.eyebrow)}
        </motion.p>
        <motion.h1 id="welcome-heading" variants={item}>
          {personalize(welcome.heading)}
        </motion.h1>
        <motion.p className="welcome__supporting" variants={item}>
          {personalize(welcome.supporting)}
        </motion.p>
        <motion.div variants={item}>
          <Divider />
        </motion.div>
        <motion.p className="welcome__greeting hand" variants={item}>
          {personalize(welcome.greeting)}
        </motion.p>
        <motion.p className="welcome__description" variants={item}>
          {personalize(welcome.description)}
        </motion.p>
        <motion.div variants={item}>
          <Button size="large" onClick={onOpen}>
            <BookOpen size={18} aria-hidden="true" />
            {personalize(welcome.buttonLabel)}
          </Button>
        </motion.div>
        <motion.p className="welcome__footnote hand" variants={item}>
          {personalize(welcome.footnote)}
        </motion.p>
      </motion.div>
      </div>
    </motion.section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Page from '../components/Page';
import SectionHeading from '../components/SectionHeading';
import LetterEnvelope from '../components/LetterEnvelope';
import Button from '../components/Button';
import HeartBurst from '../components/HeartBurst';
import FloatingHearts from '../components/FloatingHearts';
import { Sprig } from '../components/Decorations';
import { letter } from '../data/letter';
import { personalize } from '../utils/content';

const OPENING_TIME = 1500; // ms: flap lifts, then the letter slides out

const page = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.45, delayChildren: 0.5 },
  },
};

const line = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
};

export default function FinalLetter() {
  const [stage, setStage] = useState('sealed'); // 'sealed' → 'opening' → 'open'
  const timer = useRef(null);
  const letterRef = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (stage === 'open') letterRef.current?.focus({ preventScroll: true });
  }, [stage]);

  const open = () => {
    setStage('opening');
    timer.current = setTimeout(() => setStage('open'), OPENING_TIME);
  };

  return (
    <Page title="A Letter From My Heart" className="letter-page">
      <FloatingHearts contained count={8} />
      <div className="container container--narrow">
        <SectionHeading
          eyebrow="The last chapter"
          title="A Letter From My Heart"
          subtitle="Some things are easier to write than say."
        />

        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            <LetterEnvelope key="envelope" opening={stage === 'opening'} onOpen={open} />
          ) : (
            <motion.div key="letter" initial="hidden" animate="show" exit={{ opacity: 0 }} variants={page}>
              <article className="letter-paper" ref={letterRef} tabIndex={-1} aria-label="Your letter">
                <HeartBurst count={16} spread={160} />
                <Sprig className="letter-paper__sprig" />
                <motion.p className="letter-paper__greeting" variants={line}>
                  {personalize(letter.greeting)}
                </motion.p>
                {letter.paragraphs.map((paragraph) => (
                  <motion.p key={paragraph} variants={line}>
                    {personalize(paragraph)}
                  </motion.p>
                ))}
                <motion.p className="letter-paper__signoff" variants={line}>
                  {personalize(letter.signOff)}
                  <span className="letter-paper__signature">{personalize(letter.signature)}</span>
                </motion.p>
              </article>

              <motion.div className="letter-closing" variants={line}>
                {letter.closing && <p className="lead">{personalize(letter.closing)}</p>}
                <div className="button-row">
                  <Button to="/memories" size="large">
                    Read Our Memories Again
                    <ArrowRight size={18} aria-hidden="true" />
                  </Button>
                  <Button variant="ghost" onClick={() => setStage('sealed')}>
                    Fold the letter away
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Page>
  );
}

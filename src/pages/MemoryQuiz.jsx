import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Heart, Puzzle, RotateCcw, X } from 'lucide-react';
import Page from '../components/Page';
import SectionHeading from '../components/SectionHeading';
import ProgressIndicator from '../components/ProgressIndicator';
import Button from '../components/Button';
import HeartBurst from '../components/HeartBurst';
import EmptyState from '../components/EmptyState';
import ChapterLink from '../components/ChapterLink';
import { quizQuestions, quizResults } from '../data/quizQuestions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { personalize } from '../utils/content';

const FRESH = { index: 0, answers: {}, finished: false };
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** Makes saved progress safe to use even if the questions were edited since. */
function sanitize(saved) {
  const source = saved && typeof saved === 'object' ? saved : FRESH;
  const answers = {};
  for (const question of quizQuestions) {
    const choice = source.answers?.[question.id];
    if (Number.isInteger(choice) && choice >= 0 && choice < question.options.length) {
      answers[question.id] = choice;
    }
  }
  const allAnswered = quizQuestions.every((question) => question.id in answers);
  const lastIndex = Math.max(quizQuestions.length - 1, 0);
  const index = Number.isInteger(source.index) ? Math.min(Math.max(source.index, 0), lastIndex) : 0;
  return { index, answers, finished: Boolean(source.finished) && allAnswered };
}

export default function MemoryQuiz() {
  const [saved, setSaved] = useLocalStorage('quiz', FRESH);
  const { index, answers, finished } = useMemo(() => sanitize(saved), [saved]);

  const total = quizQuestions.length;
  const question = quizQuestions[index];
  const score = quizQuestions.filter((item) => answers[item.id] === item.correctIndex).length;

  const update = (patch) => setSaved({ index, answers, finished, ...patch });
  const restart = () => setSaved(FRESH);

  let body;

  if (total === 0) {
    body = (
      <EmptyState icon={Puzzle} title="The quiz has no questions yet">
        <p>
          Add five to ten questions to <code>src/data/quizQuestions.js</code> to play.
        </p>
      </EmptyState>
    );
  } else if (finished) {
    const percent = Math.round((score / total) * 100);
    const result = quizResults.find((entry) => percent >= entry.minPercent) ?? quizResults[quizResults.length - 1];

    body = (
      <motion.div
        key="result"
        className="quiz-card quiz-result"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeartBurst count={18} spread={150} />
        <p className="eyebrow">Your result</p>
        <p className="quiz-result__score" aria-label={`${score} out of ${total} correct`}>
          <strong>{score}</strong>
          <span aria-hidden="true"> / {total}</span>
        </p>
        <p className="quiz-result__hearts" aria-hidden="true">
          {quizQuestions.map((item, i) => (
            <motion.span
              key={item.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 300, damping: 14 }}
            >
              <Heart size={22} fill={i < score ? 'currentColor' : 'none'} strokeWidth={1.5} />
            </motion.span>
          ))}
        </p>
        <p className="quiz-result__summary">
          {score} of {total} memories remembered · {percent}%
        </p>
        {result && (
          <>
            <h2>{personalize(result.title)}</h2>
            <p className="lead">{personalize(result.message)}</p>
          </>
        )}
        <div className="button-row">
          <Button variant="secondary" onClick={restart}>
            <RotateCcw size={16} aria-hidden="true" />
            Play Again
          </Button>
          <Button to="/appreciation">
            Continue
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </motion.div>
    );
  } else {
    const chosen = answers[question.id];
    const answered = chosen !== undefined;
    const isCorrect = chosen === question.correctIndex;
    const isLast = index === total - 1;

    body = (
      <div className="quiz-card">
        <ProgressIndicator current={index + 1} total={total} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="quiz-card__question">{personalize(question.question)}</h2>

            <ul className="quiz-options">
              {question.options.map((option, i) => {
                const state = !answered
                  ? ''
                  : i === question.correctIndex
                    ? 'is-correct'
                    : i === chosen
                      ? 'is-wrong'
                      : 'is-muted';
                return (
                  <li key={option}>
                    <motion.button
                      type="button"
                      className={`quiz-option ${state}`}
                      disabled={answered}
                      aria-pressed={i === chosen}
                      onClick={() => update({ answers: { ...answers, [question.id]: i } })}
                      whileTap={answered ? undefined : { scale: 0.98 }}
                      animate={answered && i === chosen ? { scale: [1, 1.03, 1] } : { scale: 1 }}
                      transition={{ duration: 0.35 }}
                    >
                      <span className="quiz-option__letter" aria-hidden="true">
                        {state === 'is-correct' ? (
                          <Check size={16} />
                        ) : state === 'is-wrong' ? (
                          <X size={16} />
                        ) : (
                          LETTERS[i]
                        )}
                      </span>
                      <span>{personalize(option)}</span>
                      {answered && i === question.correctIndex && (
                        <span className="visually-hidden"> (correct answer)</span>
                      )}
                    </motion.button>
                  </li>
                );
              })}
            </ul>

            <div className="quiz-feedback" aria-live="polite">
              {answered && (
                <motion.div
                  className={`quiz-feedback__note ${isCorrect ? 'is-correct' : ''}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="hand">
                    {isCorrect
                      ? 'Yes — you remembered!'
                      : `Not quite — it was “${personalize(question.options[question.correctIndex])}”.`}
                  </p>
                  {question.explanation && <p>{personalize(question.explanation)}</p>}
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="quiz-card__nav">
          <Button variant="ghost" disabled={index === 0} onClick={() => update({ index: index - 1 })}>
            <ArrowLeft size={16} aria-hidden="true" />
            Previous
          </Button>
          <Button
            disabled={!answered}
            onClick={() => update(isLast ? { finished: true } : { index: index + 1 })}
          >
            {isLast ? 'See Our Result' : 'Next'}
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Page title="How Well Do We Remember?">
      <div className="container container--narrow">
        <SectionHeading
          eyebrow="Chapter three"
          title="How Well Do We Remember?"
          subtitle="Let's revisit some moments and see how many memories we can recall."
        />
        {body}
        <ChapterLink />
      </div>
    </Page>
  );
}

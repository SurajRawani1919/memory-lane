// ─────────────────────────────────────────────────────────────
//  MEMORY QUIZ — 5 to 10 questions work best.
//
//  These are PLACEHOLDERS. Rewrite each question, its four options
//  and the correct answer so they match your real shared memories.
//
//  id           unique, any text
//  question     the question
//  options      exactly four answers
//  correctIndex position of the right answer: 0 = first … 3 = fourth
//  explanation  optional note shown after answering ('' to hide)
// ─────────────────────────────────────────────────────────────

export const quizQuestions = [
  {
    id: 'q1',
    question: 'Which family occasion do we remember most fondly?',
    options: ['A birthday celebration', 'A festival at home', 'A family trip', 'A quiet Sunday together'],
    correctIndex: 0,
    explanation: 'Placeholder — add a line about why this occasion was so special.',
  },
  {
    id: 'q2',
    question: 'Which photograph captures a special moment?',
    options: ['The one in the garden', 'The one at the dinner table', 'The one from our trip', 'The one nobody was ready for'],
    correctIndex: 3,
    explanation: 'Placeholder — say which photograph you mean and what was happening.',
  },
  {
    id: 'q3',
    question: 'What is one of our favorite shared traditions?',
    options: ['Cooking together', 'Evening walks', 'Watching old films', 'Sunday morning tea'],
    correctIndex: 1,
    explanation: 'Placeholder — describe the tradition in a sentence.',
  },
  {
    id: 'q4',
    question: 'Which place holds a special memory?',
    options: ['Our home', "A grandparent's house", 'A favorite holiday spot', 'The old neighborhood'],
    correctIndex: 0,
    explanation: 'Placeholder — tell the memory that belongs to this place.',
  },
  {
    id: 'q5',
    question: 'What is something that always makes us smile?',
    options: ['An old family joke', 'A favorite song', 'A dish only you can make', 'Looking at old photographs'],
    correctIndex: 2,
    explanation: 'Placeholder — add the little detail that makes it funny or sweet.',
  },
];

// Result messages. The first entry whose `minPercent` is reached is shown.
// Keep the list ordered from highest to lowest.
export const quizResults = [
  {
    minPercent: 80,
    title: 'You remember it all!',
    message: 'Every one of these moments lives in your heart just as it does in mine, {recipient}.',
  },
  {
    minPercent: 50,
    title: 'So many memories, kept safe',
    message: 'A few details may have blurred, but the feeling of those days never did.',
  },
  {
    minPercent: 0,
    title: 'Time to make new memories',
    message: 'The answers matter far less than the moments themselves — and we have so many more to come.',
  },
];

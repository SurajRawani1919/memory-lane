// The chapters of the memory book, in reading order.
// `label` is the navigation text, `title` and `blurb` appear on the Home page.

export const navigation = [
  { path: '/', label: 'Home', title: 'Home' },
  {
    path: '/memories',
    label: 'Memories',
    title: 'Our Beautiful Memories',
    blurb: 'Photographs of the moments I wish I could relive a thousand times.',
    icon: 'camera',
  },
  {
    path: '/journey',
    label: 'Our Journey',
    title: 'Our Journey Together',
    blurb: 'The little moments, in order, that became a beautiful story.',
    icon: 'journey',
  },
  {
    path: '/quiz',
    label: 'Memory Quiz',
    title: 'How Well Do We Remember?',
    blurb: 'A few gentle questions about the days we shared.',
    icon: 'quiz',
  },
  {
    path: '/appreciation',
    label: 'Appreciation',
    title: "Things I Don't Say Enough",
    blurb: 'The thank-yous that deserve to be said out loud.',
    icon: 'heart',
  },
  {
    path: '/surprises',
    label: 'Surprises',
    title: 'A Few Little Surprises',
    blurb: 'Sealed envelopes, each hiding a small note for you.',
    icon: 'gift',
  },
  {
    path: '/letter',
    label: 'My Letter',
    title: 'A Letter From My Heart',
    blurb: 'Some things are easier to write than say.',
    icon: 'letter',
  },
];

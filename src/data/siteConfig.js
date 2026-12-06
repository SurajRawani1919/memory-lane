// ─────────────────────────────────────────────────────────────
//  SITE CONFIG — start here.
//  Everything personal about this gift is edited in /src/data.
//  You never need to touch a React component to personalise it.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  // Shown in the navigation bar and the browser tab.
  title: 'Memory Lane',
  tagline: 'Our Special Moments',

  // Who is this gift for? Used in greetings and in the letter.
  recipientName: 'Mom', // e.g. "Mom", "Dad", "Papa", "Amma"
  recipientRelationship: 'mother', // "mother" or "father" (used for image alt text only)

  // Who is it from? Used in the letter signature and the footer.
  senderName: 'Your Name',

  // The full-screen cover the recipient sees first.
  // {recipient} and {sender} are replaced automatically, here and in every data file.
  welcome: {
    eyebrow: 'A little gift made with love',
    heading: 'A Thousand Little Moments',
    supporting: 'Some memories never fade. Some moments stay in our hearts forever.',
    greeting: 'Dear {recipient},',
    description:
      'I created this little space just for you, filled with memories, love, and moments that mean more than words can express.',
    buttonLabel: 'Open Your Memories',
    footnote: 'Made with all my love ❤️',
  },

  // The Home page (the "contents page" of the memory book).
  home: {
    eyebrow: 'For {recipient}, with love',
    heading: 'A Thousand Little Moments,\nA Lifetime of Love', // \n starts a new line
    intro:
      'This is our memory book. Turn the pages slowly — there are photographs to revisit, a few surprises to find, and a letter waiting for you at the very end.',
    note: 'Thank you for every little moment.',
  },

  theme: {
    // Soft hearts drifting in the background. Set to false to turn them off.
    floatingHearts: true,
    // Show the cover again each time the site is opened in a new tab or session.
    showCoverEverySession: true,
  },

  // Optional background music. Off by default and never autoplays:
  // the recipient must press the music button to start it.
  // To use it: put an audio file at public/audio/our-song.mp3 and set enabled to true.
  music: {
    enabled: false,
    src: 'audio/our-song.mp3',
    label: 'our song',
  },
};

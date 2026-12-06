// ─────────────────────────────────────────────────────────────
//  SURPRISES — sealed envelopes with hidden notes (4 to 6 is ideal).
//
//  id          unique, any text. Opened envelopes are remembered by id,
//              so give a new id to any envelope you want sealed again.
//  title       short label on the envelope
//  invitation  the line that invites the recipient to open it
//  message     the hidden note
// ─────────────────────────────────────────────────────────────

export const surpriseMessages = [
  {
    id: 'smile',
    title: 'For a rainy day',
    invitation: 'Open when you need a smile.',
    message:
      'Somewhere out there, someone is smiling right now because of something you once did for them. Most days, that someone is me.',
  },
  {
    id: 'special',
    title: 'A little reminder',
    invitation: 'A little reminder of how special you are.',
    message:
      'You make every room warmer just by walking into it. Please never forget how much you matter — to all of us, and especially to me.',
  },
  {
    id: 'unsaid',
    title: 'Words I held on to',
    invitation: 'Something I always wanted to say.',
    message:
      'I am proud to be your child. I do not say it nearly enough, so here it is in writing, where you can read it as often as you like.',
  },
  {
    id: 'thanks',
    title: 'From my heart',
    invitation: 'A small thank-you from my heart.',
    message:
      'Thank you for the thousand little things nobody ever thanked you for. I noticed them. I remember them. They made me who I am.',
  },
  {
    id: 'promise',
    title: 'A promise',
    invitation: 'Open when you are thinking of me.',
    message:
      'However far I go and however busy life becomes, I will always find my way back to you. That is a promise.',
  },
];

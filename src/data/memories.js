// ─────────────────────────────────────────────────────────────
//  MEMORIES — the photo gallery.
//
//  Every entry below is a PLACEHOLDER. Replace the image, caption,
//  date and description with your real memories (see PHOTO_GUIDE.md).
//
//  id          unique, any text
//  image       path inside /public, e.g. 'images/memories/beach-day.jpg'
//  caption     short handwritten-style line under the photo
//  date        free text: '2014', 'Summer 2019', '12 March 2008' …
//  description a sentence or two, shown when the photo is opened
//  category    used for the filter buttons (invent your own freely)
//  featured    true on ONE entry to show it large at the top
//
//  To start with an empty gallery, export an empty list:  export const memories = [];
// ─────────────────────────────────────────────────────────────

export const memories = [
  {
    id: 'featured',
    image: 'images/family/featured-family.svg',
    caption: 'The one I keep coming back to',
    date: 'Add the date',
    description:
      'Placeholder — choose the one photograph that means the most and write here why it matters to you.',
    category: 'Family Moments',
    featured: true,
  },
  {
    id: 'memory-01',
    image: 'images/memories/memory-01.svg',
    caption: 'All of us, together',
    date: 'Add the date',
    description: 'Placeholder — describe who is in this photograph and what was happening that day.',
    category: 'Family Moments',
  },
  {
    id: 'memory-02',
    image: 'images/memories/memory-02.svg',
    caption: 'A day worth celebrating',
    date: 'Add the date',
    description: 'Placeholder — a birthday, an anniversary, good news? Tell the story of this celebration.',
    category: 'Celebrations',
  },
  {
    id: 'memory-03',
    image: 'images/memories/memory-03.svg',
    caption: 'Lights, sweets and laughter',
    date: 'Add the date',
    description: 'Placeholder — which festival was this, and what do you remember most about it?',
    category: 'Festivals',
  },
  {
    id: 'memory-04',
    image: 'images/memories/memory-04.svg',
    caption: 'When I was little',
    date: 'Add the date',
    description: 'Placeholder — a childhood photograph and the memory that comes with it.',
    category: 'Childhood',
  },
  {
    id: 'memory-05',
    image: 'images/memories/memory-05.svg',
    caption: 'Just an ordinary day',
    date: 'Add the date',
    description: 'Placeholder — the small everyday moments are often the ones we miss the most.',
    category: 'Everyday Happiness',
  },
  {
    id: 'memory-06',
    image: 'images/memories/memory-06.svg',
    caption: 'A day we still talk about',
    date: 'Add the date',
    description: 'Placeholder — what made this day so special?',
    category: 'Special Days',
  },
  {
    id: 'memory-07',
    image: 'images/memories/memory-07.svg',
    caption: 'Smiles all around',
    date: 'Add the date',
    description: 'Placeholder — add a few words about this moment.',
    category: 'Family Moments',
  },
  {
    id: 'memory-08',
    image: 'images/memories/memory-08.svg',
    caption: 'One more for the album',
    date: 'Add the date',
    description: 'Placeholder — add a few words about this moment.',
    category: 'Everyday Happiness',
  },
];

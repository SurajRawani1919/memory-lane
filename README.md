# Memory Lane – Our Special Moments ❤️

*A Thousand Little Moments, A Lifetime of Love*

A personal digital memory book made as a gift for a parent. It opens on a cover page, then leads through six chapters: a Polaroid photo album, a timeline of your journey together, a memory quiz, notes of appreciation, sealed surprise envelopes, and a final handwritten-style letter.

Everything personal — names, photos, captions, questions, messages, the letter — is edited in plain data files. You never need to change a React component.

> **Before you share it:** every photo, date, caption and quiz answer that ships with this project is a clearly labelled placeholder. Replace them with your own.

---

## Technology

| | |
|---|---|
| Framework | React 19 + Vite |
| Routing | React Router (hash routing, so it works on any static host) |
| Animation | Framer Motion (respects "reduce motion" settings) |
| Icons | lucide-react |
| Styling | Plain CSS with design tokens in `src/styles/variables.css` |
| Storage | `localStorage` for quiz progress and opened surprises. No backend. |

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # install dependencies (once)
npm run dev      # start the development site at http://localhost:5173
npm run build    # create the production site in /dist
npm run preview  # preview the production build locally
```

## Make it yours — a five-minute checklist

1. **Names** → `src/data/siteConfig.js`
2. **Photos** → `public/images/` + `src/data/memories.js` (see [PHOTO_GUIDE.md](PHOTO_GUIDE.md))
3. **Timeline** → `src/data/timeline.js`
4. **Quiz** → `src/data/quizQuestions.js`
5. **Appreciation notes** → `src/data/appreciationMessages.js`
6. **Surprise envelopes** → `src/data/surpriseMessages.js`
7. **The letter** → `src/data/letter.js`

Each file begins with a comment explaining every field.

### Personalise the recipient's name

Open `src/data/siteConfig.js`:

```js
recipientName: 'Mom',        // → 'Dad', 'Papa', 'Amma' …
senderName: 'Your Name',     // → your name
```

Anywhere a data file contains `{recipient}` or `{sender}`, these names are filled in automatically — on the cover, in the quiz result, and in the letter.

The same file holds the cover text (`welcome`), the Home page text (`home`), and a few switches (`theme`).

### Replace the family photographs

Short version: put your photos in `public/images/memories/`, then point each entry in `src/data/memories.js` at its file. The full walkthrough, including sizes and naming, is in **[PHOTO_GUIDE.md](PHOTO_GUIDE.md)**.

### Edit memories

`src/data/memories.js` — one entry per photo:

```js
{
  id: 'beach-2015',
  image: 'images/memories/beach-2015.jpg',
  caption: 'Our first trip to the sea',
  date: 'Summer 2015',
  description: 'You taught me to float that afternoon.',
  category: 'Family Moments',
  featured: false,          // true on ONE entry shows it large at the top
}
```

Categories are free text: the filter buttons are built from whatever categories you use. The first four non-featured photos also appear on the Home page.

### Change the appreciation messages

`src/data/appreciationMessages.js` — each card has a `heading`, a `short` line (always visible) and a `full` message (a list of paragraphs revealed when the card is opened). Add or remove cards freely.

### Customise the final letter

`src/data/letter.js`:

```js
greeting: 'Dear {recipient},',
paragraphs: ['First paragraph…', 'Second paragraph…'],
signOff: 'With all my love,',
signature: '{sender} ❤️',
closing: 'A short line shown under the letter.',
```

### Other things you can change

- **Quiz** — 5 to 10 questions with four options each; `correctIndex` is the position of the right answer (0 = first). Result messages are in the same file.
- **Surprises** — opened envelopes are remembered by `id`. Give an envelope a new `id` if you want it sealed again for the recipient.
- **Background music** — off by default. Put a file at `public/audio/our-song.mp3` and set `music.enabled: true` in `siteConfig.js`. A small music button appears; it never plays on its own.
- **Colours and fonts** — `src/styles/variables.css`.
- **Floating hearts** — `theme.floatingHearts` in `siteConfig.js`.
- **Chapter names** — `src/data/navigation.js`.

## Project structure

```
public/
  images/memories/     gallery photos
  images/family/       featured photo + timeline photos
src/
  data/                ← all personal content lives here
  pages/               Welcome (cover), Home, Memories, Timeline, MemoryQuiz,
                       Appreciation, Surprises, FinalLetter
  components/          Navbar, PhotoCard, PhotoLightbox, TimelineItem, Envelope, …
  hooks/               useLocalStorage, useScrollProgress, useDocumentTitle
  styles/              variables, global, animations, components, pages
  utils/content.js     {recipient}/{sender} replacement and image paths
```

## Deployment

`npm run build` produces a fully static site in `dist/`. Because asset paths are relative and routing uses the URL hash, the folder works from a domain root **or** a sub-folder with no server configuration.

- **Netlify** — drag the `dist` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect the repository with build command `npm run build` and publish directory `dist`.
- **Vercel** — import the repository; the Vite preset is detected automatically.
- **GitHub Pages** — this project is already set up for it: run `npm run deploy`. It builds the site and publishes `dist` to the `gh-pages` branch; the live site updates a minute or two later. (Pushing to `main` saves your code but does not update the live site — `npm run deploy` does.)
- **Any web host** — upload the contents of `dist`.

### A note on privacy

A deployed site is reachable by anyone who has the link, and your family photos are part of it. The page asks search engines not to index it, but that is not access control. If the photos are private, use a host that offers password protection, or share the link only with the person it is for.

## Accessibility

Semantic headings and landmarks, keyboard-operable controls with visible focus, focus-trapped dialogs that close with Escape, alt text on every photo (taken from its caption), and full support for the "reduce motion" system setting.

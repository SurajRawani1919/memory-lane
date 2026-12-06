# Photo Guide

How to replace the placeholder artwork with your real family photographs.

The placeholders are the pastel pictures labelled **"PLACEHOLDER PHOTO"**. They exist only so the layout can be seen; none of them is a real memory.

## 1. Where photos live

| Folder | Used for |
|---|---|
| `public/images/memories/` | The photo album (Polaroid gallery) |
| `public/images/family/` | The featured memory and the timeline photos |
| `public/images/decorations/` | Optional extras of your own |

The folders are only a convention. A photo can live anywhere inside `public/` as long as the data file points to it.

## 2. Prepare your photos

| Where it appears | Shape it is cropped to | Recommended size |
|---|---|---|
| Album Polaroid | Square (1:1) | 1000 × 1000 px |
| Featured memory | Landscape (7:5) | 1400 × 1000 px |
| Timeline card | Landscape (3:2) | 1200 × 800 px |
| Opened in the lightbox | Shown whole, never cropped | — |

- **Format:** `.jpg` for photographs (`.webp` and `.png` also work).
- **File size:** aim for under 400 KB each so the site opens quickly on a phone. A free tool such as [squoosh.app](https://squoosh.app) does this in the browser.
- **Cropping:** photos are cropped from the centre to fit their frame. Keep faces away from the very edges, or crop the photo yourself first.
- **File names:** lowercase, no spaces, and descriptive — `diwali-2016.jpg`, `mom-and-me-garden.jpg`. Names are case-sensitive once the site is online: `Photo.JPG` and `photo.jpg` are different files.

## 3. Add a photo to the album

1. Copy the file into `public/images/memories/`.
2. Open `src/data/memories.js` and edit an existing entry, or add a new one:

```js
{
  id: 'diwali-2016',                         // any unique text
  image: 'images/memories/diwali-2016.jpg',  // path inside /public, no leading slash needed
  caption: 'Lighting the diyas together',    // handwritten line under the photo (also the alt text)
  date: 'Diwali 2016',                       // free text
  description: 'You let me light the first one that year.',
  category: 'Festivals',                     // creates / joins a filter button
},
```

3. Save. The development site updates immediately.

To **remove** a photo, delete its entry. To **reorder** photos, reorder the entries.

## 4. Choose the featured memory

Add `featured: true` to exactly one entry. It is shown large above the album. If no entry is featured, that section is simply left out.

## 5. Timeline photos

Open `src/data/timeline.js` and set `image` on each entry:

```js
image: 'images/family/first-home.jpg',
```

Use `image: ''` for a text-only card.

## 6. What happens if something goes wrong

- **Wrong path or missing file** — the frame shows a soft "Photo coming soon" panel instead of a broken image, so nothing looks broken to the recipient. Check the spelling and capitalisation of the path.
- **No photos yet** — if `memories` is an empty list (`export const memories = [];`), the album shows a friendly empty state.
- **Photo looks badly cropped** — crop it to the shape in the table above before adding it.

## 7. Before you share the gift

- [ ] No picture still says "PLACEHOLDER PHOTO"
- [ ] No caption or description still starts with "Placeholder —"
- [ ] No date still reads "Add the date" or "Year"
- [ ] You have opened every photo once in the lightbox to check it
- [ ] You have looked at the site on a phone

You can then delete the unused `.svg` placeholder files from `public/images/`.

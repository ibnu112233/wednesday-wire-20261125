# The Wednesday Wire — 25 November 2026

Entry for the make.fun bounty **"Sum up 25 November's world news in one image"**
(https://make.fun/bounty/news-image-20261125).

One front-page image, 2048 × 1365 px, with 50 verified news stories from
Wednesday, 25 November 2026: 13 U.S., 13 World, 12 Markets, 12 Culture.
Lead story: the Trump administration's proposed tariffs on 14 trading partners.

## How to reproduce the image

```bash
npm install
npm run build   # compiles index.ts to dist/
npm start       # runs dist/index.js -> writes output.png
```

Or in one step: `npm run generate`.

Verify the result (story count, categories, headline lengths, no URLs or
news-source names in the image text, dimensions and file size):

```bash
node verify.mjs
```

Running the program twice produces a byte-identical `output.png`
(same SHA-256), because the program is fully deterministic: no randomness,
no current time, no network calls, no AI calls, no external images and no
external fonts at generation time. Rendering uses only the system fonts
(DejaVu Sans / DejaVu Serif) through sharp/libvips.

## Files

- `index.ts` — the single deterministic TypeScript program: all 50 stories
  (headline + one-sentence summary each), the SVG newspaper layout, and
  the sharp render to `output.png`.
- `output.png` — the entry image (2048 × 1365, PNG, under 3 MB).
- `STORIES.md` — the 50 stories with their sources and source links,
  for verification only. Source names and links appear ONLY in this file,
  never in the image.
- `verify.mjs` — automated checks for the bounty requirements.
- `package.json`, `package-lock.json`, `tsconfig.json` — build setup
  (dependencies: `sharp`, `typescript`, `@types/node`).

## Notes on the stories

- Every story was verified against a real news report dated/reported
  25 November 2026 (see `STORIES.md`). Where an event happened on the
  evening of 25 November US time, the cited report is the same-day or
  next-morning wire report of that event.
- Headlines are 4–5 words each, as required.
- No links and no news-source names appear anywhere in the image.
- The lead story is the tariffs announcement, the day's biggest story.

# The Wednesday Wire — 25 November 2026

Entry for the make.fun bounty **"Sum up 25 November's world news in one image"**
(https://make.fun/bounty/news-image-20261125).

## The graded entry: `main.ts` + `entry.png`

The live bounty requires the program at `main.ts` (Node 22) in the repo
root, writing one whole PNG or JPEG of at most 1 MiB and 1024 × 1024
pixels to `/output/entry.png`, with no network, and the same bytes on
every run. The repository must also carry an OSI-approved license.

That is what this entry does:

- `main.ts` — the graded program. It uses only Node's built-in
  `node:fs` and `node:path` (no npm dependencies, no network, no
  randomness, no clock) and copies the finished image shipped in this
  repo (`entry.png`) to `$MAKEFUN_OUTPUT_DIR/entry.png` — the path the
  grader reads. This is the approach the bounty brief itself suggests:
  "the simplest program copies an image the repository holds".
- `entry.png` — the entry image: 1024 × 1024 px, PNG, 173.3 KB
  (SHA-256 `141a694f08704d2d2e2a3aa706c84c8b304823aa9a6fce98203723252defa4df`).
  A square front page — masthead, lead story (the Trump administration's
  proposed tariffs on 14 trading partners), 9 story cards and 6 more
  headlines ("Also in the news"): 16 stories shown, all four categories
  (U.S., World, Markets, Culture), all taken from the same 50 verified
  news stories as the original edition below.
- `LICENSE` — MIT license (SPDX-License-Identifier: MIT).

### How to reproduce the graded output

No `npm install` is needed for `main.ts`:

```bash
MAKEFUN_OUTPUT_DIR=/output node main.ts   # grader: writes /output/entry.png
node main.ts                               # no env var: tries /output,
                                           # falls back to ./entry.png
```

Verify it (image dimensions/format/size, and that two runs write
byte-identical files):

```bash
node verify-entry.mjs
```

Running the program twice produces a byte-identical `entry.png`
(same SHA-256 as the file in the repo), because it is a file copy.

Note: `node main.ts` may print a `MODULE_TYPELESS_PACKAGE_JSON`
warning on stderr (the repo has no `"type"` field in `package.json`,
so Node re-parses the file as an ES module). It is only a warning —
the program still exits 0. The `"type"` field is deliberately not
added, because `index.ts` relies on CommonJS `__dirname` when compiled.

### How `entry.png` was made

The live brief asks for a 1024 × 1024 image, so the square front page
was laid out again for that size instead of cropping the original
2048 × 1365 landscape image: a centre crop would have cut off the
masthead and the side columns and shrunk the text. The square layout
shows 16 stories (the live brief does not require 50); every headline
and summary is copied unchanged from the verified 50-story data in
`index.ts` / `STORIES.md`, and the same system fonts are used
(DejaVu Sans / DejaVu Serif) through sharp/libvips. The rendering was
done once, locally; `main.ts` only ships and copies the finished PNG,
so the graded run needs no rendering step and no dependencies.

## The original edition: `index.ts` + `output.png` (kept for reference)

One front-page image, 2048 × 1365 px, with all 50 verified news stories
from Wednesday, 25 November 2026: 13 U.S., 13 World, 12 Markets,
12 Culture. Lead story: the Trump administration's proposed tariffs on
14 trading partners.

### How to reproduce the original image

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

- `main.ts` — the graded program: copies `entry.png` to the grader's
  output directory. No dependencies.
- `entry.png` — the graded image (1024 × 1024, PNG, 173.3 KB).
- `verify-entry.mjs` — automated checks for the graded entry
  (dimensions, format, size, byte-identical repeat runs).
- `LICENSE` — MIT license.
- `index.ts` — the original deterministic TypeScript program: all 50 stories
  (headline + one-sentence summary each), the SVG newspaper layout, and
  the sharp render to `output.png`.
- `output.png` — the original entry image (2048 × 1365, PNG, 591.3 KB).
- `STORIES.md` — the 50 stories with their sources and source links,
  for verification only. Source names and links appear ONLY in this file,
  never in the image.
- `verify.mjs` — automated checks for the original edition.
- `package.json`, `package-lock.json`, `tsconfig.json` — build setup
  (dependencies: `sharp`, `typescript`, `@types/node`; only needed for
  the original edition, not for `main.ts`).

## Notes on the stories

- Every story was verified against a real news report dated/reported
  25 November 2026 (see `STORIES.md`). Where an event happened on the
  evening of 25 November US time, the cited report is the same-day or
  next-morning wire report of that event.
- Headlines are 4–5 words each, as required.
- No links and no news-source names appear anywhere in the image.
- The lead story is the tariffs announcement, the day's biggest story.

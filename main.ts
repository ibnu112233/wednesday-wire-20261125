/**
 * THE WEDNESDAY WIRE — 25 November 2026, square edition.
 *
 * Graded entrypoint for the make.fun bounty
 * "Sum up 25 November's world news in one image"
 * (https://make.fun/bounty/news-image-20261125).
 *
 * This program does one thing, deterministically and with no network:
 * it copies the finished 1024x1024 image shipped in this repository
 * (entry.png) to $MAKEFUN_OUTPUT_DIR/entry.png — the path the grader
 * reads. This is the approach the bounty brief itself suggests:
 * "the simplest program copies an image the repository holds".
 *
 * - No randomness, no current time, no network calls, no AI calls,
 *   no external images or fonts, no npm dependencies at all:
 *   only Node's built-in node:fs and node:path.
 * - Running it twice produces byte-identical output (a file copy),
 *   whatever directory it is run from.
 * - The shipped image (entry.png) is a 1024x1024 PNG, 177,456 bytes,
 *   built from the same 50 verified stories as index.ts / output.png:
 *   lead story + 9 story cards + 6 more headlines (16 stories shown),
 *   all four categories (U.S., World, Markets, Culture).
 *   It was rendered once, locally, from the story data in index.ts
 *   with the system fonts (DejaVu Sans / DejaVu Serif); see README.md.
 * - index.ts and output.png (the original 2048x1365, 50-story edition)
 *   are kept in this repository for reference, but the graded
 *   program is this file alone.
 *
 * Usage (no npm install needed):
 *   MAKEFUN_OUTPUT_DIR=/output node main.ts   # grader: writes /output/entry.png
 *   node main.ts                               # no env var: tries /output, falls back to ./entry.png
 */
import * as fs from "node:fs";
import * as path from "node:path";

const IMAGE_NAME = "entry.png";

// The image sits next to this script in the repository root, wherever
// the grader checks the repo out (node /bot/main.ts -> /bot/entry.png).
const scriptArg: string = process.argv[1] ?? "main.ts";
const scriptDir: string = path.dirname(path.resolve(scriptArg));
const src: string = path.join(scriptDir, IMAGE_NAME);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dest: string = path.join(outDir, IMAGE_NAME);

function ensureDir(dir: string): void {
  // Create dir and any missing parents, one level at a time with
  // non-recursive mkdir: a recursive mkdir can spin forever on
  // unusual filesystems (e.g. /proc), while a single mkdir fails fast.
  if (fs.existsSync(dir)) return;
  const parent: string = path.dirname(dir);
  if (parent !== dir) ensureDir(parent);
  fs.mkdirSync(dir);
}

function copyTo(targetDir: string): string {
  const target: string = path.join(targetDir, IMAGE_NAME);
  ensureDir(targetDir);
  fs.copyFileSync(src, target);
  return target;
}

let written: string;
try {
  written = copyTo(outDir);
} catch {
  // Fall back to the current working directory (local testing).
  const cwdTarget: string = path.join(process.cwd(), IMAGE_NAME);
  if (path.resolve(cwdTarget) === path.resolve(src)) {
    // Source and destination are the same file: nothing to copy.
    written = src;
  } else {
    written = copyTo(process.cwd());
  }
}

const bytes: number = fs.statSync(written).size;
console.log(`Wrote ${written} (${bytes} bytes)`);

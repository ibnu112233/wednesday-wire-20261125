/** Verification for the Wednesday Wire entry.
 * Run: npm run build && node verify.mjs
 * Checks: 50 stories, category counts, headline word counts (4-5),
 * no URLs and no news-source names in the rendered image text,
 * output.png dimensions 2048x1365 and size <= 3 MB.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { STORIES, buildSvg } from "./dist/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const failures = [];
const check = (ok, msg) => {
  console.log((ok ? "PASS" : "FAIL") + "  " + msg);
  if (!ok) failures.push(msg);
};

check(STORIES.length === 50, `story count is 50 (got ${STORIES.length})`);
const byCat = {};
for (const s of STORIES) byCat[s.category] = (byCat[s.category] || 0) + 1;
for (const [cat, n] of Object.entries(byCat)) {
  check(n >= 2, `category ${cat} has >= 2 stories (got ${n})`);
}
console.log("  categories:", JSON.stringify(byCat));

const badHeadlines = STORIES.filter((s) => {
  const w = s.headline.trim().split(/\s+/).length;
  return w < 4 || w > 5;
});
check(badHeadlines.length === 0, `all headlines are 4-5 words (bad: ${badHeadlines.map((s) => s.id).join(",") || "none"})`);

const ids = new Set(STORIES.map((s) => s.id));
check(ids.size === 50, "story ids are unique 1-50");

const svg = buildSvg();
// Only visible text counts: strip the <svg> root tag (its xmlns attribute
// contains "http://www.w3.org/..." but is never rendered).
const visibleText = svg.replace(/^<svg[^>]*>/, "");
const forbidden = [
  "http://", "https://", "www.", ".com",
  "Reuters", "Associated Press", "Bloomberg", "Wall Street Journal", "WSJ",
  "Financial Times", "New York Times", "Washington Post", "Guardian",
  "Al Jazeera", "Politico", "CNN", "Fox News", "MSNBC", "Breitbart",
  "France24", "Euronews", "CoinDesk", "Investopedia", "Motley Fool",
  "USA Today", "Military.com", "Box Office Mojo", "Fox Weather",
  "The Traveler", "Devdiscourse", "UN News",
];
const found = forbidden.filter((t) => visibleText.includes(t));
check(found.length === 0, `no URLs / source names in image text (found: ${found.join(", ") || "none"})`);
check(!/\bBBC\b/.test(visibleText), "no BBC in image text");

const outPath = path.join(__dirname, "output.png");
const meta = await sharp(outPath).metadata();
const size = fs.statSync(outPath).size;
check(meta.width === 2048 && meta.height === 1365, `output is 2048x1365 (got ${meta.width}x${meta.height})`);
check(meta.format === "png", `output format is png (got ${meta.format})`);
check(size <= 3 * 1024 * 1024, `output size <= 3 MB (got ${(size / 1024).toFixed(1)} KB)`);

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log("\nAll checks passed.");

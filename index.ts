/**
 * THE WEDNESDAY WIRE — 25 November 2026, 50 stories, one image.
 *
 * Deterministic TypeScript program for the make.fun bounty
 * "Sum up 25 November's world news in one image"
 * (https://make.fun/bounty/news-image-20261125).
 *
 * - No randomness, no current time, no network calls, no AI calls,
 *   no external images and no external fonts at generation time.
 * - All 50 stories are hard-coded below with short factual headlines
 *   (4-5 words each) and one-sentence summaries.
 * - The program builds one SVG (2048 x 1365) and renders it to
 *   output.png with sharp. Running it twice produces the same file.
 *
 * Usage:
 *   npm install
 *   npm run build && npm start
 * Output: output.png (2048 x 1365, PNG, <= 3 MB)
 */
import * as fs from "node:fs";
import * as path from "node:path";
import sharp from "sharp";

export type Category = "U.S." | "WORLD" | "MARKETS" | "CULTURE";

export interface Story {
  id: number;
  category: Category;
  headline: string;
  summary: string;
}

/** The lead story (tariffs) is STORIES[0]; the other 49 fill the grid. */
export const LEAD_WHY_IT_MATTERS =
  "Tariffs return as the White House's main economic lever after the Supreme Court struck down its earlier duties.";

export const STORIES: Story[] = [
  // ---- LEAD (Markets) ----
  {
    id: 1,
    category: "MARKETS",
    headline: "US Proposes Tariffs Fourteen Partners",
    summary:
      "The Trump administration proposed new tariffs on 14 major trading partners after an eight-month Section 301 probe into excess industrial capacity. China faces the highest rate at 20%. A public hearing is set for January 25 before any duties take effect.",
  },
  // ---- U.S. / domestic (13) ----
  {
    id: 2,
    category: "U.S.",
    headline: "Judge Blocks Birthright Citizenship Order",
    summary:
      "A second federal judge blocked enforcement of the August order limiting birthright citizenship.",
  },
  {
    id: 3,
    category: "U.S.",
    headline: "Army Detonates Iowa Explosive Stockpile",
    summary:
      "The Army safely detonated five tons of deteriorating lead azide at the Iowa ammunition plant.",
  },
  {
    id: 4,
    category: "U.S.",
    headline: "Macy Parade Postponed First Time",
    summary:
      "The 100th Macy's Thanksgiving Day Parade was postponed to Saturday over a forecast storm, a first.",
  },
  {
    id: 5,
    category: "U.S.",
    headline: "Abrego Garcia Arrives In Spain",
    summary:
      "Kilmar Abrego Garcia arrived in Madrid after leaving the US voluntarily under a deal with authorities.",
  },
  {
    id: 6,
    category: "U.S.",
    headline: "Hasan Seeks Execution Stay Hearing",
    summary:
      "Fort Hood shooter Nidal Hasan asked a court to delay his December 3 execution by firing squad.",
  },
  {
    id: 7,
    category: "U.S.",
    headline: "CDC Reports Nine Measles Deaths",
    summary:
      "The CDC reported nine US measles deaths in 2026 amid the worst outbreak in decades, with 6,039 cases.",
  },
  {
    id: 8,
    category: "U.S.",
    headline: "Judge Declines Pro-Trump Ads Ban",
    summary:
      "A judge declined to ban taxpayer-funded pro-Trump government ads, finding no irreparable harm now.",
  },
  {
    id: 9,
    category: "U.S.",
    headline: "Mississippi Crash Kills Six Relatives",
    summary:
      "Six Florida relatives died when their Cessna crashed off Mississippi's Horn Island after a fishing trip.",
  },
  {
    id: 10,
    category: "U.S.",
    headline: "Vance: Huang Needs No Pardon",
    summary:
      "Vice President Vance said Nvidia chief Jensen Huang needs no pardon and faces no federal inquiry.",
  },
  {
    id: 11,
    category: "U.S.",
    headline: "S&P Puts Nvidia Rating Watch",
    summary:
      "S&P placed Nvidia's AA rating on CreditWatch Negative, citing management and governance risks.",
  },
  {
    id: 12,
    category: "U.S.",
    headline: "Thanksgiving Storm Slams East Coast",
    summary:
      "A powerful storm is set to hit the Northeast on Thanksgiving with heavy rain, wind and flooding.",
  },
  {
    id: 13,
    category: "U.S.",
    headline: "Thanksgiving Travel Hits Sixteen-Year High",
    summary:
      "More than 52,000 flights operated Tuesday, the most in a single day in 16 years, as travel peaked.",
  },
  {
    id: 14,
    category: "U.S.",
    headline: "Trump Replaces Texas Judicial Nominee",
    summary:
      "Trump moved to replace a Texas judicial nominee after Senator Cornyn blocked the pick from advancing.",
  },
  // ---- International (13) ----
  {
    id: 15,
    category: "WORLD",
    headline: "Cairo Tanker Fire Kills 31",
    summary:
      "A fuel tanker overturned and caught fire on a ring road near Cairo, killing 31 people and injuring 21.",
  },
  {
    id: 16,
    category: "WORLD",
    headline: "Militants Kill 30 In Nigeria",
    summary:
      "Suspected militants killed at least 30 people and burned homes in villages in Nigeria's Niger state.",
  },
  {
    id: 17,
    category: "WORLD",
    headline: "Saudi National Kidnapped In Niger",
    summary:
      "Militants suspected to be from an Islamic State affiliate kidnapped a Saudi national in Niger.",
  },
  {
    id: 18,
    category: "WORLD",
    headline: "IS Attack Kills Two Syrians",
    summary:
      "An Islamic State attack killed two Syrian security personnel and wounded five in the city of Hasaka.",
  },
  {
    id: 19,
    category: "WORLD",
    headline: "UN Warns Israeli Attacks Gaza",
    summary:
      "The UN human rights chief warned new Israeli attacks in Gaza point to further atrocity crimes.",
  },
  {
    id: 20,
    category: "WORLD",
    headline: "Ebola Workers Evacuated Amid Fighting",
    summary:
      "UN and WHO staff fighting Ebola in eastern Congo were rescued after sheltering in a hospital for days.",
  },
  {
    id: 21,
    category: "WORLD",
    headline: "Solomon Islands Signs Australia Treaty",
    summary:
      "Australia and Solomon Islands signed a treaty making Australia the Solomons' primary security partner.",
  },
  {
    id: 22,
    category: "WORLD",
    headline: "Judges Urge Dropping Netanyahu Case",
    summary:
      "Israeli judges recommended prosecutors drop the Case 4000 bribery case against Prime Minister Netanyahu.",
  },
  {
    id: 23,
    category: "WORLD",
    headline: "Houthis Claim Saudi Refinery Attack",
    summary:
      "Yemen's Houthis said they attacked Saudi Arabia's Ras Tanura refinery, causing fires and thick smoke.",
  },
  {
    id: 24,
    category: "WORLD",
    headline: "Colombia Frees Supermarket Hostages Safely",
    summary:
      "Colombian forces freed all remaining hostages at a supermarket in Cartagena, ending a day-long siege.",
  },
  {
    id: 25,
    category: "WORLD",
    headline: "North Korea Expels Swiss Diplomat",
    summary:
      "North Korea expelled Switzerland's top diplomat in Pyongyang and ordered the envoy to leave in 48 hours.",
  },
  {
    id: 26,
    category: "WORLD",
    headline: "Iraq Court Backs Baghdad Control",
    summary:
      "Iraq's top court ruled Baghdad can deploy troops to secure borders, including in the Kurdistan region.",
  },
  {
    id: 27,
    category: "WORLD",
    headline: "Sudan Drone Strikes Kill 19",
    summary:
      "Drone strikes by Sudan's Rapid Support Forces killed 19 civilians and wounded 20 in Blue Nile state.",
  },
  // ---- Markets / business, remaining 11 (lead is #1) ----
  {
    id: 28,
    category: "MARKETS",
    headline: "Dow Erases 1,100-Point Plunge",
    summary:
      "The Dow erased an intraday drop of more than 1,100 points to close up 0.33% at 50,182.95.",
  },
  {
    id: 29,
    category: "MARKETS",
    headline: "Nasdaq Falls Amid AI Selloff",
    summary:
      "The Nasdaq fell 0.62% after dropping as much as 4.6% at the open as AI stocks sold off again.",
  },
  {
    id: 30,
    category: "MARKETS",
    headline: "October Inflation Strengthens December Hike",
    summary:
      "PCE inflation rose 0.3% in October and 3.8% year on year, reinforcing bets on a December rate rise.",
  },
  {
    id: 31,
    category: "MARKETS",
    headline: "US GDP Revised Sharply Higher",
    summary:
      "US GDP grew 4.3% annualised in the third quarter, the fastest in three years, revised up from 3.4%.",
  },
  {
    id: 32,
    category: "MARKETS",
    headline: "Bitcoin Falls Below Sixty Thousand",
    summary:
      "Bitcoin fell below $58,000, dropping as low as $57,300, before recovering to just above $59,000.",
  },
  {
    id: 33,
    category: "MARKETS",
    headline: "Dell Doubles Revenue Despite Slide",
    summary:
      "Dell reported quarterly sales up 103% to $54.94 billion and raised its 2027 revenue forecast.",
  },
  {
    id: 34,
    category: "MARKETS",
    headline: "HP Shares Jump Earnings Beat",
    summary:
      "HP reported revenue up 9.3% to $16.0 billion, raised its dividend, and shares rose about 5%.",
  },
  {
    id: 35,
    category: "MARKETS",
    headline: "Kospi Plunges Six Percent Wednesday",
    summary:
      "South Korea's Kospi fell 6.16% to 4,697.51, its lowest close since January 13, as chip stocks slid.",
  },
  {
    id: 36,
    category: "MARKETS",
    headline: "Brent Oil Jumps Supply Fears",
    summary:
      "Brent crude rose 3.5% to $94.61 a barrel after the Houthis said they attacked a Saudi refinery.",
  },
  {
    id: 37,
    category: "MARKETS",
    headline: "Nvidia Falls Four Percent Wednesday",
    summary:
      "Nvidia shares fell about 4% after dropping more than 9% at one point, while Anthropic shares rebounded.",
  },
  {
    id: 38,
    category: "MARKETS",
    headline: "Ambarella Plunges Weak Guidance Outlook",
    summary:
      "Ambarella fell about 20% after guiding fourth-quarter revenue well below what analysts expected.",
  },
  // ---- Culture / sports / science (12) ----
  {
    id: 39,
    category: "CULTURE",
    headline: "Puerto Rico Wins Miss Universe",
    summary:
      "Jennifer Barreto of Puerto Rico was crowned Miss Universe 2026, the first mother to win the title.",
  },
  {
    id: 40,
    category: "CULTURE",
    headline: "Rams Beat Packers Thanksgiving Eve",
    summary:
      "Blake Corum ran for 184 yards as the Rams beat the Packers 26-13 in the first Thanksgiving Eve game.",
  },
  {
    id: 41,
    category: "CULTURE",
    headline: "Lille Stun Bayern Munich Comeback",
    summary:
      "Lille came from behind to beat Bayern Munich 2-1 in the Champions League, with an own goal sealing it.",
  },
  {
    id: 42,
    category: "CULTURE",
    headline: "Ramsay To Lead Top Gear",
    summary:
      "Gordon Ramsay will lead the revival of Top Gear, filming in 2027 for broadcast in 2028.",
  },
  {
    id: 43,
    category: "CULTURE",
    headline: "Social Dolphins Live Longer Study",
    summary:
      "Dolphins with steady social-group preferences tended to live longer, a 40-year study found.",
  },
  {
    id: 44,
    category: "CULTURE",
    headline: "South Pole Maps Distant Universe",
    summary:
      "Scientists released the sharpest map yet of mass in the distant universe from the South Pole Telescope.",
  },
  {
    id: 45,
    category: "CULTURE",
    headline: "Astronaut Welcomes Daughter From Space",
    summary:
      "Canadian astronaut Joshua Kutryk welcomed a daughter from the International Space Station.",
  },
  {
    id: 46,
    category: "CULTURE",
    headline: "NBA Plans $11B European Arenas",
    summary:
      "The NBA announced a nearly $11 billion plan to develop and renovate arenas across Europe.",
  },
  {
    id: 47,
    category: "CULTURE",
    headline: "Timberwolves Beat Thunder NBA Cup",
    summary:
      "Jaden McDaniels scored 32 points as Minnesota beat Oklahoma City 113-106 in NBA Cup group play.",
  },
  {
    id: 48,
    category: "CULTURE",
    headline: "Dragonfly Gains Titan Science Cameras",
    summary:
      "NASA installed all seven DragonCam science cameras on its Titan-bound Dragonfly rotorcraft.",
  },
  {
    id: 49,
    category: "CULTURE",
    headline: "The Pitt Sets January Premiere",
    summary:
      "Season three of The Pitt will premiere on January 7, 2027, with 15 episodes released weekly.",
  },
  {
    id: 50,
    category: "CULTURE",
    headline: "Wicked Tops Box Office Again",
    summary:
      "Wicked: For Good stayed No. 1 on Tuesday, adding $15.7 million for a $177.4 million domestic total.",
  },
];

// ---------------------------------------------------------------------------
// Layout (all measurements in px; canvas is 2048 x 1365, landscape 3:2)
// ---------------------------------------------------------------------------
const W = 2048;
const H = 1365;
const MARGIN = 48;
const PAPER = "#FBF6E9";
const INK = "#1B1B1B";
const MUTED = "#5B564A";
const RULE = "#1B1B1B";
const CARD_BG = "#FFFFFF";
const CARD_BORDER = "#D9D0BE";
const RED = "#B91C1C";

const TAG_COLORS: Record<Category, string> = {
  "U.S.": "#1D4ED8",
  WORLD: "#0F766E",
  MARKETS: "#166534",
  CULTURE: "#7C3AED",
};

const SANS = "DejaVu Sans, sans-serif";
const SERIF = "DejaVu Serif, serif";

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Greedy word wrap using an estimated average character width. */
function wrapText(text: string, widthPx: number, fontSize: number, bold: boolean): string[] {
  const charW = fontSize * (bold ? 0.6 : 0.55);
  const maxChars = Math.max(8, Math.floor(widthPx / charW));
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? cur + " " + w : w;
    if (next.length <= maxChars) {
      cur = next;
    } else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Wrap to at most maxLines lines, truncating the last line with an ellipsis. */
function fitLines(text: string, widthPx: number, fontSize: number, bold: boolean, maxLines: number): string[] {
  const lines = wrapText(text, widthPx, fontSize, bold);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  const charW = fontSize * (bold ? 0.6 : 0.55);
  const maxChars = Math.max(8, Math.floor(widthPx / charW));
  let last = kept[maxLines - 1];
  while (last.length > maxChars - 1) last = last.slice(0, last.lastIndexOf(" ") > 0 ? last.lastIndexOf(" ") : maxChars - 1);
  kept[maxLines - 1] = last + "…";
  return kept;
}

function textLines(
  lines: string[],
  x: number,
  y: number,
  fontSize: number,
  lineHeight: number,
  fill: string,
  bold: boolean,
  fontFamily: string,
): string {
  return lines
    .map(
      (line, i) =>
        `<text x="${x}" y="${y + i * lineHeight}" font-family="${fontFamily}" font-size="${fontSize}" ${
          bold ? 'font-weight="bold"' : ""
        } fill="${fill}">${escapeXml(line)}</text>`,
    )
    .join("\n");
}

export function buildSvg(): string {
  const lead = STORIES[0];
  const rest = STORIES.slice(1); // 49 stories in the grid
  const parts: string[] = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
  );
  parts.push(`<rect width="${W}" height="${H}" fill="${PAPER}"/>`);

  // ---- Masthead ----
  parts.push(`<rect x="${MARGIN}" y="20" width="${W - 2 * MARGIN}" height="5" fill="${RULE}"/>`);
  parts.push(
    `<text x="${W / 2}" y="100" font-family="${SERIF}" font-size="80" font-weight="bold" text-anchor="middle" fill="${INK}">THE WEDNESDAY WIRE</text>`,
  );
  parts.push(
    `<text x="${MARGIN}" y="128" font-family="${SANS}" font-size="18" font-weight="bold" fill="${INK}">WEDNESDAY, 25 NOVEMBER 2026</text>`,
  );
  parts.push(
    `<text x="${W / 2}" y="128" font-family="${SANS}" font-size="18" font-weight="bold" text-anchor="middle" fill="${RED}">50 STORIES &#8226; ONE PAGE</text>`,
  );
  parts.push(
    `<text x="${W - MARGIN}" y="128" font-family="${SANS}" font-size="18" font-weight="bold" text-anchor="end" fill="${INK}">THE WORLD IN BRIEF</text>`,
  );
  parts.push(`<rect x="${MARGIN}" y="140" width="${W - 2 * MARGIN}" height="2" fill="${RULE}"/>`);

  // ---- Lead story ----
  const leadX = MARGIN;
  const leadY = 154;
  const leadW = W - 2 * MARGIN;
  const leadH = 130;
  parts.push(`<rect x="${leadX}" y="${leadY}" width="${leadW}" height="${leadH}" fill="${CARD_BG}" stroke="${CARD_BORDER}" stroke-width="1"/>`);
  parts.push(`<rect x="${leadX}" y="${leadY}" width="10" height="${leadH}" fill="${RED}"/>`);
  parts.push(
    `<text x="${leadX + 28}" y="${leadY + 24}" font-family="${SANS}" font-size="19" font-weight="bold" fill="${RED}">TARIFF LEAD &#8226; MARKETS</text>`,
  );
  const leadHead = fitLines(lead.headline, leadW - 56, 42, true, 1);
  parts.push(
    textLines(leadHead, leadX + 28, leadY + 68, 42, 48, INK, true, SERIF),
  );
  const leadSum = fitLines(lead.summary, leadW - 56, 19, false, 2);
  parts.push(textLines(leadSum, leadX + 28, leadY + 98, 19, 22, INK, false, SANS));

  // ---- Grid: 49 stories, 5 columns x 10 rows ----
  const cols = 5;
  const rows = 10;
  const gap = 10;
  const gridX = MARGIN;
  const gridY = 296;
  const gridW = W - 2 * MARGIN;
  const colW = (gridW - (cols - 1) * gap) / cols;
  const gridH = 1330 - gridY;
  const rowH = gridH / rows;
  const cardH = rowH - gap;

  rest.forEach((story, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = gridX + col * (colW + gap);
    const y = gridY + row * rowH;
    const innerX = x + 8;
    const innerW = colW - 16;
    parts.push(
      `<rect x="${x}" y="${y}" width="${colW}" height="${cardH}" fill="${CARD_BG}" stroke="${CARD_BORDER}" stroke-width="1"/>`,
    );
    parts.push(
      `<text x="${innerX}" y="${y + 14}" font-family="${SANS}" font-size="11" font-weight="bold" fill="${TAG_COLORS[story.category]}">${story.category} &#183; ${story.id}</text>`,
    );
    const head = fitLines(story.headline, innerW, 17, true, 2);
    parts.push(textLines(head, innerX, y + 34, 17, 19, INK, true, SANS));
    const headLines = head.length;
    const sumY = y + 34 + (headLines - 1) * 19 + 18;
    const sum = fitLines(story.summary, innerW, 12.5, false, 2);
    parts.push(textLines(sum, innerX, sumY, 12.5, 15, MUTED, false, SANS));
  });

  // ---- Footer ----
  parts.push(
    `<text x="${W / 2}" y="1356" font-family="${SANS}" font-size="14" text-anchor="middle" fill="${MUTED}">Compiled from 50 verified news reports &#8226; Wednesday, 25 November 2026 &#8226; The Wednesday Wire</text>`,
  );
  parts.push("</svg>");
  return parts.join("\n");
}

export async function generate(outPath: string): Promise<{ width: number; height: number; size: number }> {
  const svg = buildSvg();
  const info = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath);
  const size = fs.statSync(outPath).size;
  return { width: info.width, height: info.height, size };
}

async function main(): Promise<void> {
  const outPath = path.resolve(__dirname, "..", "output.png");
  const result = await generate(outPath);
  // eslint-disable-next-line no-console
  console.log(`Wrote ${outPath}: ${result.width}x${result.height}, ${result.size} bytes (${(result.size / 1024).toFixed(1)} KB), ${STORIES.length} stories`);
}

if (require.main === module) {
  main().catch((err: unknown) => {
    // eslint-disable-next-line no-console
    console.error(err);
    process.exit(1);
  });
}

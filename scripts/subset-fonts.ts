/**
 * Builds the site's self-hosted web fonts from the Fontsource variable packages.
 *
 *   npm run fonts
 *
 * Writes to src/assets/fonts/:
 *   anek-latin.woff2            Latin text: ASCII, Latin-1 and punctuation.
 *                               Width axis 100–125, weight axis 400–700 (the ranges the site uses).
 *   anek-latin-extra.woff2      ₹ and the vowels with macrons used in Sanskrit transliteration.
 *                               Downloaded only on pages that use those characters.
 *   anek-devanagari-name.woff2  Only the glyphs needed for आर्यावर्त.
 *
 * and src/fonts.generated.css with the @font-face rules, plus fallback faces whose
 * metrics are adjusted to match Anek so the swap from the fallback causes no layout shift.
 */

import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

import * as fontkit from "fontkit";
import subsetFont from "subset-font";

const root = path.resolve(import.meta.dirname, "..");
const fontsource = path.join(root, "node_modules", "@fontsource-variable");
const outDir = path.join(root, "src", "assets", "fonts");

const range = (from: number, to: number) => {
  let s = "";
  for (let c = from; c <= to; c++) s += String.fromCodePoint(c);
  return s;
};

const MAIN_TEXT =
  range(0x20, 0x7e) + // ASCII
  range(0xa0, 0xff) + // Latin-1 (accented names typed into the form, ©, ×)
  "\u2009\u200A\u202F" + // thin, hair and narrow no-break spaces
  "\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026\u2032\u2033\u2212\u20AC\u2122";

// Characters outside Fontsource's "latin" file that the copy uses: the rupee sign
// and the long vowels in "Āryāvarta". Add code points here if the copy needs more.
const EXTRA_CANDIDATES = [
  0x20b9, // ₹
  0x0100, 0x0101, 0x012a, 0x012b, 0x016a, 0x016b, // Ā ā Ī ī Ū ū
];

const DEVANAGARI_TEXT = "आर्यावर्त";

const AXES = { wdth: { min: 100, max: 125 }, wght: { min: 400, max: 700 } };
const DEVANAGARI_AXES = { wdth: 112, wght: 600 };

/** English letter frequencies (per cent) used to compare average character widths. */
const LETTER_FREQUENCY: Record<string, number> = {
  a: 8.2, b: 1.5, c: 2.8, d: 4.3, e: 12.7, f: 2.2, g: 2.0, h: 6.1, i: 7.0, j: 0.15, k: 0.77,
  l: 4.0, m: 2.4, n: 6.7, o: 7.5, p: 1.9, q: 0.095, r: 6.0, s: 6.3, t: 9.1, u: 2.8, v: 0.98,
  w: 2.4, x: 0.15, y: 2.0, z: 0.074, " ": 18.0,
};

const open = (buffer: Buffer) => fontkit.create(buffer);

/** Frequency-weighted average advance width, as a fraction of the em. */
function averageWidth(font: fontkit.Font): number {
  let total = 0;
  let weight = 0;
  for (const [ch, freq] of Object.entries(LETTER_FREQUENCY)) {
    const glyph = font.glyphForCodePoint(ch.codePointAt(0)!);
    total += glyph.advanceWidth * freq;
    weight += freq;
  }
  return total / weight / font.unitsPerEm;
}

const pct = (n: number) => `${(n * 100).toFixed(2)}%`;

async function findSystemFont(names: string[]): Promise<Buffer | null> {
  const dirs = [
    "C:/Windows/Fonts",
    "/Library/Fonts",
    "/System/Library/Fonts/Supplemental",
    "/usr/share/fonts/truetype/msttcorefonts",
  ];
  for (const dir of dirs) {
    for (const name of names) {
      const file = path.join(dir, name);
      if (existsSync(file)) return readFile(file);
    }
  }
  return null;
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const latinSrc = await readFile(
    path.join(fontsource, "anek-latin/files/anek-latin-latin-standard-normal.woff2"),
  );
  const extSrc = await readFile(
    path.join(fontsource, "anek-latin/files/anek-latin-latin-ext-standard-normal.woff2"),
  );
  const devaSrc = await readFile(
    path.join(fontsource, "anek-devanagari/files/anek-devanagari-devanagari-standard-normal.woff2"),
  );

  // 1. Subsets
  const main = await subsetFont(latinSrc, MAIN_TEXT, { targetFormat: "woff2", variationAxes: AXES });
  await writeFile(path.join(outDir, "anek-latin.woff2"), main);

  const extFont = open(extSrc);
  const extra = EXTRA_CANDIDATES.filter((cp) => extFont.hasGlyphForCodePoint(cp));
  const extraText = String.fromCodePoint(...extra);
  const extraBuf = await subsetFont(extSrc, extraText, {
    targetFormat: "woff2",
    variationAxes: AXES,
  });
  await writeFile(path.join(outDir, "anek-latin-extra.woff2"), extraBuf);

  const deva = await subsetFont(devaSrc, DEVANAGARI_TEXT, {
    targetFormat: "woff2",
    variationAxes: DEVANAGARI_AXES,
  });
  await writeFile(path.join(outDir, "anek-devanagari-name.woff2"), deva);

  await copyFile(
    path.join(fontsource, "anek-latin/LICENSE"),
    path.join(outDir, "OFL-Anek.txt"),
  );

  // 2. Fallback metrics
  const anek = open(latinSrc);
  const anekText = anek.getVariation({ wdth: 100, wght: 400 });
  const anekDisplay = anek.getVariation({ wdth: 120, wght: 620 });

  const arialRegular = await findSystemFont(["arial.ttf", "Arial.ttf"]);
  const arialBold = await findSystemFont(["arialbd.ttf", "Arial Bold.ttf"]);
  // Measured from Arial on Windows; used when Arial isn't installed on the build machine.
  const arialTextAvg = arialRegular ? averageWidth(open(arialRegular)) : 0.4503;
  const arialBoldAvg = arialBold ? averageWidth(open(arialBold)) : 0.4855;

  const textAdjust = averageWidth(anekText) / arialTextAvg;
  const displayAdjust = averageWidth(anekDisplay) / arialBoldAvg;

  const upm = anek.unitsPerEm;
  const ascent = anek.ascent / upm;
  const descent = Math.abs(anek.descent) / upm;
  const lineGap = anek.lineGap / upm;

  const overrides = (adjust: number) =>
    [
      `  size-adjust: ${pct(adjust)};`,
      `  ascent-override: ${pct(ascent / adjust)};`,
      `  descent-override: ${pct(descent / adjust)};`,
      `  line-gap-override: ${pct(lineGap / adjust)};`,
    ].join("\n");

  const unicodeRange = (cps: number[]) =>
    cps.map((cp) => `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`).join(", ");

  const css = `/* Generated by scripts/subset-fonts.ts. Do not edit by hand: run \`npm run fonts\`. */
/* Anek by Ek Type, SIL Open Font License 1.1 (see assets/fonts/OFL-Anek.txt). */

@font-face {
  font-family: "Anek Latin";
  font-style: normal;
  font-display: swap;
  font-weight: 400 700;
  font-stretch: 100% 125%;
  src: url("./assets/fonts/anek-latin.woff2") format("woff2");
  unicode-range: U+0020-007E, U+00A0-00FF, U+2009-200A, U+2013-2014, U+2018-2019, U+201C-201D,
    U+2022, U+2026, U+202F, U+2032-2033, U+20AC, U+2122, U+2212;
}

@font-face {
  font-family: "Anek Latin";
  font-style: normal;
  font-display: swap;
  font-weight: 400 700;
  font-stretch: 100% 125%;
  src: url("./assets/fonts/anek-latin-extra.woff2") format("woff2");
  unicode-range: ${unicodeRange(extra)};
}

@font-face {
  font-family: "Anek Devanagari Name";
  font-style: normal;
  font-display: swap;
  font-weight: 400 800;
  src: url("./assets/fonts/anek-devanagari-name.woff2") format("woff2");
  unicode-range: U+0900-097F, U+200C-200D, U+25CC;
}

/* Arial, resized to Anek's proportions, shown only while Anek loads. */
@font-face {
  font-family: "Anek Text Fallback";
  src: local("Arial"), local("ArialMT");
  font-weight: 400 800;
${overrides(textAdjust)}
}

@font-face {
  font-family: "Anek Display Fallback";
  src: local("Arial Bold"), local("Arial-BoldMT"), local("Arial");
  font-weight: 400 800;
${overrides(displayAdjust)}
}
`;
  await writeFile(path.join(root, "src", "fonts.generated.css"), css);

  const kb = (b: Buffer) => `${(b.length / 1024).toFixed(1)} KB`;
  console.log(`anek-latin.woff2            ${kb(main)}`);
  console.log(`anek-latin-extra.woff2      ${kb(extraBuf)} (${extraText})`);
  console.log(`anek-devanagari-name.woff2  ${kb(deva)}`);
  console.log(
    `fallback size-adjust: text ${pct(textAdjust)}, display ${pct(displayAdjust)}` +
      (arialRegular ? "" : " (Arial not found, used stored measurements)"),
  );
}

await main();

/**
 * Generates the favicons, app icons, web manifest and Open Graph image from the
 * React logo components, so the icons always match the logo on the site.
 *
 *   npm run icons
 *
 * Uses the logo direction set in src/content/site.ts (logoVariant).
 * Writes to public/: favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png,
 * icon-512.png, icon-maskable-512.png, site.webmanifest and og-image.png.
 * Also writes qa/brand-sheet.png, a contact sheet of every logo variant.
 */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";

import { glyphs } from "../src/components/brand/glyphs.generated";
import { Logo, type LogoLayout, type LogoTone } from "../src/components/brand/Logo";
import { ridgeLine, ridgeWide } from "../src/components/brand/ridge";
import { type LogoVariant, site } from "../src/content/site";

const root = path.resolve(import.meta.dirname, "..");
const pub = path.join(root, "public");
const qa = path.join(root, "qa");

const NEEL = "#1C2B6B";
const NEEL_DEEP = "#0F1A4A";
const AKASH = "#F5F7FC";

const variant = site.logoVariant;

function svgOf(el: React.ReactElement): string {
  return renderToStaticMarkup(el);
}

function viewBoxOf(svg: string): [number, number, number, number] {
  const m = /viewBox="([^"]+)"/.exec(svg);
  if (!m) throw new Error("No viewBox");
  const [a, b, c, d] = m[1]!.split(/\s+/).map(Number);
  return [a!, b!, c!, d!];
}

/** Removes the root width and height so the SVG can be nested at another size. */
const stripSize = (svg: string) => svg.replace(/^<svg([^>]*?) width="[^"]*" height="[^"]*"/, "<svg$1");

/** Inner markup of an <svg> element. */
function innerOf(svg: string): string {
  return svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
}

/** A square icon: the mark centred on a solid background, occupying `fill` of the width. */
function tileIcon(size: number, fill: number, background = NEEL): string {
  if (variant === "block") {
    // The block mark is itself a tile: use its letter full-bleed on Neel.
    const m = glyphs.block.mark;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.size} ${m.size}" width="${size}" height="${size}"><rect width="${m.size}" height="${m.size}" fill="${NEEL}"/><path d="${m.letter}" fill="#F2B33D"/></svg>`;
  }
  const mark = svgOf(<Logo layout="mark" tone="reverse" small={size <= 48} variant={variant} />);
  const [x, y, w, h] = viewBoxOf(mark);
  const scale = (size * fill) / Math.max(w, h);
  const tx = (size - w * scale) / 2 - x * scale;
  const ty = (size - h * scale) / 2 - y * scale;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="${background}"/><g transform="translate(${tx} ${ty}) scale(${scale})">${innerOf(mark)}</g></svg>`;
}

/** favicon.svg: the bare mark, switching ink colour for dark browser themes. */
function faviconSvg(): string {
  if (variant === "block") {
    return svgOf(<Logo layout="mark" tone="color" variant={variant} />);
  }
  const mark = svgOf(<Logo layout="mark" tone="color" small variant={variant} />);
  const [x, y, w, h] = viewBoxOf(mark);
  const side = Math.max(w, h);
  const vb = `${x - (side - w) / 2} ${y - (side - h) / 2} ${side} ${side}`;
  const inner = innerOf(mark).replaceAll('fill="#1C2B6B"', 'class="ink" fill="#1C2B6B"');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"><style>@media (prefers-color-scheme: dark){.ink{fill:#FFFFFF}}</style>${inner}</svg>`;
}

/** Packs PNG images into an .ico container (PNG-compressed entries). */
function toIco(images: { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries: Buffer[] = [];
  let offset = 6 + images.length * 16;
  for (const { size, png } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += png.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.png)]);
}

const png = (svg: string, size?: number) => {
  const img = sharp(Buffer.from(svg), { density: 300 });
  return (size ? img.resize(size, size) : img).png({ compressionLevel: 9 }).toBuffer();
};

/** 1200 x 630 Open Graph image: logo and tagline on Neel, with the ridge line. */
function ogImage(): string {
  const W = 1200;
  const H = 630;
  const logo = svgOf(<Logo layout="horizontal" tone="reverse" descriptor variant={variant} />);
  const [lx, ly, lw, lh] = viewBoxOf(logo);
  const logoW = 760;
  const ls = logoW / lw;
  const left = 88;
  const logoTop = 150;

  // Tagline: two lines, set from Anek paths (no live text).
  const tagScale = 46 / glyphs.cap; // cap height 46 px
  const lineGap = 64;
  const tagTop = logoTop + lh * ls + 70;
  const tag = glyphs.tagline
    .map(
      (line, i) =>
        `<g transform="translate(${left - line.x * tagScale} ${tagTop + i * lineGap}) scale(${tagScale})"><path d="${line.d}" fill="#D2D5E1"/></g>`,
    )
    .join("");

  const rs = W / ridgeWide.width;
  const ridge = `<g transform="translate(0 ${H - ridgeWide.height * rs * 0.62}) scale(${rs} ${rs * 0.62})"><path d="${ridgeLine(ridgeWide.points)}" fill="none" stroke="#7780A6" stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${NEEL}"/>
  ${ridge}
  <g transform="translate(${left - lx * ls} ${logoTop - ly * ls}) scale(${ls})">${innerOf(logo)}</g>
  ${tag}
</svg>`;
}

/** Contact sheet of every direction, layout and tone, for review. */
async function brandSheet() {
  const variants: LogoVariant[] = ["himalaya", "jaali", "block"];
  const layouts: LogoLayout[] = ["mark", "horizontal", "stacked"];
  const tones: { tone: LogoTone; bg: string }[] = [
    { tone: "color", bg: AKASH },
    { tone: "neel", bg: AKASH },
    { tone: "reverse", bg: NEEL },
    { tone: "white", bg: NEEL_DEEP },
  ];
  const cellW = 520;
  const cellH = 300;
  const composites: sharp.OverlayOptions[] = [];
  let row = 0;
  for (const v of variants) {
    for (const layout of layouts) {
      tones.forEach(({ tone, bg }, col) => {
        const svg = svgOf(
          <Logo variant={v} layout={layout} tone={tone} descriptor={layout !== "mark"} />,
        );
        const [, , w, h] = viewBoxOf(svg);
        const maxW = cellW - 80;
        const maxH = cellH - 80;
        const s = Math.min(maxW / w, maxH / h);
        const iw = Math.round(w * s);
        const ih = Math.round(h * s);
        const cell = `<svg xmlns="http://www.w3.org/2000/svg" width="${cellW}" height="${cellH}"><rect width="${cellW}" height="${cellH}" fill="${bg}"/><g transform="translate(${(cellW - iw) / 2} ${(cellH - ih) / 2})"><svg width="${iw}" height="${ih}" ${stripSize(svg).slice(4)}</g></svg>`;
        composites.push({
          input: Buffer.from(cell),
          left: col * cellW,
          top: row * cellH,
        });
      });
      row++;
    }
  }
  // Small sizes strip: each mark at 16, 24, 32, 48 px on light and dark.
  const strip = [16, 24, 32, 48];
  const stripH = 140;
  let x = 20;
  for (const v of variants) {
    for (const [tone, bg] of [
      ["color", AKASH],
      ["reverse", NEEL],
    ] as const) {
      for (const size of strip) {
        const mark = svgOf(<Logo variant={v} layout="mark" tone={tone} small={size <= 24} />);
        const cell = `<svg xmlns="http://www.w3.org/2000/svg" width="${size + 16}" height="${size + 16}"><rect width="100%" height="100%" fill="${bg}"/><svg x="8" y="8" width="${size}" height="${size}" ${stripSize(mark).slice(4)}</svg>`;
        composites.push({ input: Buffer.from(cell), left: x, top: row * cellH + 30 });
        x += size + 28;
      }
      x += 20;
    }
  }
  await sharp({
    create: {
      width: cellW * tones.length,
      height: row * cellH + stripH,
      channels: 4,
      background: "#FFFFFF",
    },
  })
    .composite(composites)
    .png()
    .toFile(path.join(qa, "brand-sheet.png"));
}

async function main() {
  await mkdir(pub, { recursive: true });
  await mkdir(qa, { recursive: true });

  await writeFile(path.join(pub, "favicon.svg"), faviconSvg());

  const icoSizes = [16, 32, 48];
  const icoImages = await Promise.all(
    icoSizes.map(async (size) => ({ size, png: await png(tileIcon(size, 0.78), size) })),
  );
  await writeFile(path.join(pub, "favicon.ico"), toIco(icoImages));

  await writeFile(path.join(pub, "apple-touch-icon.png"), await png(tileIcon(180, 0.62), 180));
  await writeFile(path.join(pub, "icon-192.png"), await png(tileIcon(192, 0.62), 192));
  await writeFile(path.join(pub, "icon-512.png"), await png(tileIcon(512, 0.62), 512));
  // Maskable icons must keep the artwork inside the central 80 % circle.
  await writeFile(path.join(pub, "icon-maskable-512.png"), await png(tileIcon(512, 0.5), 512));

  const manifest = {
    name: site.name,
    short_name: site.brand,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: AKASH,
    theme_color: NEEL,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
  await writeFile(path.join(pub, "site.webmanifest"), JSON.stringify(manifest, null, 2) + "\n");

  await sharp(Buffer.from(ogImage())).png({ compressionLevel: 9 }).toFile(path.join(pub, "og-image.png"));

  await brandSheet();
  console.log(`Icons written to public/ for the "${variant}" logo. Contact sheet: qa/brand-sheet.png`);
}

await main();

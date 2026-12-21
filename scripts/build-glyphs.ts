/**
 * Generates the logo geometry as plain SVG path data.
 *
 *   npm run glyphs
 *
 * Reads Anek Latin (variable, from Fontsource), converts the glyphs it needs to
 * outlines, and builds every logo part for the three directions:
 *
 *   himalaya  "ARYAVARTA" with crossbar-less A's (Anek's own A with the crossbar
 *             contour removed), a Haldi sun, and a mark made of one peak with the
 *             sun rising behind it.
 *   jaali     an A assembled from the cells of a diamond lattice screen.
 *   block     a rounded Neel block with a Haldi A, after Bagru and Sanganer
 *             hand block printing.
 *
 * Output: src/components/brand/glyphs.generated.ts. Logos are pure paths, never live text.
 * Units are font units (2000 per em); y points down; the cap line is y = 0 and
 * the baseline is y = CAP.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import * as fontkit from "fontkit";
import polygonClipping, { type MultiPolygon, type Pair, type Ring } from "polygon-clipping";

const root = path.resolve(import.meta.dirname, "..");
const fontFile = path.join(
  root,
  "node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-standard-normal.woff2",
);
const outFile = path.join(root, "src/components/brand/glyphs.generated.ts");

const font = fontkit.create(await readFile(fontFile));
const CAP = font.capHeight; // 1278

// ---------------------------------------------------------------------------
// Design parameters
// ---------------------------------------------------------------------------
const WORDMARK = { wdth: 125, wght: 680, tracking: 70 };
const MARK = { wdth: 125, wght: 780 };
const DESCRIPTOR = { wdth: 100, wght: 500, tracking: 30, scale: 0.42 };
const TAGLINE = { wdth: 120, wght: 600, tracking: 0 };

// ---------------------------------------------------------------------------
// Path helpers
// ---------------------------------------------------------------------------
type Cmd = fontkit.Path["commands"][number];

const r1 = (n: number) => Math.round(n * 10) / 10;
const fmt = (n: number) => String(r1(n)).replace(/\.0$/, "");

function contours(p: fontkit.Path): Cmd[][] {
  const out: Cmd[][] = [];
  let cur: Cmd[] = [];
  for (const c of p.commands) {
    if (c.command === "moveTo" && cur.length) {
      out.push(cur);
      cur = [];
    }
    cur.push(c);
  }
  if (cur.length) out.push(cur);
  return out;
}

/** Font units (y up) to SVG units (y down), shifted by dx and scaled by s around the origin. */
function cmdsToD(cmds: Cmd[], dx: number, s = 1, dy = 0): string {
  const pt = (x: number, y: number) => `${fmt(dx + x * s)} ${fmt(dy + (CAP - y) * s)}`;
  return cmds
    .map(({ command, args: a }) => {
      switch (command) {
        case "moveTo":
          return `M${pt(a[0]!, a[1]!)}`;
        case "lineTo":
          return `L${pt(a[0]!, a[1]!)}`;
        case "quadraticCurveTo":
          return `Q${pt(a[0]!, a[1]!)} ${pt(a[2]!, a[3]!)}`;
        case "bezierCurveTo":
          return `C${pt(a[0]!, a[1]!)} ${pt(a[2]!, a[3]!)} ${pt(a[4]!, a[5]!)}`;
        case "closePath":
          return "Z";
        default:
          throw new Error(`Unexpected path command ${command}`);
      }
    })
    .join("");
}

/** A straight-sided contour as a polygon ring in SVG units. */
function cmdsToRing(cmds: Cmd[], dx: number, s = 1, dy = 0): Ring {
  const ring: Ring = [];
  for (const { command, args: a } of cmds) {
    if (command === "moveTo" || command === "lineTo") {
      ring.push([dx + a[0]! * s, dy + (CAP - a[1]!) * s]);
    } else if (command !== "closePath") {
      throw new Error("Contour has curves; expected straight lines only");
    }
  }
  return ring;
}

function ringToD(ring: Ring): string {
  const pts = ring.slice();
  const first = pts[0]!;
  const last = pts[pts.length - 1]!;
  if (first[0] === last[0] && first[1] === last[1]) pts.pop();
  return pts.map((p, i) => `${i ? "L" : "M"}${fmt(p[0])} ${fmt(p[1])}`).join("") + "Z";
}

/**
 * Converts a polygon-clipping result back to path data. Runs of vertices that lie
 * on the given circle are replaced by true arcs, so suns stay perfectly round.
 */
const CIRCLE_SEGMENTS = 720;

function multiToD(mp: MultiPolygon, circle?: { cx: number; cy: number; r: number }): string {
  const out: string[] = [];
  for (const poly of mp) {
    for (const ringIn of poly) {
      const ring = ringIn.slice(0, -1); // drop the closing duplicate
      if (!circle) {
        out.push(ringToD(ring));
        continue;
      }
      const { cx, cy, r } = circle;
      const step = (Math.PI * 2) / CIRCLE_SEGMENTS;
      const angle = (p: Pair) => Math.atan2(p[1] - cy, p[0] - cx);
      const onCircle = (p: Pair) => Math.abs(Math.hypot(p[0] - cx, p[1] - cy) - r) < r * 0.002;
      const turn = (p: Pair, q: Pair) => {
        let a = angle(q) - angle(p);
        while (a > Math.PI) a -= Math.PI * 2;
        while (a <= -Math.PI) a += Math.PI * 2;
        return a;
      };
      // An edge belongs to the circle only if it joins two neighbouring samples;
      // a long straight edge between two points on the circle is a chord.
      const isArc = (p: Pair, q: Pair) =>
        onCircle(p) && onCircle(q) && Math.abs(turn(p, q)) < step * 1.05;
      const n = ring.length;
      const at = (i: number) => ring[((i % n) + n) % n]!;

      let start = -1;
      for (let i = 0; i < n; i++) {
        if (!isArc(at(i - 1), at(i))) {
          start = i;
          break;
        }
      }
      if (start < 0) {
        // The whole ring is the circle.
        out.push(
          `M${fmt(cx - r)} ${fmt(cy)}A${fmt(r)} ${fmt(r)} 0 1 0 ${fmt(cx + r)} ${fmt(cy)}` +
            `A${fmt(r)} ${fmt(r)} 0 1 0 ${fmt(cx - r)} ${fmt(cy)}Z`,
        );
        continue;
      }
      let d = `M${fmt(at(start)[0])} ${fmt(at(start)[1])}`;
      let i = 0;
      while (i < n) {
        const a = at(start + i);
        const b = at(start + i + 1);
        if (isArc(a, b)) {
          let k = i;
          let swept = 0;
          while (k < n && isArc(at(start + k), at(start + k + 1))) {
            swept += turn(at(start + k), at(start + k + 1));
            k++;
          }
          const end = at(start + k);
          const large = Math.abs(swept) > Math.PI ? 1 : 0;
          const sweep = swept > 0 ? 1 : 0;
          d += `A${fmt(r)} ${fmt(r)} 0 ${large} ${sweep} ${fmt(end[0])} ${fmt(end[1])}`;
          i = k;
        } else {
          if (i < n - 1) d += `L${fmt(b[0])} ${fmt(b[1])}`;
          i++;
        }
      }
      out.push(`${d}Z`);
    }
  }
  return out.join("");
}

function circleRing(cx: number, cy: number, r: number, n = CIRCLE_SEGMENTS): Ring {
  const ring: Ring = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    ring.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return ring;
}

function signedArea(ring: Ring): number {
  let a = 0;
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i]!;
    const q = ring[(i + 1) % ring.length]!;
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}

/** Offsets a simple polygon outward by g using mitred corners. */
function offsetRing(ring: Ring, g: number): Ring {
  const pts = ring.slice();
  // A positive shoelace area in y-down space means the ring runs clockwise on screen.
  const clockwise = signedArea(pts) > 0;
  const n = pts.length;
  const lines = pts.map((p, i) => {
    const q = pts[(i + 1) % n]!;
    const dx = q[0] - p[0];
    const dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    // Outward normal: to the left of travel for a clockwise ring in y-down space.
    const nx = (clockwise ? dy : -dy) / len;
    const ny = (clockwise ? -dx : dx) / len;
    return { p: [p[0] + nx * g, p[1] + ny * g] as Pair, d: [dx, dy] as Pair };
  });
  return lines.map((l, i) => {
    const prev = lines[(i - 1 + n) % n]!;
    // Intersect prev line and this line.
    const [x1, y1] = prev.p;
    const [dx1, dy1] = prev.d;
    const [x2, y2] = l.p;
    const [dx2, dy2] = l.d;
    const den = dx1 * dy2 - dy1 * dx2;
    if (Math.abs(den) < 1e-9) return l.p;
    const t = ((x2 - x1) * dy2 - (y2 - y1) * dx2) / den;
    return [x1 + dx1 * t, y1 + dy1 * t] as Pair;
  });
}

// ---------------------------------------------------------------------------
// Glyph layout
// ---------------------------------------------------------------------------
interface Box {
  ch: string;
  x: number;
  advance: number;
}

/**
 * Lays out text with the font's kerning plus extra tracking.
 * With `lambda`, each A loses its crossbar contour.
 */
function word(
  inst: fontkit.Font,
  text: string,
  tracking: number,
  opts: { lambda?: boolean; scale?: number; dy?: number; skipFirst?: boolean } = {},
) {
  const s = opts.scale ?? 1;
  const run = inst.layout(text);
  let x = 0;
  const parts: string[] = [];
  const boxes: Box[] = [];
  let minX = Infinity;
  let maxX = -Infinity;
  run.glyphs.forEach((g, i) => {
    let cs = contours(g.path);
    if (opts.lambda && text[i] === "A") cs = cs.slice(0, 1);
    if (opts.skipFirst && i === 0) cs = [];
    if (cs.length) {
      parts.push(cs.map((c) => cmdsToD(c, x, s, opts.dy ?? 0)).join(""));
      minX = Math.min(minX, x + g.path.bbox.minX * s);
      maxX = Math.max(maxX, x + g.path.bbox.maxX * s);
    }
    boxes.push({ ch: text[i]!, x, advance: g.advanceWidth * s });
    x += (run.positions[i]!.xAdvance + tracking) * s;
  });
  return { d: parts.join(""), minX, maxX, width: maxX - minX, boxes };
}

/**
 * Lambda outline (Anek A without its crossbar) as a polygon.
 * `extra` raises the apex to make a taller peak. The feet stay put, and the legs
 * are thinned slightly so their perpendicular stroke weight matches the other letters.
 */
function lambdaShape(inst: fontkit.Font, dx: number, extra = 0) {
  const A = inst.glyphForCodePoint(65);
  const ring = cmdsToRing(contours(A.path)[0]!, dx);
  // Ring order: 0 left outer foot, 1 apex top-left, 2 apex top-right, 3 right outer foot,
  // 4 right inner foot, 5 inner apex right, 6 inner apex left, 7 left inner foot.
  if (extra > 0) {
    const run = ring[1]![0] - ring[0]![0];
    const before = Math.cos(Math.atan(run / CAP));
    const after = Math.cos(Math.atan(run / (CAP + extra)));
    const legW = ring[7]![0] - ring[0]![0];
    const thin = legW - (legW * before) / after;
    for (const i of [1, 2, 5, 6]) ring[i] = [ring[i]![0], ring[i]![1] - extra];
    ring[7] = [ring[7]![0] - thin, ring[7]![1]];
    ring[4] = [ring[4]![0] + thin, ring[4]![1]];
  }
  // Silhouette: the outer hull (feet and apex), ignoring the open space between the legs.
  const hull: Ring = [ring[0]!, ring[1]!, ring[2]!, ring[3]!];
  return { ring, hull, advance: A.advanceWidth };
}

// ---------------------------------------------------------------------------
// A. Himalaya
// ---------------------------------------------------------------------------

/** How far the first peak rises above the cap line, as a share of the cap height. */
const SUMMIT_RISE = 0.42;

/**
 * A small sun beside the right shoulder of the tallest peak, slightly behind the
 * slope. Its centre sits on a line parallel to the slope; it is lowered until its
 * bottom clears the cap line (so it never touches the letters after the peak),
 * which keeps its top just below the summit. `cut` is the share of the radius the
 * slope hides; `gap` is the knockout that keeps the shapes apart at small sizes.
 */
function sunBesideSummit(
  L: ReturnType<typeof lambdaShape>,
  opts: { r: number; cut: number; gap: number; clearance: number },
) {
  const corner = L.ring[2]!; // top-right corner of the flat apex
  const foot = L.ring[3]!; // outer right foot
  const len = Math.hypot(foot[0] - corner[0], foot[1] - corner[1]);
  const dir: Pair = [(foot[0] - corner[0]) / len, (foot[1] - corner[1]) / len];
  const normal: Pair = [dir[1], -dir[0]]; // points up and out, away from the peak
  const dist = opts.r * (1 - opts.cut) + opts.gap;
  // Choose the point on the slope so that cy + r = -clearance.
  const cyTarget = -opts.clearance - opts.r;
  const t = (cyTarget - normal[1] * dist - corner[1]) / dir[1];
  const cx = corner[0] + dir[0] * t + normal[0] * dist;
  const cy = cyTarget;
  const visible = polygonClipping.difference(
    [circleRing(cx, cy, opts.r)],
    [offsetRing(L.hull, opts.gap)],
  );
  return { d: multiToD(visible, { cx, cy, r: opts.r }), cx, cy, r: opts.r };
}

const wInst = font.getVariation({ wdth: WORDMARK.wdth, wght: WORDMARK.wght });
const wordLambda = word(wInst, "ARYAVARTA", WORDMARK.tracking, { lambda: true });

// The first peak is the tallest, with the sun beside it; the rest of the word is the
// range continuing at cap height. That first peak and its sun are also the mark.
const firstA = wordLambda.boxes[0]!;
const summit = lambdaShape(wInst, firstA.x, CAP * SUMMIT_RISE);
const SUN = { r: CAP * 0.175, cut: 0.22, clearance: 90 };
const wordSun = sunBesideSummit(summit, { ...SUN, gap: 80 });
// Replace the first letter's path with the taller peak.
const restOfWord = word(wInst, "ARYAVARTA", WORDMARK.tracking, { lambda: true, skipFirst: true });
const summitTop = -CAP * SUMMIT_RISE;

const himalayaWordmark = {
  d: ringToD(summit.ring) + restOfWord.d,
  sun: wordSun.d,
  x: wordLambda.minX,
  y: summitTop,
  width: wordLambda.width,
  height: CAP - summitTop,
};
// The word with every peak at cap height and no sun, for the stacked lockup, where
// the mark above carries the summit and the sun.
const himalayaWordPlain = {
  d: wordLambda.d,
  x: wordLambda.minX,
  width: wordLambda.width,
  height: CAP,
};

// Mark: the tallest peak with its sun.
const mInst = font.getVariation({ wdth: MARK.wdth, wght: MARK.wght });
function himalayaMark(gap: number) {
  const L = lambdaShape(mInst, 0, CAP * SUMMIT_RISE);
  const sun = sunBesideSummit(L, { ...SUN, r: SUN.r * 1.12, gap });
  const xs = L.ring.map((p) => p[0]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs, sun.cx + sun.r);
  const top = -CAP * SUMMIT_RISE;
  return {
    lambda: ringToD(L.ring),
    sun: sun.d,
    x: minX,
    y: top,
    width: maxX - minX,
    height: CAP - top,
  };
}

// ---------------------------------------------------------------------------
// B. Jaali: an A built from the cells of a diamond lattice
// ---------------------------------------------------------------------------
function jaaliMark(rows: number[][], cellW: number, cellH: number, inset: number) {
  const cells: Ring[] = [];
  let accent = "";
  rows.forEach((cols, r) => {
    for (const c of cols) {
      const cx = c * cellW;
      const cy = r * cellH;
      const w = cellW - inset;
      const h = cellH - inset * (cellH / cellW);
      const ring: Ring = [
        [cx, cy - h],
        [cx + w, cy],
        [cx, cy + h],
        [cx - w, cy],
      ];
      if (r === 0) accent = ringToD(ring);
      else cells.push(ring);
    }
  });
  const allX = rows.flat();
  const minC = Math.min(...allX);
  const maxC = Math.max(...allX);
  const x = minC * cellW - cellW;
  const y = -cellH;
  return {
    cells: cells.map(ringToD).join(""),
    accent,
    x,
    y,
    width: (maxC - minC) * cellW + cellW * 2,
    height: (rows.length - 1) * cellH + cellH * 2,
  };
}

// Five rows: apex (the Haldi cell), shoulders, legs around the counter,
// a crossbar row, and feet.
const JAALI_FULL = [[0], [-1, 1], [-2, 2], [-3, -1, 1, 3], [-4, 4]];
// Four rows for favicon sizes: fewer, larger cells.
const JAALI_SMALL = [[0], [-1, 1], [-2, 0, 2], [-3, 3]];

// ---------------------------------------------------------------------------
// C. Block print: a rounded Neel block with a Haldi A
// ---------------------------------------------------------------------------
function roundedSquare(size: number, radius: number): string {
  const s = size;
  const r = radius;
  const k = 0.5523 * r; // circle approximation
  return [
    `M${fmt(r)} 0`,
    `L${fmt(s - r)} 0`,
    `C${fmt(s - r + k)} 0 ${fmt(s)} ${fmt(r - k)} ${fmt(s)} ${fmt(r)}`,
    `L${fmt(s)} ${fmt(s - r)}`,
    `C${fmt(s)} ${fmt(s - r + k)} ${fmt(s - r + k)} ${fmt(s)} ${fmt(s - r)} ${fmt(s)}`,
    `L${fmt(r)} ${fmt(s)}`,
    `C${fmt(r - k)} ${fmt(s)} 0 ${fmt(s - r + k)} 0 ${fmt(s - r)}`,
    `L0 ${fmt(r)}`,
    `C0 ${fmt(r - k)} ${fmt(r - k)} 0 ${fmt(r)} 0Z`,
  ].join("");
}

function blockMark() {
  const size = 2000;
  const radius = 440;
  const bInst = font.getVariation({ wdth: 110, wght: 800 });
  const A = bInst.glyphForCodePoint(65);
  const cs = contours(A.path);
  // Union the A's overlapping contours so it can also be cut out of the block.
  const scale = 0.95;
  const glyphW = (A.path.bbox.maxX - A.path.bbox.minX) * scale;
  const dx = (size - glyphW) / 2 - A.path.bbox.minX * scale;
  // Lifted slightly: a triangle's visual weight sits low, so true centre looks too low.
  const dy = (size - CAP * scale) / 2 - 24;
  const rings = cs.map((c) => [cmdsToRing(c, dx, scale, dy)]);
  const letter = polygonClipping.union(rings[0]!, ...rings.slice(1));
  // A thin printed border inside the block, like the edge lines of a hand-printed
  // textile. Drawn as a ring (outer square minus inner square) so it stays a fill.
  const inset = 150;
  const line = 44;
  const outer = roundedSquare(size - inset * 2, radius - inset * 0.8);
  const inner = roundedSquare(size - (inset + line) * 2, radius - (inset + line) * 0.8);
  const shift = (d: string, by: number) =>
    d.replace(/-?\d+(\.\d+)?/g, (n) => fmt(Number(n) + by));
  return {
    tile: roundedSquare(size, radius),
    letter: multiToD(letter),
    border: shift(outer, inset) + reverse(shift(inner, inset + line)),
    size,
  };
}

/** Reverses a closed path made of the commands roundedSquare emits (M, L, C, Z). */
function reverse(d: string): string {
  const segs = d.match(/[MLCZ][^MLCZ]*/g) ?? [];
  const pts: { cmd: string; nums: number[] }[] = segs
    .filter((s) => s[0] !== "Z")
    .map((s) => ({ cmd: s[0]!, nums: (s.slice(1).match(/-?\d+(\.\d+)?/g) ?? []).map(Number) }));
  // Collect the end point of each segment and rebuild in reverse order.
  const ends = pts.map((p) => p.nums.slice(-2) as [number, number]);
  let out = `M${fmt(ends[ends.length - 1]![0])} ${fmt(ends[ends.length - 1]![1])}`;
  for (let i = pts.length - 1; i > 0; i--) {
    const p = pts[i]!;
    const prevEnd = ends[i - 1]!;
    if (p.cmd === "C") {
      const [x1, y1, x2, y2] = p.nums;
      out += `C${fmt(x2!)} ${fmt(y2!)} ${fmt(x1!)} ${fmt(y1!)} ${fmt(prevEnd[0])} ${fmt(prevEnd[1])}`;
    } else {
      out += `L${fmt(prevEnd[0])} ${fmt(prevEnd[1])}`;
    }
  }
  return `${out}Z`;
}

// Plain caps wordmark used beside the Jaali and Block marks.
const capsWord = word(font.getVariation({ wdth: 120, wght: 640 }), "ARYAVARTA", 60);

// ---------------------------------------------------------------------------
// Descriptor and tagline (also paths)
// ---------------------------------------------------------------------------
const dInst = font.getVariation({ wdth: DESCRIPTOR.wdth, wght: DESCRIPTOR.wght });
const descriptor = word(dInst, "Technologies", DESCRIPTOR.tracking, { scale: DESCRIPTOR.scale });

const tInst = font.getVariation({ wdth: TAGLINE.wdth, wght: TAGLINE.wght });
const taglineA = word(tInst, "Rooted in wisdom.", TAGLINE.tracking);
const taglineB = word(tInst, "Engineered for tomorrow.", TAGLINE.tracking);

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------
const data = {
  cap: CAP,
  himalaya: {
    wordmark: himalayaWordmark,
    word: himalayaWordPlain,
    mark: himalayaMark(95),
    markSmall: himalayaMark(150),
  },
  jaali: {
    mark: jaaliMark(JAALI_FULL, 230, 330, 34),
    markSmall: jaaliMark(JAALI_SMALL, 280, 400, 48),
  },
  block: { mark: blockMark() },
  caps: { d: capsWord.d, x: capsWord.minX, width: capsWord.width, height: CAP },
  descriptor: {
    d: descriptor.d,
    x: descriptor.minX,
    width: descriptor.width,
    height: CAP * DESCRIPTOR.scale,
  },
  tagline: [
    { d: taglineA.d, x: taglineA.minX, width: taglineA.width },
    { d: taglineB.d, x: taglineB.minX, width: taglineB.width },
  ],
};

const round = (_k: string, v: unknown) => (typeof v === "number" ? r1(v) : v);
const ts = `// Generated by scripts/build-glyphs.ts from Anek Latin (SIL OFL 1.1).
// Do not edit by hand: change the script and run \`npm run glyphs\`.
// Units: font units (2000 per em), y down, cap line at y = 0, baseline at y = cap.

export const glyphs = ${JSON.stringify(data, round, 2)} as const;
`;
await mkdir(path.dirname(outFile), { recursive: true });
await writeFile(outFile, ts);
console.log(
  `Wrote ${path.relative(root, outFile)} (${(ts.length / 1024).toFixed(1)} KB). ` +
    `Wordmark ${r1(himalayaWordmark.width)} x ${r1(himalayaWordmark.height)}`,
);

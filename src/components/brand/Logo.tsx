import { type ReactNode, type SVGProps } from "react";

import { type LogoVariant, site } from "~/content/site";

import { glyphs } from "./glyphs.generated";

export type LogoLayout = "horizontal" | "stacked" | "mark";
/**
 * color:   Neel and Haldi, for light backgrounds.
 * reverse: white and Haldi, for Neel backgrounds.
 * white:   one colour, white.
 * neel:    one colour, Neel.
 */
export type LogoTone = "color" | "reverse" | "white" | "neel";

const NEEL = "#1C2B6B";
const HALDI = "#F2B33D";
const WHITE = "#FFFFFF";

interface Palette {
  ink: string;
  accent: string;
  muted: string;
}

const palettes: Record<LogoTone, Palette> = {
  color: { ink: NEEL, accent: HALDI, muted: "#48507A" },
  reverse: { ink: WHITE, accent: HALDI, muted: "#D2D5E1" },
  white: { ink: WHITE, accent: WHITE, muted: WHITE },
  neel: { ink: NEEL, accent: NEEL, muted: NEEL },
};

const CAP = glyphs.cap;

interface Part {
  x: number;
  y: number;
  width: number;
  height: number;
  node: ReactNode;
}

// ---------------------------------------------------------------------------
// Marks
// ---------------------------------------------------------------------------
function himalayaMark(p: Palette, small: boolean): Part {
  const m = small ? glyphs.himalaya.markSmall : glyphs.himalaya.mark;
  return {
    x: m.x,
    y: m.y,
    width: m.width,
    height: m.height,
    node: (
      <>
        <path d={m.sun} fill={p.accent} />
        <path d={m.lambda} fill={p.ink} />
      </>
    ),
  };
}

function jaaliMark(p: Palette, small: boolean): Part {
  const m = small ? glyphs.jaali.markSmall : glyphs.jaali.mark;
  return {
    x: m.x,
    y: m.y,
    width: m.width,
    height: m.height,
    node: (
      <>
        <path d={m.accent} fill={p.accent} />
        <path d={m.cells} fill={p.ink} />
      </>
    ),
  };
}

function blockMark(p: Palette, tone: LogoTone, small: boolean): Part {
  const m = glyphs.block.mark;
  // The printed border only shows at larger sizes; at icon sizes it would blur.
  const border = small ? "" : m.border;
  // One-colour versions cut the A (and border) out of the block so the background shows.
  const cutOut = tone === "white" || tone === "neel";
  const tile = tone === "reverse" ? HALDI : p.ink;
  const letter = tone === "reverse" ? NEEL : HALDI;
  return {
    x: 0,
    y: 0,
    width: m.size,
    height: m.size,
    node: cutOut ? (
      <path d={m.tile + m.letter + border} fill={p.ink} fillRule="evenodd" />
    ) : (
      <>
        <path d={m.tile} fill={tile} />
        <path d={m.letter + border} fill={letter} />
      </>
    ),
  };
}

function markFor(variant: LogoVariant, p: Palette, tone: LogoTone, small: boolean): Part {
  if (variant === "jaali") return jaaliMark(p, small);
  if (variant === "block") return blockMark(p, tone, small);
  return himalayaMark(p, small);
}

// ---------------------------------------------------------------------------
// Words
// ---------------------------------------------------------------------------
function himalayaWord(p: Palette, withSun: boolean): Part {
  if (!withSun) {
    const w = glyphs.himalaya.word;
    return { x: w.x, y: 0, width: w.width, height: CAP, node: <path d={w.d} fill={p.ink} /> };
  }
  const w = glyphs.himalaya.wordmark;
  return {
    x: w.x,
    y: w.y,
    width: w.width,
    height: w.height,
    node: (
      <>
        <path d={w.sun} fill={p.accent} />
        <path d={w.d} fill={p.ink} />
      </>
    ),
  };
}

function capsWord(p: Palette): Part {
  const w = glyphs.caps;
  return { x: w.x, y: 0, width: w.width, height: CAP, node: <path d={w.d} fill={p.ink} /> };
}

const DESCRIPTOR_DESCENT = 180;

function descriptor(p: Palette): Part {
  const d = glyphs.descriptor;
  return {
    x: d.x,
    y: 0,
    width: d.width,
    height: d.height,
    node: <path d={d.d} fill={p.muted} />,
  };
}

/** Places a part so its box starts at (x, y). */
function place(key: string, part: Part, x: number, y: number, scale = 1): ReactNode {
  const tx = Math.round((x - part.x * scale) * 10) / 10;
  const ty = Math.round((y - part.y * scale) * 10) / 10;
  const s = Math.round(scale * 10000) / 10000;
  return (
    <g key={key} transform={`translate(${tx} ${ty})${s === 1 ? "" : ` scale(${s})`}`}>
      {part.node}
    </g>
  );
}

// ---------------------------------------------------------------------------
// Lockups
// ---------------------------------------------------------------------------
interface Composition {
  width: number;
  height: number;
  /** y of the top of the viewBox (can be negative). */
  top: number;
  node: ReactNode;
}

function compose(
  variant: LogoVariant,
  layout: LogoLayout,
  tone: LogoTone,
  withDescriptor: boolean,
  small: boolean,
): Composition {
  const p = palettes[tone];

  if (layout === "mark") {
    const m = markFor(variant, p, tone, small);
    return { width: m.width, height: m.height, top: 0, node: place("mark", m, 0, 0) };
  }

  if (layout === "horizontal") {
    const nodes: ReactNode[] = [];
    let x = 0;
    let top = 0;
    let bottom = CAP;
    if (variant === "himalaya") {
      // The wordmark carries the sun, so the horizontal lockup is the wordmark itself.
      const w = himalayaWord(p, true);
      nodes.push(place("word", w, 0, w.y));
      x = w.width;
      top = w.y;
    } else {
      const m = markFor(variant, p, tone, small);
      const markH = CAP * 1.55;
      const s = markH / m.height;
      nodes.push(place("mark", m, 0, (CAP - markH) / 2, s));
      x = m.width * s + CAP * 0.55;
      const w = capsWord(p);
      nodes.push(place("word", w, x, 0));
      x += w.width;
      top = (CAP - markH) / 2;
      bottom = CAP - top;
    }
    if (withDescriptor) {
      const d = descriptor(p);
      x += CAP * 0.5;
      nodes.push(place("descriptor", d, x, CAP - d.height));
      x += d.width;
      bottom = Math.max(bottom, CAP + DESCRIPTOR_DESCENT);
    }
    return { width: x, height: bottom - top, top, node: <>{nodes}</> };
  }

  // Stacked: mark centred above the word, descriptor centred below.
  const word = variant === "himalaya" ? himalayaWord(p, false) : capsWord(p);
  const m = markFor(variant, p, tone, small);
  const markH = CAP * 2.2;
  const s = markH / m.height;
  const markW = m.width * s;
  const width = Math.max(word.width, markW);
  const nodes: ReactNode[] = [place("mark", m, (width - markW) / 2, 0, s)];
  let y = markH + CAP * 0.6;
  nodes.push(place("word", word, (width - word.width) / 2, y));
  y += CAP;
  if (withDescriptor) {
    const d = descriptor(p);
    y += CAP * 0.42;
    nodes.push(place("descriptor", d, (width - d.width) / 2, y));
    y += d.height + DESCRIPTOR_DESCENT;
  }
  return { width, height: y, top: 0, node: <>{nodes}</> };
}

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  variant?: LogoVariant;
  layout?: LogoLayout;
  tone?: LogoTone;
  /** Adds the quiet "Technologies" descriptor. */
  descriptor?: boolean;
  /** Uses the simplified mark drawn for favicon sizes. */
  small?: boolean;
  /** Accessible name. Without it the logo is hidden from assistive technology. */
  title?: string;
}

export function Logo({
  variant = site.logoVariant,
  layout = "horizontal",
  tone = "color",
  descriptor: withDescriptor = false,
  small = false,
  title,
  ...rest
}: LogoProps) {
  const c = compose(variant, layout, tone, withDescriptor, small);
  const pad = Math.round(c.height * 0.02);
  const vb = `${-pad} ${Math.round(c.top - pad)} ${Math.round(c.width + pad * 2)} ${Math.round(c.height + pad * 2)}`;
  const a11y = title
    ? { role: "img" as const, "aria-label": title }
    : { "aria-hidden": true as const, focusable: "false" as const };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={vb}
      width={Math.round((c.width + pad * 2) / 100)}
      height={Math.round((c.height + pad * 2) / 100)}
      {...a11y}
      {...rest}
    >
      {c.node}
    </svg>
  );
}

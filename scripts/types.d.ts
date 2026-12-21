// Minimal typings for the parts of fontkit and subset-font the scripts use.
// Neither package ships its own type definitions.

declare module "fontkit" {
  export interface Path {
    commands: { command: string; args: number[] }[];
    bbox: BBox;
    toSVG(): string;
    transform(a: number, b: number, c: number, d: number, e: number, f: number): Path;
    translate(x: number, y: number): Path;
    scale(sx: number, sy?: number): Path;
  }

  export interface BBox {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
    width: number;
    height: number;
  }

  export interface Glyph {
    id: number;
    name: string;
    codePoints: number[];
    path: Path;
    bbox: BBox;
    advanceWidth: number;
  }

  export interface GlyphPosition {
    xAdvance: number;
    yAdvance: number;
    xOffset: number;
    yOffset: number;
  }

  export interface GlyphRun {
    glyphs: Glyph[];
    positions: GlyphPosition[];
    advanceWidth: number;
  }

  export interface Font {
    unitsPerEm: number;
    ascent: number;
    descent: number;
    lineGap: number;
    capHeight: number;
    xHeight: number;
    numGlyphs: number;
    variationAxes: Record<string, { name: string; min: number; default: number; max: number }>;
    glyphForCodePoint(codePoint: number): Glyph;
    hasGlyphForCodePoint(codePoint: number): boolean;
    layout(text: string, features?: string[] | Record<string, boolean>): GlyphRun;
    getVariation(settings: Record<string, number>): Font;
  }

  export function create(buffer: Buffer | Uint8Array, postscriptName?: string): Font;
}

declare module "subset-font" {
  type Axis = number | { min: number; max: number; default?: number };
  interface Options {
    targetFormat?: "sfnt" | "woff" | "woff2" | "truetype";
    preserveNameIds?: number[];
    keepFeatures?: string[];
    variationAxes?: Record<string, Axis>;
    keepAllGlyphs?: boolean;
    noLayoutClosure?: boolean;
  }
  export default function subsetFont(
    buffer: Buffer | Uint8Array,
    text: string | undefined,
    options?: Options,
  ): Promise<Buffer>;
}

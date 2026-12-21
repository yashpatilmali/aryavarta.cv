/**
 * The hero ridge: one continuous line that reads as a Himalayan ridge and, left to
 * right, as a rising growth curve. Shared by the hero and the Open Graph image.
 */

type Point = readonly [number, number];

/** Desktop: 1440 x 360. The summit is at 78 % of the width. */
export const ridgeWide = {
  width: 1440,
  height: 360,
  points: [
    [0, 334],
    [58, 318],
    [104, 327],
    [166, 300],
    [212, 312],
    [268, 286],
    [316, 297],
    [372, 262],
    [410, 277],
    [452, 259],
    [502, 271],
    [560, 228],
    [604, 247],
    [648, 236],
    [700, 251],
    [760, 197],
    [802, 215],
    [846, 186],
    [892, 206],
    [952, 148],
    [990, 168],
    [1032, 138],
    [1074, 160],
    [1124, 70],
    [1162, 104],
    [1192, 95],
    [1240, 141],
    [1290, 128],
    [1342, 170],
    [1392, 157],
    [1440, 188],
  ] as const satisfies readonly Point[],
  summit: { x: 1124, y: 70 },
  sun: { cx: 1140, r: 50, restY: 54, startY: 210 },
};

/** Phones: 390 x 240, five peaks, same idea. */
export const ridgeNarrow = {
  width: 390,
  height: 240,
  points: [
    [0, 222],
    [36, 206],
    [66, 214],
    [104, 184],
    [134, 197],
    [174, 156],
    [204, 171],
    [240, 128],
    [264, 142],
    [306, 62],
    [330, 90],
    [352, 82],
    [390, 124],
  ] as const satisfies readonly Point[],
  summit: { x: 306, y: 62 },
  sun: { cx: 318, r: 30, restY: 50, startY: 180 },
};

export function ridgeLine(points: readonly Point[]): string {
  return points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
}

/** The line closed down to the bottom edge: the solid mountain that hides the sun. */
export function ridgeBody(points: readonly Point[], width: number, height: number): string {
  return `${ridgeLine(points)}L${width} ${height}L0 ${height}Z`;
}

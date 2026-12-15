/**
 * Positions of the dots in the home page's lifecycle figure, one set per stage, as pure geometry from a seed.
 * Signals are scattered, observations snap to a grid, findings light a few grid points, assessments pull those into a ring and intelligence lines them up inside a document.
 * Nothing here touches the DOM; components/site/LifecycleScroll.astro writes the positions as CSS custom properties and the stage switch moves the dots.
 */

import { seededRandom } from './signalField';

export type Point = { x: number; y: number };
export type LifecycleDot = { id: number; flagged: boolean; at: Point[] };
export type LifecycleFigure = { size: number; dots: LifecycleDot[]; doc: { x: number; y: number; w: number; h: number } };

/** The figure the home page draws: 36 dots on a 480 square, eight of them flagged (every fourth from the second), seed 11. */
export const LIFECYCLE_FIGURE = { size: 480, columns: 6, flagEvery: 4, flagOffset: 1, flagged: 8, seed: 11, margin: 48 };
export const RING_RADIUS = 92;
const DOC_WIDTH = 220;
const DOC_HEIGHT = 140;
const DOC_COLUMNS = 4;
const DOC_COLUMN_GAP = 52;
const DOC_ROW_GAP = 44;
const DOC_INSET_X = 32;
const DOC_INSET_Y = 48;

function scatter(size: number, margin: number, random: () => number): Point {
  return { x: margin + random() * (size - 2 * margin), y: margin + random() * (size - 2 * margin) };
}

function gridPoint(index: number, columns: number, size: number, margin: number): Point {
  const step = (size - 2 * margin) / (columns - 1);
  return { x: margin + (index % columns) * step, y: margin + Math.floor(index / columns) * step };
}

/** All dots with their five positions; the flagged ones end in the ring and then the document. */
export function buildLifecycleFigure(options = LIFECYCLE_FIGURE): LifecycleFigure {
  const { size, columns, flagEvery, flagOffset, seed, margin } = options;
  const flagCount = options.flagged;
  const random = seededRandom(seed);
  const count = columns * columns;
  const centre = size / 2;
  const flaggedIds = Array.from({ length: count }, (_, i) => i).filter((i) => i % flagEvery === flagOffset).slice(0, flagCount);
  const flagged = new Set(flaggedIds);
  const doc = { x: centre - DOC_WIDTH / 2, y: centre - DOC_HEIGHT / 2, w: DOC_WIDTH, h: DOC_HEIGHT };
  const dots: LifecycleDot[] = Array.from({ length: count }, (_, id) => {
    const signal = scatter(size, margin, random);
    const grid = gridPoint(id, columns, size, margin);
    if (!flagged.has(id)) return { id, flagged: false, at: [signal, grid, grid, grid, grid] };
    const k = flaggedIds.indexOf(id);
    const angle = (2 * Math.PI * k) / flaggedIds.length - Math.PI / 2;
    const ring = { x: centre + RING_RADIUS * Math.cos(angle), y: centre + RING_RADIUS * Math.sin(angle) };
    const row = { x: doc.x + DOC_INSET_X + (k % DOC_COLUMNS) * DOC_COLUMN_GAP, y: doc.y + DOC_INSET_Y + Math.floor(k / DOC_COLUMNS) * DOC_ROW_GAP };
    return { id, flagged: true, at: [signal, grid, grid, ring, row] };
  });
  return { size, dots, doc };
}

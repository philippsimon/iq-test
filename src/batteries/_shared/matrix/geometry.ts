/**
 * Pure SVG geometry for a matrix figure in a 100×100 box. Rotation is applied
 * to the vertex coordinates (not with a transform) so the hatching of striped
 * figures keeps the same direction in every cell: only the outline turns.
 */
import type { FigureSize, MatrixFigure, Shape } from './generator'

export type Glyph = { kind: 'circle'; cx: number; cy: number; r: number } | { kind: 'polygon'; points: string }

/** Slot centres and slot size for 1–4 copies of a figure. */
const LAYOUTS: Record<number, { centres: [number, number][]; slot: number }> = {
  1: { centres: [[50, 50]], slot: 84 },
  2: { centres: [[27, 50], [73, 50]], slot: 44 },
  3: { centres: [[50, 27], [27, 73], [73, 73]], slot: 44 },
  4: { centres: [[27, 27], [73, 27], [27, 73], [73, 73]], slot: 44 },
}

const SIZE_FACTOR: Record<FigureSize, number> = { small: 0.48, medium: 0.72, large: 0.96 }

function polygon(shape: Exclude<Shape, 'circle'>, cx: number, cy: number, r: number, rotation: number): string {
  let pts: [number, number][]
  if (shape === 'cross') {
    const a = r * 0.36
    pts = [
      [-a, -r], [a, -r], [a, -a], [r, -a], [r, a], [a, a],
      [a, r], [-a, r], [-a, a], [-r, a], [-r, -a], [-a, -a],
    ]
  } else {
    const corners = { triangle: 3, square: 4, pentagon: 5 }[shape]
    // Squares are drawn axis-aligned; other polygons point up at 0°.
    const offset = shape === 'square' ? Math.PI / 4 : 0
    // Triangles are drawn slightly larger so their area matches the others.
    const radius = shape === 'triangle' ? r * 1.12 : shape === 'square' ? r * 1.1 : r
    const dy = shape === 'triangle' ? radius * 0.25 : 0
    pts = Array.from({ length: corners }, (_, i) => {
      const t = offset + (2 * Math.PI * i) / corners
      return [radius * Math.sin(t), -radius * Math.cos(t) + dy] as [number, number]
    })
  }
  const rad = (rotation * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  return pts
    .map(([x, y]) => `${(cx + x * cos - y * sin).toFixed(2)},${(cy + x * sin + y * cos).toFixed(2)}`)
    .join(' ')
}

/** The glyphs (one per copy) that draw `figure` inside a 100×100 box. */
export function figureGlyphs(figure: MatrixFigure): Glyph[] {
  const layout = LAYOUTS[figure.count] ?? LAYOUTS[1]!
  const r = (layout.slot / 2) * SIZE_FACTOR[figure.size]
  return layout.centres.map(([cx, cy]) =>
    figure.shape === 'circle'
      ? { kind: 'circle', cx, cy, r }
      : { kind: 'polygon', points: polygon(figure.shape, cx, cy, r, figure.rotation) },
  )
}

/**
 * Original abstract symbols shared by the processing-speed subtests.
 * Drawn for this project on a 40×40 grid; they are not letters or digits and
 * are told apart by shape alone (all are drawn in the same ink colour).
 * Accessible names live in each subtest's locale file under `symbols.<id>`.
 */
export type SymbolFamily = 'round' | 'angular' | 'linear'

export interface SymbolShape {
  tag: 'circle' | 'path' | 'polygon' | 'polyline' | 'line' | 'rect'
  attrs: Record<string, string | number>
  /** Filled with ink instead of outlined. */
  filled?: boolean
}

export interface SymbolDef {
  id: string
  family: SymbolFamily
  shapes: SymbolShape[]
}

export const SYMBOLS: readonly SymbolDef[] = [
  // round
  {
    id: 'ring-dot',
    family: 'round',
    shapes: [
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 14 } },
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 4 }, filled: true },
    ],
  },
  {
    id: 'double-ring',
    family: 'round',
    shapes: [
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 15 } },
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 7 } },
    ],
  },
  {
    id: 'crescent',
    family: 'round',
    shapes: [{ tag: 'path', attrs: { d: 'M26 6 A15 15 0 1 0 26 34 A11 11 0 1 1 26 6 Z' }, filled: true }],
  },
  {
    id: 'half-disc',
    family: 'round',
    shapes: [
      { tag: 'path', attrs: { d: 'M5 20 A15 15 0 0 0 35 20 Z' }, filled: true },
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 15 } },
    ],
  },
  // angular
  {
    id: 'split-diamond',
    family: 'angular',
    shapes: [
      { tag: 'polygon', attrs: { points: '20,4 36,20 20,36 4,20' } },
      { tag: 'line', attrs: { x1: 4, y1: 20, x2: 36, y2: 20 } },
    ],
  },
  {
    id: 'triangle-dot',
    family: 'angular',
    shapes: [
      { tag: 'polygon', attrs: { points: '20,5 36,34 4,34' } },
      { tag: 'circle', attrs: { cx: 20, cy: 25, r: 3.5 }, filled: true },
    ],
  },
  {
    id: 'bow-tie',
    family: 'angular',
    shapes: [{ tag: 'polygon', attrs: { points: '5,8 20,20 5,32' }, filled: true }, { tag: 'polygon', attrs: { points: '35,8 20,20 35,32' } }],
  },
  {
    id: 'corner-square',
    family: 'angular',
    shapes: [
      { tag: 'rect', attrs: { x: 6, y: 6, width: 28, height: 28 } },
      { tag: 'rect', attrs: { x: 6, y: 6, width: 12, height: 12 }, filled: true },
    ],
  },
  // linear
  {
    id: 'wave',
    family: 'linear',
    shapes: [{ tag: 'path', attrs: { d: 'M3 20 C9 6 14 6 20 20 S31 34 37 20' } }],
  },
  {
    id: 'steps',
    family: 'linear',
    shapes: [{ tag: 'polyline', attrs: { points: '5,35 5,25 15,25 15,15 25,15 25,5 35,5' } }],
  },
  {
    id: 'rising-bars',
    family: 'linear',
    shapes: [
      { tag: 'rect', attrs: { x: 6, y: 26, width: 6, height: 9 }, filled: true },
      { tag: 'rect', attrs: { x: 17, y: 16, width: 6, height: 19 }, filled: true },
      { tag: 'rect', attrs: { x: 28, y: 5, width: 6, height: 30 }, filled: true },
    ],
  },
  {
    id: 'chevrons',
    family: 'linear',
    shapes: [
      { tag: 'polyline', attrs: { points: '6,20 20,8 34,20' } },
      { tag: 'polyline', attrs: { points: '6,33 20,21 34,33' } },
    ],
  },
]

export const SYMBOL_IDS: readonly string[] = SYMBOLS.map((s) => s.id)

export function getSymbol(id: string): SymbolDef {
  const s = SYMBOLS.find((x) => x.id === id)
  if (!s) throw new Error(`Unknown symbol: ${id}`)
  return s
}

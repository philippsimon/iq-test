import { createRng, type Rng } from '../../../../core/rng'
import {
  congruent,
  cut,
  growShape,
  hasNoHoles,
  isConnected,
  mirror,
  normalize,
  rotate,
  tilingTriples,
  type Cell,
  type Shape,
} from './polyomino'

/**
 * Visual puzzle items (original, procedurally generated).
 *
 * A random hole-free polyomino is the target. It is cut into three connected,
 * different, roughly equal pieces; three distractor pieces are added (mirror images of real pieces,
 * real pieces with one cell moved, or random shapes of similar size). A
 * solver checks that exactly one set of three pieces tiles the target
 * (rotation allowed, no mirroring, no overlap). Pieces are shown in random
 * order and, on later items, rotated.
 */
export interface PuzzleItem {
  id: string
  target: Shape
  /** Six pieces in display orientation. */
  pieces: Shape[]
  /** Sorted indices of the three pieces that form the target. */
  solution: number[]
}

export const ITEM_COUNT = 20
export const PIECE_COUNT = 6
export const PICK_COUNT = 3

/** Target size (cells) per scored item: easy → hard. */
export const AREAS = [8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 18] as const

type Rotation = 'none' | 'some' | 'all'

function rotationOf(i: number): Rotation {
  return i < 6 ? 'none' : i < 12 ? 'some' : 'all'
}

/** Same number of cells, one cell moved to another place on the outline. */
function tweak(rng: Rng, piece: Shape): Shape | null {
  const i = rng.int(0, piece.length - 1)
  const rest = piece.filter((_, j) => j !== i)
  const set = new Set(rest.map((c) => c.join()))
  const spots: Cell[] = []
  for (const [x, y] of rest)
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const) {
      const c: Cell = [x + dx, y + dy]
      if (!set.has(c.join()) && c.join() !== piece[i]!.join()) spots.push(c)
    }
  if (!spots.length) return null
  const out = [...rest, rng.pick(spots)]
  return isConnected(out) ? normalize(out) : null
}

function distractor(rng: Rng, real: Shape[]): Shape | null {
  const base = rng.pick(real)
  const kind = rng.int(0, 2)
  if (kind === 0) return congruent(mirror(base), base) ? null : mirror(base)
  if (kind === 1) return base.length >= 3 ? tweak(rng, base) : null
  const size = Math.max(2, base.length + rng.pick([0, 0, -1, 1]))
  return growShape(rng, size, 4, 4)
}

function makeItem(rng: Rng, id: string, area: number, rotation: Rotation): PuzzleItem {
  const box = area <= 9 ? 4 : area <= 13 ? 5 : 6
  const minPiece = area >= 12 ? 3 : 2
  for (;;) {
    const target = growShape(rng, area, box, box)
    if (!hasNoHoles(target)) continue
    const real = cut(rng, target, PICK_COUNT, minPiece)
    // three different pieces, so no piece can stand in for another
    if (!real || real.some((p, i) => real.some((q, j) => j > i && congruent(p, q)))) continue
    // roughly equal pieces, so no single piece gives the shape away
    if (real.some((p) => p.length > Math.ceil(area / 3) + 2)) continue
    const extra: Shape[] = []
    for (let attempt = 0; attempt < 60 && extra.length < PIECE_COUNT - PICK_COUNT; attempt++) {
      const d = distractor(rng, real)
      if (!d || d.length < 2) continue
      if ([...real, ...extra].some((p) => congruent(p, d))) continue
      extra.push(d)
    }
    if (extra.length < PIECE_COUNT - PICK_COUNT) continue
    const order = rng.shuffle([0, 1, 2, 3, 4, 5])
    const all = [...real, ...extra]
    const pieces = order.map((k) => {
      const turn = rotation === 'none' ? 0 : rotation === 'some' ? rng.pick([0, 0, 1, 2, 3]) : rng.int(1, 3)
      return rotate(all[k]!, turn)
    })
    const solution = order.map((k, i) => (k < PICK_COUNT ? i : -1)).filter((i) => i >= 0)
    const triples = tilingTriples(target, pieces)
    if (triples.length !== 1 || triples[0]!.join() !== solution.join()) continue
    return { id, target, pieces, solution }
  }
}

export function generateItems(seed: number): PuzzleItem[] {
  const rng = createRng(seed ^ 0x5a5a)
  return AREAS.map((area, i) => makeItem(rng, `vp-${i + 1}`, area, rotationOf(i)))
}

export function generatePractice(seed: number): PuzzleItem[] {
  const rng = createRng(seed ^ 0x7e57)
  return [makeItem(rng, 'vp-p1', 8, 'none'), makeItem(rng, 'vp-p2', 8, 'some')]
}

/** 1 point only if exactly the three correct pieces are selected. */
export function scoreSelection(item: PuzzleItem, selected: readonly number[]): 0 | 1 {
  const s = [...selected].sort((a, b) => a - b)
  return s.length === PICK_COUNT && s.join() === item.solution.join() ? 1 : 0
}

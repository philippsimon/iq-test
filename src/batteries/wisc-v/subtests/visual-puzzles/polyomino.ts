/**
 * Polyominoes on a square grid: normalisation, rotation (no mirroring),
 * random growth, cutting a shape into connected pieces, and a small exact
 * tiling solver. Coordinates are [x, y] with y pointing down.
 */
import type { Rng } from '../../../../core/rng'

export type Cell = readonly [number, number]
export type Shape = Cell[]

const key = (c: Cell) => `${c[0]},${c[1]}`
const NEIGHBOURS: readonly Cell[] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
]

/** Shift to the origin and sort row by row, so equal shapes compare equal. */
export function normalize(shape: readonly Cell[]): Shape {
  const minX = Math.min(...shape.map((c) => c[0]))
  const minY = Math.min(...shape.map((c) => c[1]))
  return shape
    .map((c) => [c[0] - minX, c[1] - minY] as Cell)
    .sort((a, b) => a[1] - b[1] || a[0] - b[0])
}

export const sameShape = (a: readonly Cell[], b: readonly Cell[]) =>
  a.length === b.length && normalize(a).every((c, i) => key(c) === key(normalize(b)[i]!))

/** Quarter turn clockwise (on screen, y down), normalised. */
export function rotate(shape: readonly Cell[], quarterTurns = 1): Shape {
  let out: Cell[] = [...shape]
  for (let i = 0; i < ((quarterTurns % 4) + 4) % 4; i++) out = out.map(([x, y]) => [-y, x] as Cell)
  return normalize(out)
}

export const mirror = (shape: readonly Cell[]): Shape => normalize(shape.map(([x, y]) => [-x, y] as Cell))

/** The distinct rotations of a shape (1, 2 or 4). */
export function rotations(shape: readonly Cell[]): Shape[] {
  const out: Shape[] = []
  for (let q = 0; q < 4; q++) {
    const r = rotate(shape, q)
    if (!out.some((s) => sameShape(s, r))) out.push(r)
  }
  return out
}

/** Equal up to rotation (mirror images are different pieces). */
export const congruent = (a: readonly Cell[], b: readonly Cell[]) =>
  a.length === b.length && rotations(a).some((r) => sameShape(r, b))

export function isConnected(shape: readonly Cell[]): boolean {
  if (shape.length === 0) return false
  const set = new Set(shape.map(key))
  const seen = new Set([key(shape[0]!)])
  const stack: Cell[] = [shape[0]!]
  while (stack.length) {
    const [x, y] = stack.pop()!
    for (const [dx, dy] of NEIGHBOURS) {
      const k = key([x + dx, y + dy])
      if (set.has(k) && !seen.has(k)) {
        seen.add(k)
        stack.push([x + dx, y + dy])
      }
    }
  }
  return seen.size === shape.length
}

/** True if the empty space around the shape is one region (the shape has no holes). */
export function hasNoHoles(shape: readonly Cell[]): boolean {
  const s = normalize(shape)
  const set = new Set(s.map(key))
  const w = Math.max(...s.map((c) => c[0])) + 1
  const h = Math.max(...s.map((c) => c[1])) + 1
  const empty: Cell[] = []
  for (let x = -1; x <= w; x++) for (let y = -1; y <= h; y++) if (!set.has(key([x, y]))) empty.push([x, y])
  return isConnected(empty)
}

export const width = (s: readonly Cell[]) => Math.max(...s.map((c) => c[0])) - Math.min(...s.map((c) => c[0])) + 1
export const height = (s: readonly Cell[]) => Math.max(...s.map((c) => c[1])) - Math.min(...s.map((c) => c[1])) + 1

/** Grow a random connected shape of `size` cells inside a `maxW` × `maxH` box. */
export function growShape(rng: Rng, size: number, maxW: number, maxH: number): Shape {
  const cells: Cell[] = [[0, 0]]
  const set = new Set([key([0, 0])])
  while (cells.length < size) {
    const [x, y] = rng.pick(cells)
    const [dx, dy] = rng.pick(NEIGHBOURS)
    const c: Cell = [x + dx, y + dy]
    if (set.has(key(c))) continue
    const next = [...cells, c]
    if (width(next) > maxW || height(next) > maxH) continue
    cells.push(c)
    set.add(key(c))
  }
  return normalize(cells)
}

/**
 * Cut `shape` into `count` connected pieces of at least `minSize` cells by
 * growing regions from random seed cells. Returns null if the cut failed.
 */
export function cut(rng: Rng, shape: readonly Cell[], count: number, minSize: number): Shape[] | null {
  const owner = new Map<string, number>()
  const seeds = rng.sample(shape, count)
  seeds.forEach((c, i) => owner.set(key(c), i))
  const inShape = new Set(shape.map(key))
  let guard = 0
  while (owner.size < shape.length && guard++ < 10_000) {
    // pick a random owned cell and claim a random free neighbour for its piece
    const c = rng.pick(shape.filter((x) => owner.has(key(x))))
    const [dx, dy] = rng.pick(NEIGHBOURS)
    const n: Cell = [c[0] + dx, c[1] + dy]
    if (inShape.has(key(n)) && !owner.has(key(n))) owner.set(key(n), owner.get(key(c))!)
  }
  if (owner.size < shape.length) return null
  const pieces = Array.from({ length: count }, (_, i) => shape.filter((c) => owner.get(key(c)) === i))
  if (pieces.some((p) => p.length < minSize || !isConnected(p))) return null
  return pieces.map(normalize)
}

/** Can `pieces` (each used once, rotation allowed, no mirroring) exactly cover `target`? */
export function canTile(target: readonly Cell[], pieces: readonly (readonly Cell[])[]): boolean {
  if (pieces.reduce((n, p) => n + p.length, 0) !== target.length) return false
  const order = normalize(target)
  const free = new Set(order.map(key))
  const variants = pieces.map(rotations)
  const used = pieces.map(() => false)
  const solve = (): boolean => {
    const first = order.find((c) => free.has(key(c)))
    if (!first) return true
    for (let p = 0; p < pieces.length; p++) {
      if (used[p]) continue
      for (const r of variants[p]!) {
        // r[0] is the piece's first cell in row order; it must cover `first`.
        const dx = first[0] - r[0]![0]
        const dy = first[1] - r[0]![1]
        const placed = r.map(([x, y]) => key([x + dx, y + dy]))
        if (!placed.every((k) => free.has(k))) continue
        placed.forEach((k) => free.delete(k))
        used[p] = true
        if (solve()) return true
        used[p] = false
        placed.forEach((k) => free.add(k))
      }
    }
    return false
  }
  return solve()
}

/** All index triples of `pieces` that tile `target`. */
export function tilingTriples(target: readonly Cell[], pieces: readonly (readonly Cell[])[]): number[][] {
  const out: number[][] = []
  for (let a = 0; a < pieces.length; a++)
    for (let b = a + 1; b < pieces.length; b++)
      for (let c = b + 1; c < pieces.length; c++)
        if (canTile(target, [pieces[a]!, pieces[b]!, pieces[c]!])) out.push([a, b, c])
  return out
}

/** Outline segments (cell edges with no neighbour) as [x1, y1, x2, y2]. */
export function outline(shape: readonly Cell[]): [number, number, number, number][] {
  const set = new Set(shape.map(key))
  const segs: [number, number, number, number][] = []
  for (const [x, y] of shape) {
    if (!set.has(key([x, y - 1]))) segs.push([x, y, x + 1, y])
    if (!set.has(key([x, y + 1]))) segs.push([x, y + 1, x + 1, y + 1])
    if (!set.has(key([x - 1, y]))) segs.push([x, y, x, y + 1])
    if (!set.has(key([x + 1, y]))) segs.push([x + 1, y, x + 1, y + 1])
  }
  return segs
}

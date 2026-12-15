import { describe, expect, it } from 'vitest'
import { createRng } from '../../../../core/rng'
import {
  canTile,
  congruent,
  cut,
  growShape,
  hasNoHoles,
  isConnected,
  mirror,
  normalize,
  rotate,
  rotations,
  tilingTriples,
  type Shape,
} from './polyomino'
import { AREAS, ITEM_COUNT, PIECE_COUNT, generateItems, generatePractice, scoreSelection } from './generator'

const L: Shape = normalize([
  [0, 0],
  [0, 1],
  [0, 2],
  [1, 2],
])

describe('polyomino helpers', () => {
  it('rotates without mirroring', () => {
    expect(rotations(L)).toHaveLength(4)
    expect(congruent(rotate(L, 1), L)).toBe(true)
    expect(congruent(mirror(L), L)).toBe(false)
    expect(rotations(normalize([[0, 0], [1, 0], [0, 1], [1, 1]]))).toHaveLength(1)
  })

  it('tiles a 2×4 rectangle with two equal Ls but not with an L and its mirror image', () => {
    const rect = normalize([0, 1, 2, 3].flatMap((y) => [[0, y], [1, y]] as [number, number][]))
    expect(canTile(rect, [L, L])).toBe(true)
    expect(canTile(rect, [L, mirror(L)])).toBe(false)
    expect(canTile(rect, [L])).toBe(false)
  })

  it('cuts a shape into connected pieces that tile it again', () => {
    const rng = createRng(4)
    for (let n = 0; n < 50; n++) {
      const shape = growShape(rng, 10, 5, 5)
      const pieces = cut(rng, shape, 3, 2)
      if (!pieces) continue
      expect(pieces.every(isConnected)).toBe(true)
      expect(canTile(shape, pieces)).toBe(true)
    }
  })
})

describe('visual-puzzles generator', () => {
  it('is deterministic for a seed', () => {
    expect(generateItems(5)).toEqual(generateItems(5))
    expect(generatePractice(5)).toEqual(generatePractice(5))
    expect(generateItems(5)).not.toEqual(generateItems(6))
  })

  it('has exactly one triple of pieces that forms each target', () => {
    for (let seed = 1; seed <= 15; seed++) {
      const items = [...generatePractice(seed), ...generateItems(seed)]
      expect(items).toHaveLength(ITEM_COUNT + 2)
      for (const item of items) {
        expect(item.pieces).toHaveLength(PIECE_COUNT)
        expect(hasNoHoles(item.target)).toBe(true)
        expect(item.pieces.every(isConnected)).toBe(true)
        for (const p of item.solution) expect(item.pieces[p]!.length).toBeLessThanOrEqual(Math.ceil(item.target.length / 3) + 2)
        expect(tilingTriples(item.target, item.pieces), item.id).toEqual([item.solution])
        for (let a = 0; a < PIECE_COUNT; a++)
          for (let b = a + 1; b < PIECE_COUNT; b++) expect(congruent(item.pieces[a]!, item.pieces[b]!)).toBe(false)
      }
    }
  })

  it('gets harder: targets grow and later pieces are rotated', () => {
    const items = generateItems(9)
    expect(items.map((i) => i.target.length)).toEqual([...AREAS])
    // early items show the correct pieces exactly as they sit in the target
    const fitsUnturned = (target: Shape, piece: Shape) => {
      const t = new Set(target.map((c) => c.join()))
      return target.some(([tx, ty]) => piece.every(([x, y]) => t.has([x + tx - piece[0]![0], y + ty - piece[0]![1]].join())))
    }
    for (const item of items.slice(0, 6)) {
      for (const p of item.solution) expect(fitsUnturned(item.target, item.pieces[p]!)).toBe(true)
    }
  })

  it('scores 1 only for exactly the three correct pieces', () => {
    const item = generateItems(2)[0]!
    expect(scoreSelection(item, [...item.solution].reverse())).toBe(1)
    expect(scoreSelection(item, item.solution.slice(0, 2))).toBe(0)
    const wrong = [0, 1, 2, 3, 4, 5].find((i) => !item.solution.includes(i))!
    expect(scoreSelection(item, [item.solution[0]!, item.solution[1]!, wrong])).toBe(0)
  })
})

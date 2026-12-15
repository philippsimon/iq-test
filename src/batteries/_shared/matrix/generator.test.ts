import { describe, expect, it, vi } from 'vitest'
import { createRng } from '../../../core/rng'
import {
  ATTRIBUTES,
  attributeDistance,
  centralityGuessRate,
  cellFigure,
  generateMatrixItem,
  generateMatrixItems,
  makeRules,
  satisfiesRules,
  visualKey,
  type Attribute,
  type MatrixFigure,
  type MatrixItem,
  type MatrixSpec,
} from './generator'
import { figureGlyphs } from './geometry'

const SPECS: MatrixSpec[] = [
  { size: 2, varying: 1 },
  { size: 2, varying: 2 },
  { size: 3, varying: 1 },
  { size: 3, varying: 2, minDistribution: 1 },
  { size: 3, varying: 3, minDistribution: 2 },
  { size: 3, varying: 4, minDistribution: 3 },
]

type Value = string | number

/**
 * Solves one attribute from the visible cells only, without looking at the
 * rules: every rule family that fits the visible cells must predict the same
 * missing value, otherwise the item would be ambiguous.
 */
function solveAttribute(g: (Value | undefined)[][], n: number): Value[] {
  const predictions: Value[] = []
  if (n === 2) {
    if (g[1]![0] === g[0]![0]) predictions.push(g[0]![1]!) // rows repeat
    if (g[0]![1] === g[0]![0]) predictions.push(g[1]![0]!) // columns repeat
    return predictions
  }
  const row = (r: number) => g[r]!
  const visible = g.flat().filter((v) => v !== undefined)
  if (visible.every((v) => v === visible[0])) predictions.push(visible[0]!)
  if ([0, 1, 2].every((c) => (c < 2 ? row(2)[c] === row(0)[c] : true) && row(1)[c] === row(0)[c])) {
    predictions.push(row(0)[2]!) // every row is the same sequence
  }
  if ([0, 1, 2].every((r) => row(r)[1] === row(r)[0] && (r < 2 ? row(r)[2] === row(r)[0] : true))) {
    predictions.push(row(2)[0]!) // every column is the same sequence
  }
  const set0 = new Set(row(0))
  const set1 = new Set(row(1))
  const last = [row(2)[0], row(2)[1]]
  const latin =
    set0.size === 3 &&
    [...set1].every((v) => set0.has(v)) &&
    set1.size === 3 &&
    last.every((v) => set0.has(v!)) &&
    last[0] !== last[1] &&
    [0, 1].every((c) => new Set([row(0)[c], row(1)[c], row(2)[c]]).size === 3)
  if (latin) predictions.push([...set0].find((v) => !last.includes(v))!)
  return predictions
}

function solve(item: MatrixItem): Partial<MatrixFigure> {
  const n = item.stem.size
  const out: Record<string, Value> = {}
  for (const attr of ATTRIBUTES) {
    const g = Array.from({ length: n }, (_, r) =>
      Array.from({ length: n }, (_, c) => item.stem.cells[r * n + c]?.[attr]),
    )
    const predictions = new Set(solveAttribute(g, n))
    expect(predictions.size, `${item.id} ${attr}: ${JSON.stringify(g)}`).toBe(1)
    out[attr] = [...predictions][0]!
  }
  return out as Partial<MatrixFigure>
}

function manyItems(): MatrixItem[] {
  const items: MatrixItem[] = []
  for (let seed = 1; seed <= 60; seed++) {
    const rng = createRng(seed)
    for (const [i, spec] of SPECS.entries()) {
      items.push(generateMatrixItem(rng, spec, seed % 2 ? 5 : 6, `s${seed}-${i}`))
    }
  }
  return items
}

describe('matrix generator', () => {
  const items = manyItems()

  it('is deterministic for a seed and does not use Math.random', () => {
    const spy = vi.spyOn(Math, 'random')
    expect(generateMatrixItems(7, SPECS, 5, 'x')).toEqual(generateMatrixItems(7, SPECS, 5, 'x'))
    expect(generateMatrixItems(7, SPECS, 5, 'x')).not.toEqual(generateMatrixItems(8, SPECS, 5, 'x'))
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('misses exactly the bottom-right cell', () => {
    for (const item of items) {
      const n = item.stem.size
      expect(item.stem.cells).toHaveLength(n * n)
      expect(item.stem.cells.findIndex((c) => c === null)).toBe(n * n - 1)
      expect(item.stem.cells.filter((c) => c === null)).toHaveLength(1)
    }
  })

  it('the visible cells determine the answer uniquely (independent solver)', () => {
    for (const item of items) {
      const answer = item.options[item.correctIndex]!
      const solved = solve(item) as MatrixFigure
      expect(visualKey(solved), item.id).toBe(visualKey(answer))
      expect(satisfiesRules(item.stem, answer)).toBe(true)
    }
  })

  it('distractors differ from the answer in one or two attributes and never satisfy the rules', () => {
    for (const item of items) {
      const answer = item.options[item.correctIndex]!
      const keys = item.options.map(visualKey)
      expect(new Set(keys).size, item.id).toBe(item.options.length)
      item.options.forEach((o, i) => {
        if (i === item.correctIndex) return
        expect([1, 2]).toContain(attributeDistance(o, answer))
        expect(satisfiesRules(item.stem, o)).toBe(false)
        expect(visualKey(o)).not.toBe(visualKey(solve(item) as MatrixFigure))
      })
    }
  })

  it('mixes one- and two-attribute distractors and spreads the answer position', () => {
    const changes = items.flatMap((item) =>
      item.options.filter((_, i) => i !== item.correctIndex).map((o) => attributeDistance(o, item.options[item.correctIndex]!)),
    )
    expect(changes.filter((d) => d === 1).length).toBeGreaterThan(changes.length * 0.25)
    expect(changes.filter((d) => d === 2).length).toBeGreaterThan(changes.length * 0.25)
    const positions = new Set(items.map((i) => i.correctIndex))
    expect(positions.size).toBe(6)
  })

  it('does not let "pick the most typical option" find the answer more often than chance', () => {
    const rate = items.reduce((sum, i) => sum + centralityGuessRate(i.options, i.correctIndex), 0) / items.length
    const chance = items.reduce((sum, i) => sum + 1 / i.options.length, 0) / items.length
    expect(rate).toBeLessThan(chance + 0.08)
    expect(rate).toBeGreaterThan(chance - 0.1)
  })

  it('varies exactly the requested number of attributes with the requested rule types', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const rng = createRng(seed)
      for (const spec of SPECS) {
        const rules = makeRules(rng, spec)
        const varying = ATTRIBUTES.filter((a) => rules[a].kind !== 'constant')
        expect(varying).toHaveLength(spec.varying)
        const dist = varying.filter((a) => rules[a].kind === 'distribution')
        if (spec.size === 2) expect(dist).toHaveLength(0)
        else expect(dist.length).toBeGreaterThanOrEqual(spec.minDistribution ?? 0)
        // A varying rotation is always shown on a triangle, so every turn is visible.
        if (rules.rotation.kind !== 'constant') expect(rules.shape).toEqual({ kind: 'constant', value: 0 })
      }
    }
  })

  it('distribution rules form a Latin square and every cell looks different from a rule violation', () => {
    const rng = createRng(3)
    for (let k = 0; k < 50; k++) {
      const rules = makeRules(rng, { size: 3, varying: 3, minDistribution: 3 })
      for (const attr of ATTRIBUTES.filter((a) => rules[a].kind === 'distribution') as Attribute[]) {
        for (let i = 0; i < 3; i++) {
          expect(new Set([0, 1, 2].map((c) => cellFigure(rules, i, c)[attr])).size).toBe(3)
          expect(new Set([0, 1, 2].map((r) => cellFigure(rules, r, i)[attr])).size).toBe(3)
        }
      }
    }
  })

  it('draws one glyph per element inside the 100×100 box', () => {
    for (const item of items.slice(0, 40)) {
      for (const o of item.options) {
        const glyphs = figureGlyphs(o)
        expect(glyphs).toHaveLength(o.count)
        for (const g of glyphs) {
          const coords =
            g.kind === 'circle'
              ? [g.cx - g.r, g.cx + g.r, g.cy - g.r, g.cy + g.r]
              : g.points.split(/[ ,]/).map(Number)
          for (const v of coords) {
            expect(v).toBeGreaterThanOrEqual(0)
            expect(v).toBeLessThanOrEqual(100)
          }
        }
      }
    }
  })
})

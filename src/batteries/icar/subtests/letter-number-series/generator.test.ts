import { describe, expect, it } from 'vitest'
import {
  FAMILY_RANK,
  ITEM_COUNT,
  OPTION_COUNT,
  fittingPredictions,
  generateItems,
  generatePractice,
  isValidSeries,
  type SeriesItem,
} from './generator'
import definition from './index'

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 1)

const pos = (ch: string) => ch.charCodeAt(0) - 64
const diffs = (xs: number[]) => xs.slice(1).map((x, i) => x - xs[i]!)
const allEqual = (xs: number[]) => xs.every((x) => x === xs[0])

/** Splits displayed terms (incl. answer) into numeric component lists. */
function componentsOf(item: SeriesItem): number[][] {
  const terms = [...item.stem.terms, item.options[item.correctIndex]!]
  if (item.stem.kind === 'letter') return [terms.map(pos)]
  if (item.stem.kind === 'combined') {
    return [terms.map((t) => pos(t[0]!)), terms.map((t) => Number(t.slice(1)))]
  }
  return [terms.map(Number)]
}

/** Checks the rule family's defining property directly on the displayed values. */
function followsRule(item: SeriesItem): boolean {
  const rule = item.stem.rule
  const comps = componentsOf(item)
  const v = comps[0]!
  switch (rule.family) {
    case 'constant':
      return allEqual(diffs(v)) && v[1]! - v[0]! === rule.step
    case 'interleaved': {
      const ev = v.filter((_, i) => i % 2 === 0)
      const od = v.filter((_, i) => i % 2 === 1)
      return allEqual(diffs(ev)) && allEqual(diffs(od)) && diffs(ev)[0] === rule.a.step && diffs(od)[0] === rule.b.step
    }
    case 'growing':
    case 'second-order': {
      const d2 = diffs(diffs(v))
      const stepOk = rule.family === 'growing' ? Math.abs(rule.increment) === 1 : rule.increment >= 2
      return allEqual(d2) && d2[0] === rule.increment && stepOk
    }
    case 'multiply':
      return v.every((x, i) => i === 0 || x === v[i - 1]! * rule.factor)
    case 'combined':
      return allEqual(diffs(comps[0]!)) && allEqual(diffs(comps[1]!))
    case 'alternating-ops':
      return v.every((x, i) => {
        if (i === 0) return x === rule.start
        const { op, value } = rule.ops[(i - 1) % 2]!
        const prev = v[i - 1]!
        return x === (op === '+' ? prev + value : op === '-' ? prev - value : prev * value)
      })
  }
}

describe('letter-number-series generator', () => {
  it('registers in the icar battery under LN', () => {
    expect(definition).toMatchObject({ id: 'letter-number-series', batteryId: 'icar', indexArea: 'LN', order: 20 })
  })

  it('is deterministic for a seed and varies between seeds', () => {
    expect(generateItems(42)).toEqual(generateItems(42))
    expect(generatePractice(42)).toEqual(generatePractice(42))
    expect(generateItems(1)).not.toEqual(generateItems(2))
  })

  it('makes 12 scored items and 1 practice item with 6 options and 5–7 terms', () => {
    for (const seed of SEEDS) {
      const items = [...generateItems(seed), ...generatePractice(seed)]
      expect(items).toHaveLength(ITEM_COUNT + 1)
      expect(ITEM_COUNT).toBe(12)
      for (const item of items) {
        expect(item.options).toHaveLength(OPTION_COUNT)
        expect(item.correctIndex).toBeGreaterThanOrEqual(0)
        expect(item.correctIndex).toBeLessThan(OPTION_COUNT)
        expect(item.stem.terms.length).toBeGreaterThanOrEqual(5)
        expect(item.stem.terms.length).toBeLessThanOrEqual(7)
      }
    }
  })

  it("every item's answer follows its rule", () => {
    for (const seed of SEEDS) {
      for (const item of [...generateItems(seed), ...generatePractice(seed)]) {
        expect(followsRule(item), `${seed} ${item.id} ${JSON.stringify(item.stem)}`).toBe(true)
        expect(isValidSeries(item.stem.rule, item.stem.terms.length)).toBe(true)
      }
    }
  })

  it('the answer is unique: every simple model that fits the terms predicts it', () => {
    for (const seed of SEEDS) {
      for (const item of generateItems(seed)) {
        const answer = componentsOf(item).map((c) => c[c.length - 1]!)
        componentsOf(item).forEach((c, k) => {
          for (const p of fittingPredictions(c.slice(0, -1))) expect(p).toBe(answer[k])
        })
      }
    }
  })

  it('options are distinct and exactly one is correct', () => {
    for (const seed of SEEDS) {
      for (const item of generateItems(seed)) {
        expect(new Set(item.options).size).toBe(OPTION_COUNT)
        const correct = item.options[item.correctIndex]!
        expect(item.options.filter((o) => o === correct)).toHaveLength(1)
      }
    }
  })

  it('options have the same format as the terms', () => {
    const formats = { number: /^\d+$/, letter: /^[A-Z]$/, combined: /^[A-Z]\d+$/ }
    for (const seed of SEEDS) {
      for (const item of generateItems(seed)) {
        for (const t of [...item.stem.terms, ...item.options]) expect(t).toMatch(formats[item.stem.kind])
      }
    }
  })

  it('letters stay within A–Z (no umlauts or other characters)', () => {
    for (const seed of SEEDS) {
      for (const item of generateItems(seed)) {
        if (item.stem.kind === 'number') continue
        for (const t of [...item.stem.terms, ...item.options]) expect(t[0]).toMatch(/^[A-Z]$/)
      }
    }
  })

  it('items are ordered by difficulty and mix numbers and letters', () => {
    for (const seed of SEEDS.slice(0, 20)) {
      const items = generateItems(seed)
      const ranks = items.map((i) => FAMILY_RANK[i.stem.rule.family])
      expect(ranks).toEqual([...ranks].sort((a, b) => a - b))
      expect(items.map((i) => i.stem.level)).toEqual(items.map((_, k) => k + 1))
      const kinds = new Set(items.map((i) => i.stem.kind))
      expect(kinds).toEqual(new Set(['number', 'letter', 'combined']))
    }
  })

  it('covers every rule family', () => {
    const families = new Set(generateItems(7).map((i) => i.stem.rule.family))
    expect(families).toEqual(new Set(Object.keys(FAMILY_RANK)))
  })

  it('practice item is an easy constant-step series', () => {
    expect(generatePractice(3)[0]!.stem.rule.family).toBe('constant')
  })

  it('the correct position is spread over the options', () => {
    const counts = Array(OPTION_COUNT).fill(0)
    for (const seed of SEEDS) for (const item of generateItems(seed)) counts[item.correctIndex]++
    for (const c of counts) expect(c).toBeGreaterThan(SEEDS.length) // ~ 600 each expected
  })

  it('fittingPredictions detects simple models', () => {
    expect(fittingPredictions([2, 4, 6, 8, 10])).toContain(12)
    expect(fittingPredictions([3, 6, 12, 24, 48])).toContain(96)
    expect(fittingPredictions([1, 2, 4, 7, 11])).toContain(16)
    expect(fittingPredictions([1, 20, 3, 18, 5, 16])).toContain(7)
  })
})

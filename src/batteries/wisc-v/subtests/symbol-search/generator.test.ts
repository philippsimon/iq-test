import { describe, expect, it } from 'vitest'
import { SYMBOL_IDS } from '../../../_shared/symbols/symbols'
import {
  containsTarget,
  familyOf,
  generateSymbolSearch,
  GROUP_SIZE,
  ITEM_COUNT,
  keyToAnswer,
  PRACTICE_COUNT,
  scoreSymbolSearch,
  type Answer,
} from './generator'

describe('symbol-search generator', () => {
  it('is deterministic for a seed and differs between seeds', () => {
    expect(generateSymbolSearch(3)).toEqual(generateSymbolSearch(3))
    expect(generateSymbolSearch(3)).not.toEqual(generateSymbolSearch(4))
  })

  for (let seed = 1; seed <= 30; seed++) {
    it(`produces valid items with a correct answer key (seed ${seed})`, () => {
      const { practice, items } = generateSymbolSearch(seed)
      expect(items).toHaveLength(ITEM_COUNT)
      expect(practice).toHaveLength(PRACTICE_COUNT)
      expect(items.filter((i) => i.answer === 'yes')).toHaveLength(ITEM_COUNT / 2)
      expect(new Set(practice.map((p) => p.answer)).size).toBe(2)
      for (const item of [...practice, ...items]) {
        expect(item.targets[0]).not.toBe(item.targets[1])
        expect(item.group).toHaveLength(GROUP_SIZE)
        expect(new Set(item.group).size).toBe(GROUP_SIZE)
        for (const s of [...item.targets, ...item.group]) expect(SYMBOL_IDS).toContain(s)
        expect(containsTarget(item)).toBe(item.answer === 'yes')
        expect(item.group.filter((s) => item.targets.includes(s)).length).toBe(item.answer === 'yes' ? 1 : 0)
      }
      // Last third: at least two distractors share a target's family.
      for (const item of items.slice((ITEM_COUNT * 2) / 3)) {
        const fams = new Set(item.targets.map((t) => familyOf.get(t)))
        const near = item.group.filter((s) => !item.targets.includes(s) && fams.has(familyOf.get(s)))
        expect(near.length).toBeGreaterThanOrEqual(2)
      }
    })
  }

  it('places the target at varying positions', () => {
    const { items } = generateSymbolSearch(9)
    const positions = new Set(items.filter((i) => i.answer === 'yes').map((i) => i.group.findIndex((s) => i.targets.includes(s))))
    expect(positions.size).toBeGreaterThan(2)
  })

  it('scores correct minus incorrect, floored at 0', () => {
    const { items } = generateSymbolSearch(1)
    const right = items.map((i) => i.answer)
    const wrong = right.map((a): Answer => (a === 'yes' ? 'no' : 'yes'))
    expect(scoreSymbolSearch(items, [...right.slice(0, 5), ...wrong.slice(5, 7)])).toBe(3)
    expect(scoreSymbolSearch(items, wrong.slice(0, 4))).toBe(0)
    expect(scoreSymbolSearch(items, [])).toBe(0)
  })

  it('maps keys to answers', () => {
    expect(keyToAnswer('y')).toBe('yes')
    expect(keyToAnswer('J')).toBe('yes')
    expect(keyToAnswer('s')).toBe('yes')
    expect(keyToAnswer('n')).toBe('no')
    expect(keyToAnswer('x')).toBeNull()
  })
})

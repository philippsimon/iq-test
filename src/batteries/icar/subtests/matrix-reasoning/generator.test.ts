import { describe, expect, it } from 'vitest'
import { ATTRIBUTES, satisfiesRules } from '../../../_shared/matrix/generator'
import { ITEM_SPECS, OPTION_COUNT, PRACTICE_SPECS, generateItems, generatePractice } from './generator'

describe('icar matrix reasoning', () => {
  it('is reproducible for a seed', () => {
    expect(generateItems(1)).toEqual(generateItems(1))
    expect(generatePractice(1)).toEqual(generatePractice(1))
    expect(generateItems(1)).not.toEqual(generateItems(2))
  })

  it('has the planned number of items and options with a valid answer key', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const items = generateItems(seed)
      expect(items).toHaveLength(ITEM_SPECS.length)
      expect(generatePractice(seed)).toHaveLength(PRACTICE_SPECS.length)
      expect(new Set(items.map((i) => i.id)).size).toBe(items.length)
      for (const item of items) {
        expect(item.options).toHaveLength(OPTION_COUNT)
        const correct = item.options.filter((o) => satisfiesRules(item.stem, o))
        expect(correct).toEqual([item.options[item.correctIndex]])
      }
    }
  })

  it('gets harder as the test proceeds', () => {
    const items = generateItems(5)
    const difficulty = items.map(
      (i) => i.stem.size * 10 + ATTRIBUTES.filter((a) => i.stem.rules[a].kind !== 'constant').length,
    )
    for (let k = 1; k < difficulty.length; k++) expect(difficulty[k]).toBeGreaterThanOrEqual(difficulty[k - 1]!)
  })
})

describe('icar matrix reasoning schedule', () => {
  it('has 12 medium to hard 3×3 matrices with 6 options', () => {
    const items = generateItems(3)
    expect(items).toHaveLength(12)
    expect(items.every((i) => i.stem.size === 3)).toBe(true)
    expect(OPTION_COUNT).toBe(6)
    expect(generatePractice(3)).toHaveLength(1)
  })
})

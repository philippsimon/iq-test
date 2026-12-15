import { describe, expect, it } from 'vitest'
import { ATTRIBUTES, satisfiesRules } from '../../../_shared/matrix/generator'
import { ITEM_SPECS, OPTION_COUNT, PRACTICE_SPECS, generateItems, generatePractice } from './generator'

describe('wisc-v matrix reasoning', () => {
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

describe('wisc-v matrix reasoning schedule', () => {
  it('starts with 2×2 and ends with 3×3 matrices', () => {
    const items = generateItems(3)
    expect(items).toHaveLength(26)
    expect(items[0]!.stem.size).toBe(2)
    expect(items.at(-1)!.stem.size).toBe(3)
    expect(OPTION_COUNT).toBe(5)
    expect(generatePractice(3)).toHaveLength(2)
  })
})

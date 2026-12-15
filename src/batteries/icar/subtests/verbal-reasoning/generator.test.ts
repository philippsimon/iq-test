import { describe, expect, it } from 'vitest'
import { banks, bankFor, generateItems, generatePractice } from './generator'

const locales = Object.keys(banks) as (keyof typeof banks)[]
const typeMix = (l: keyof typeof banks) =>
  banks[l].items.reduce<Record<string, number>>((acc, i) => ({ ...acc, [i.type]: (acc[i.type] ?? 0) + 1 }), {})

describe('verbal reasoning item banks', () => {
  it('have the same number of items and the same type mix in every language', () => {
    for (const l of locales) {
      expect(banks[l].items, l).toHaveLength(12)
      expect(banks[l].practice, l).toHaveLength(1)
      expect(typeMix(l), l).toEqual(typeMix('en'))
    }
    expect(Object.keys(typeMix('en')).sort()).toEqual(['analogy', 'deduction', 'number', 'vocabulary'])
  })

  it('have unique ids across all languages', () => {
    const ids = locales.flatMap((l) => [...banks[l].practice, ...banks[l].items].map((i) => i.id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('have six unique, non-empty options per item', () => {
    for (const l of locales) {
      for (const item of [...banks[l].practice, ...banks[l].items]) {
        const options = [item.correct, ...item.distractors]
        expect(options, item.id).toHaveLength(6)
        expect(new Set(options).size, item.id).toBe(6)
        expect(options.every((o) => o.trim().length > 0), item.id).toBe(true)
        expect(item.text.trim().length, item.id).toBeGreaterThan(0)
      }
    }
  })

  it('falls back to English for unknown locales', () => {
    expect(bankFor('fr')).toBe(banks.en)
    expect(bankFor('de')).toBe(banks.de)
  })
})

describe('verbal reasoning generator', () => {
  for (const l of locales) {
    it(`has exactly one correct option per item (${l})`, () => {
      for (const seed of [1, 2, 99, 123456]) {
        for (const item of [...generateItems(seed, l), ...generatePractice(seed, l)]) {
          const bankItem = [...banks[l].items, ...banks[l].practice].find((b) => b.id === item.id)!
          expect(item.options).toHaveLength(6)
          expect(item.options.filter((o) => o === bankItem.correct)).toHaveLength(1)
          expect(item.options[item.correctIndex]).toBe(bankItem.correct)
        }
      }
    })
  }

  it('is deterministic for a seed', () => {
    expect(generateItems(42, 'de')).toEqual(generateItems(42, 'de'))
    expect(generatePractice(42, 'en')).toEqual(generatePractice(42, 'en'))
  })

  it('shuffles options', () => {
    const positions = new Set(generateItems(7, 'en').map((i) => i.correctIndex))
    expect(positions.size).toBeGreaterThan(1)
    expect(generateItems(1, 'de').map((i) => i.options)).not.toEqual(generateItems(2, 'de').map((i) => i.options))
  })
})

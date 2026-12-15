import { describe, expect, it } from 'vitest'
import { banks, bankFor, generateItems, generatePractice } from './generator'

const locales = Object.keys(banks) as (keyof typeof banks)[]

describe('similarities item banks', () => {
  it('have the same number of items in every language', () => {
    for (const l of locales) {
      expect(banks[l].items, l).toHaveLength(24)
      expect(banks[l].practice, l).toHaveLength(2)
    }
  })

  it('have unique ids across all languages', () => {
    const ids = locales.flatMap((l) => [...banks[l].practice, ...banks[l].items].map((i) => i.id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('have four unique, non-empty options and two different words per item', () => {
    for (const l of locales) {
      for (const item of [...banks[l].practice, ...banks[l].items]) {
        const options = [item.correct, ...item.distractors]
        expect(options, item.id).toHaveLength(4)
        expect(new Set(options).size, item.id).toBe(4)
        expect(options.every((o) => o.trim().length > 0), item.id).toBe(true)
        expect(item.words[0], item.id).not.toBe(item.words[1])
      }
    }
  })

  it('falls back to English for unknown locales', () => {
    expect(bankFor('fr')).toBe(banks.en)
    expect(bankFor('de')).toBe(banks.de)
  })
})

describe('similarities generator', () => {
  for (const l of locales) {
    it(`has exactly one correct option per item (${l})`, () => {
      for (const seed of [1, 2, 99, 123456]) {
        for (const item of [...generateItems(seed, l), ...generatePractice(seed, l)]) {
          const bankItem = [...banks[l].items, ...banks[l].practice].find((b) => b.id === item.id)!
          expect(item.options).toHaveLength(4)
          expect(item.options.filter((o) => o === bankItem.correct)).toHaveLength(1)
          expect(item.options[item.correctIndex]).toBe(bankItem.correct)
        }
      }
    })
  }

  it('keeps the authored easy → hard item order', () => {
    expect(generateItems(5, 'en').map((i) => i.id)).toEqual(banks.en.items.map((i) => i.id))
  })

  it('is deterministic for a seed', () => {
    expect(generateItems(42, 'de')).toEqual(generateItems(42, 'de'))
    expect(generatePractice(42, 'en')).toEqual(generatePractice(42, 'en'))
  })

  it('shuffles options (the key is not always in the same position)', () => {
    const positions = new Set(generateItems(7, 'en').map((i) => i.correctIndex))
    expect(positions.size).toBeGreaterThan(1)
    expect(generateItems(1, 'en').map((i) => i.options)).not.toEqual(generateItems(2, 'en').map((i) => i.options))
  })
})

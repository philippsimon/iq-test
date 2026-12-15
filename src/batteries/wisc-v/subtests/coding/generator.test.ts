import { describe, expect, it } from 'vitest'
import { SYMBOL_IDS } from '../../../_shared/symbols/symbols'
import { createRng } from '../../../../core/rng'
import { digitSequence, generateCoding, ITEM_COUNT, PRACTICE_COUNT, scoreCoding } from './generator'

describe('coding generator', () => {
  it('is deterministic for a seed and differs between seeds', () => {
    expect(generateCoding(7)).toEqual(generateCoding(7))
    expect(generateCoding(7)).not.toEqual(generateCoding(8))
  })

  for (const seed of [1, 2, 3, 42, 12345]) {
    it(`builds a valid key, palette and answer key (seed ${seed})`, () => {
      const t = generateCoding(seed)
      expect(t.key).toHaveLength(9)
      expect(new Set(t.key).size).toBe(9)
      for (const s of t.key) expect(SYMBOL_IDS).toContain(s)
      expect([...t.palette].sort()).toEqual([...t.key].sort())
      t.palette.forEach((s, i) => expect(s).not.toBe(t.key[i]))
      expect(t.items).toHaveLength(ITEM_COUNT)
      expect(t.practice).toHaveLength(PRACTICE_COUNT)
      for (const item of [...t.items, ...t.practice]) {
        expect(item.answer).toBe(t.key[item.digit - 1])
      }
      expect(new Set(t.items.map((i) => i.id)).size).toBe(ITEM_COUNT)
    })
  }

  it('digit sequences are balanced and never repeat a digit directly', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const seq = digitSequence(createRng(seed), ITEM_COUNT)
      expect(seq).toHaveLength(ITEM_COUNT)
      for (let i = 1; i < seq.length; i++) expect(seq[i]).not.toBe(seq[i - 1])
      for (let d = 1; d <= 9; d++) {
        const n = seq.filter((x) => x === d).length
        expect(n === 13 || n === 14).toBe(true)
      }
    }
  })

  it('scores correct responses only', () => {
    const t = generateCoding(1)
    const wrong = t.key.find((s) => s !== t.items[1]!.answer)!
    expect(scoreCoding(t.items, [t.items[0]!.answer, wrong, t.items[2]!.answer])).toBe(2)
    expect(scoreCoding(t.items, [])).toBe(0)
  })
})

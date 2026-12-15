import { describe, expect, it } from 'vitest'
import {
  MAX_SCORE,
  PARTS,
  expectedAnswer,
  generateItems,
  generatePractice,
  isCorrect,
  isFastMode,
  partDiscontinued,
} from './generator'

const seeds = Array.from({ length: 50 }, (_, i) => i + 1)

describe('digit-span generator', () => {
  it('is deterministic for a seed and differs between seeds', () => {
    expect(generateItems(7)).toEqual(generateItems(7))
    expect(generatePractice(7)).toEqual(generatePractice(7))
    expect(generateItems(7)).not.toEqual(generateItems(8))
  })

  it('has two trials per length, increasing from 2 to the part maximum', () => {
    const items = generateItems(1)
    for (const { part, minLength, maxLength } of PARTS) {
      const lengths = items[part].map((t) => t.length)
      const expected = []
      for (let l = minLength; l <= maxLength; l++) expected.push(l, l)
      expect(lengths).toEqual(expected)
      expect(new Set(items[part].map((t) => t.id)).size).toBe(items[part].length)
    }
    expect(MAX_SCORE).toBe(16 + 14 + 16)
  })

  it('produces valid digit sequences for many seeds', () => {
    for (const seed of seeds) {
      const items = generateItems(seed)
      const practice = generatePractice(seed)
      for (const { part } of PARTS) {
        const all = [practice[part], ...items[part]]
        const keys = new Set<string>()
        for (const t of all) {
          expect(t.digits).toHaveLength(t.length)
          for (const d of t.digits) expect(d >= 1 && d <= 9).toBe(true)
          // never the same digit twice in a row
          for (let i = 1; i < t.digits.length; i++) expect(t.digits[i]).not.toBe(t.digits[i - 1])
          if (part !== 'sequencing') expect(new Set(t.digits).size).toBe(t.length)
          else expect(t.digits.every((d, i) => i === 0 || t.digits[i - 1]! <= d)).toBe(false)
          expect(t.answer).toEqual(expectedAnswer(part, t.digits))
          keys.add(t.digits.join(''))
        }
        // practice and scored trials of a part are all different
        expect(keys.size).toBe(all.length)
      }
    }
  })

  it('sequencing trials sometimes repeat a digit', () => {
    const repeats = seeds.flatMap((s) => generateItems(s).sequencing).filter((t) => new Set(t.digits).size < t.length)
    expect(repeats.length).toBeGreaterThan(0)
  })

  it('computes the answer key per part', () => {
    expect(expectedAnswer('forward', [3, 8, 1])).toEqual([3, 8, 1])
    expect(expectedAnswer('backward', [3, 8, 1])).toEqual([1, 8, 3])
    expect(expectedAnswer('sequencing', [7, 2, 7, 4])).toEqual([2, 4, 7, 7])
  })

  it('scores a response only when it matches exactly', () => {
    const t = generateItems(3).backward[2]!
    expect(isCorrect(t, t.answer)).toBe(true)
    expect(isCorrect(t, t.digits)).toBe(false)
    expect(isCorrect(t, t.answer.slice(1))).toBe(false)
    expect(isCorrect(t, [...t.answer, 1])).toBe(false)
  })

  it('discontinues a part only when both trials of one length are wrong', () => {
    expect(partDiscontinued([])).toBe(false)
    expect(partDiscontinued([false])).toBe(false)
    expect(partDiscontinued([false, true])).toBe(false)
    expect(partDiscontinued([true, false])).toBe(false)
    expect(partDiscontinued([true, true, false, false])).toBe(true)
    // two wrong answers across different lengths do not stop the part
    expect(partDiscontinued([true, false, false])).toBe(false)
  })

  it('detects fast mode from the hash query', () => {
    expect(isFastMode('#/battery/wisc-v/digit-span?seed=1&fast=1')).toBe(true)
    expect(isFastMode('#/battery/wisc-v/digit-span?seed=1')).toBe(false)
    expect(isFastMode('')).toBe(false)
  })
})

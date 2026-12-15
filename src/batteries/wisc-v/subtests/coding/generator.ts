/**
 * Coding: a seeded key maps the digits 1–9 to original abstract symbols
 * (src/batteries/_shared/symbols). Each item is one digit; the correct answer
 * is the symbol the key assigns to it. Items are original and generated.
 */
import { createRng, type Rng } from '../../../../core/rng'
import { SYMBOL_IDS } from '../../../_shared/symbols/symbols'

export const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const
export const ITEM_COUNT = 120
export const PRACTICE_COUNT = 6
export const TIME_LIMIT_SEC = 120

export interface CodingItem {
  id: string
  digit: number
  /** Symbol id that the key assigns to `digit`. */
  answer: string
}

export interface CodingTest {
  /** key[d - 1] is the symbol id for digit d. */
  key: string[]
  /** Symbol ids in the order the response palette shows them. */
  palette: string[]
  practice: CodingItem[]
  items: CodingItem[]
}

/**
 * `count` digits from concatenated shuffled blocks of 1–9, with no digit
 * directly repeated (also across block boundaries).
 */
export function digitSequence(rng: Rng, count: number): number[] {
  const out: number[] = []
  while (out.length < count) {
    let block = rng.shuffle(DIGITS)
    if (block[0] === out[out.length - 1]) {
      // Move the repeated digit to the end of the block.
      block = [...block.slice(1), block[0]!]
    }
    out.push(...block)
  }
  return out.slice(0, count)
}

export function generateCoding(seed: number, count = ITEM_COUNT, practiceCount = PRACTICE_COUNT): CodingTest {
  const rng = createRng(seed)
  const key = rng.sample(SYMBOL_IDS, DIGITS.length)
  // Palette order differs from key order, so a position never gives the digit away.
  let palette = rng.shuffle(key)
  while (palette.some((s, i) => s === key[i])) palette = rng.shuffle(key)
  const toItem = (prefix: string) => (digit: number, i: number): CodingItem => ({
    id: `${prefix}${i + 1}`,
    digit,
    answer: key[digit - 1]!,
  })
  const practice = digitSequence(rng, practiceCount).map(toItem('p'))
  const items = digitSequence(rng, count).map(toItem('c'))
  return { key, palette, practice, items }
}

/** Raw score: number of correct responses given. */
export function scoreCoding(items: readonly CodingItem[], responses: readonly string[]): number {
  return responses.filter((r, i) => items[i] !== undefined && r === items[i]!.answer).length
}

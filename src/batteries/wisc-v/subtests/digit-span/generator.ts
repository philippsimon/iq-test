/**
 * Digit memory (digit span task type): pure, seeded trial generation and
 * scoring. All sequences are generated procedurally from the seed; no
 * sequence is taken from any published test (ADR-0004).
 */
import { createRng, type Rng } from '../../../../core/rng'

export type DigitSpanPart = 'forward' | 'backward' | 'sequencing'

export interface DigitSpanTrial {
  /** `<part>-<length>-<n>` for scored trials, `<part>-practice` for practice. */
  id: string
  part: DigitSpanPart
  length: number
  /** Digits in presentation order. */
  digits: number[]
  /** The response that counts as correct. */
  answer: number[]
}

/** Order, start length and maximum length of the three parts. */
export const PARTS: readonly { part: DigitSpanPart; minLength: number; maxLength: number }[] = [
  { part: 'forward', minLength: 2, maxLength: 9 },
  { part: 'backward', minLength: 2, maxLength: 8 },
  { part: 'sequencing', minLength: 2, maxLength: 9 },
]

export const TRIALS_PER_LENGTH = 2
export const PRACTICE_LENGTH: Record<DigitSpanPart, number> = { forward: 2, backward: 2, sequencing: 3 }

/** Digits shown to the test taker (0 is left out so it cannot be confused with the letter O). */
const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const

export interface PresentationTiming {
  /** Blank pause before the first digit. */
  leadInMs: number
  /** How long each digit is visible. */
  digitMs: number
  /** Blank gap after each digit. */
  gapMs: number
}

/** About one digit per second, as in an orally administered digit span task. */
export const TIMING: PresentationTiming = { leadInMs: 750, digitMs: 1000, gapMs: 250 }
/** Used with `?fast=1` (e2e tests only): same flow, much shorter presentation. */
export const FAST_TIMING: PresentationTiming = { leadInMs: 30, digitMs: 40, gapMs: 20 }

/** True when the hash query (e.g. `#/battery/wisc-v/digit-span?seed=1&fast=1`) asks for fast mode. */
export function isFastMode(hash: string): boolean {
  return new URLSearchParams(hash.split('?')[1] ?? '').get('fast') === '1'
}

export function expectedAnswer(part: DigitSpanPart, digits: readonly number[]): number[] {
  if (part === 'backward') return [...digits].reverse()
  if (part === 'sequencing') return [...digits].sort((a, b) => a - b)
  return [...digits]
}

/** Three or more digits counting straight up or down (e.g. 4-5-6) are too easy to chunk. */
function hasRun(digits: readonly number[]): boolean {
  for (let i = 2; i < digits.length; i++) {
    const d1 = digits[i - 1]! - digits[i - 2]!
    const d2 = digits[i]! - digits[i - 1]!
    if (Math.abs(d1) === 1 && d1 === d2) return true
  }
  return false
}

function isSorted(digits: readonly number[]): boolean {
  return digits.every((d, i) => i === 0 || digits[i - 1]! <= d)
}

/**
 * Forward and backward: distinct digits (so never a consecutive repeat), no
 * straight runs. Sequencing: digits may repeat, but not back to back, and the
 * sequence is never already in ascending order.
 */
function makeDigits(rng: Rng, part: DigitSpanPart, length: number, avoid: Set<string>): number[] {
  let candidate: number[] = []
  for (let attempt = 0; attempt < 200; attempt++) {
    if (part === 'sequencing') {
      candidate = []
      while (candidate.length < length) {
        const d = rng.pick(DIGITS)
        if (d !== candidate[candidate.length - 1]) candidate.push(d)
      }
      if (isSorted(candidate)) continue
    } else {
      candidate = rng.sample(DIGITS, length)
    }
    if (!hasRun(candidate) && !avoid.has(candidate.join(''))) break
  }
  avoid.add(candidate.join(''))
  return candidate
}

function trial(id: string, part: DigitSpanPart, digits: number[]): DigitSpanTrial {
  return { id, part, length: digits.length, digits, answer: expectedAnswer(part, digits) }
}

/** One practice trial per part. Uses its own random stream, so it never equals a scored trial by construction order. */
export function generatePractice(seed: number): Record<DigitSpanPart, DigitSpanTrial> {
  const rng = createRng((seed ^ 0x5bd1e995) >>> 0)
  const out = {} as Record<DigitSpanPart, DigitSpanTrial>
  for (const { part } of PARTS) {
    out[part] = trial(`${part}-practice`, part, makeDigits(rng, part, PRACTICE_LENGTH[part], new Set()))
  }
  return out
}

/** Scored trials per part, ordered by length, TRIALS_PER_LENGTH per length. */
export function generateItems(seed: number): Record<DigitSpanPart, DigitSpanTrial[]> {
  const rng = createRng(seed)
  const practice = generatePractice(seed)
  const out = {} as Record<DigitSpanPart, DigitSpanTrial[]>
  for (const { part, minLength, maxLength } of PARTS) {
    const avoid = new Set([practice[part].digits.join('')])
    out[part] = []
    for (let length = minLength; length <= maxLength; length++) {
      for (let n = 0; n < TRIALS_PER_LENGTH; n++) {
        out[part].push(trial(`${part}-${length}-${n + 1}`, part, makeDigits(rng, part, length, avoid)))
      }
    }
  }
  return out
}

export function isCorrect(t: DigitSpanTrial, response: readonly number[]): boolean {
  return response.length === t.answer.length && response.every((d, i) => d === t.answer[i])
}

/**
 * Discontinue rule: a part stops as soon as both trials of one length are
 * wrong. `outcomes` are the results of the part's trials so far, in order.
 */
export function partDiscontinued(outcomes: readonly boolean[]): boolean {
  if (outcomes.length === 0 || outcomes.length % TRIALS_PER_LENGTH !== 0) return false
  return outcomes.slice(-TRIALS_PER_LENGTH).every((ok) => !ok)
}

/** Total number of scored trials, i.e. the maximum raw score. */
export const MAX_SCORE = PARTS.reduce((sum, p) => sum + (p.maxLength - p.minLength + 1) * TRIALS_PER_LENGTH, 0)

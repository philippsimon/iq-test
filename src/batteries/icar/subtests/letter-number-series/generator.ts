/**
 * Letter and number series (ICAR item type, ADR-0009). Every item is generated
 * procedurally from a seeded rule; no published item is reproduced.
 *
 * An item shows 5–7 terms of a series and asks for the next term. Letters are
 * A–Z only (positions 1–26), so items work identically in English and German.
 */
import { createRng, type Rng } from '../../../../core/rng'
import type { ChoiceItem } from '../../../../core/types'

export type SeriesKind = 'number' | 'letter' | 'combined'

export interface Arith {
  start: number
  step: number
}

export interface Op {
  op: '+' | '-' | '*'
  value: number
}

export type SeriesRule =
  | { family: 'constant'; kind: 'number' | 'letter'; start: number; step: number }
  | { family: 'interleaved'; kind: 'number' | 'letter'; a: Arith; b: Arith }
  | { family: 'growing'; kind: 'number' | 'letter'; start: number; firstStep: number; increment: number }
  | { family: 'multiply'; kind: 'number'; start: number; factor: number }
  | { family: 'combined'; kind: 'combined'; letter: Arith; number: Arith }
  | { family: 'second-order'; kind: 'number'; start: number; firstStep: number; increment: number }
  | { family: 'alternating-ops'; kind: 'number'; start: number; ops: [Op, Op] }

export type SeriesFamily = SeriesRule['family']

/** Difficulty rank of each rule family (easiest first). */
export const FAMILY_RANK: Record<SeriesFamily, number> = {
  constant: 1,
  interleaved: 2,
  growing: 3,
  multiply: 4,
  combined: 5,
  'second-order': 6,
  'alternating-ops': 7,
}

export interface SeriesStem {
  /** Visible terms, without the missing one. */
  terms: string[]
  kind: SeriesKind
  /** 1-based difficulty level (position in the item plan). Not rendered. */
  level: number
  /** The rule the series follows. Kept for tests; never rendered. */
  rule: SeriesRule
}

export type SeriesItem = ChoiceItem<SeriesStem, string>

export const OPTION_COUNT = 6
export const MIN_LETTER = 1
export const MAX_LETTER = 26
const MAX_NUMBER = 999

export function letter(pos: number): string {
  if (!Number.isInteger(pos) || pos < MIN_LETTER || pos > MAX_LETTER) throw new Error(`letter out of range: ${pos}`)
  return String.fromCharCode(64 + pos)
}

export function letterPos(ch: string): number {
  return ch.charCodeAt(0) - 64
}

function applyOp(value: number, { op, value: v }: Op): number {
  return op === '+' ? value + v : op === '-' ? value - v : value * v
}

/** Numeric values (letter positions for letter series) of the first `count` terms. */
export function ruleValues(rule: Exclude<SeriesRule, { family: 'combined' }>, count: number): number[] {
  const out: number[] = []
  switch (rule.family) {
    case 'constant':
      for (let i = 0; i < count; i++) out.push(rule.start + i * rule.step)
      break
    case 'interleaved':
      for (let i = 0; i < count; i++) {
        const s = i % 2 === 0 ? rule.a : rule.b
        out.push(s.start + Math.floor(i / 2) * s.step)
      }
      break
    case 'growing':
    case 'second-order': {
      let v = rule.start
      for (let i = 0; i < count; i++) {
        out.push(v)
        v += rule.firstStep + i * rule.increment
      }
      break
    }
    case 'multiply': {
      let v = rule.start
      for (let i = 0; i < count; i++) {
        out.push(v)
        v *= rule.factor
      }
      break
    }
    case 'alternating-ops': {
      let v = rule.start
      for (let i = 0; i < count; i++) {
        out.push(v)
        v = applyOp(v, rule.ops[i % 2]!)
      }
      break
    }
  }
  return out
}

/** The first `count` terms of a rule, as displayed. */
export function ruleTerms(rule: SeriesRule, count: number): string[] {
  if (rule.family === 'combined') {
    return Array.from(
      { length: count },
      (_, i) => letter(rule.letter.start + i * rule.letter.step) + String(rule.number.start + i * rule.number.step),
    )
  }
  const values = ruleValues(rule, count)
  return rule.kind === 'letter' ? values.map(letter) : values.map(String)
}

/**
 * Continuations predicted by simple generic models that fit ALL given values
 * exactly (constant difference, constant second difference, constant integer
 * ratio, two interleaved arithmetic series). An item is only accepted if every
 * fitting model predicts the intended answer, so the answer is unique.
 */
export function fittingPredictions(values: readonly number[]): number[] {
  const n = values.length
  const preds: number[] = []
  const diffs = values.slice(1).map((v, i) => v - values[i]!)
  const constant = (xs: readonly number[]) => xs.length >= 2 && xs.every((x) => x === xs[0])
  if (constant(diffs)) preds.push(values[n - 1]! + diffs[0]!)
  const diffs2 = diffs.slice(1).map((d, i) => d - diffs[i]!)
  if (constant(diffs2)) preds.push(values[n - 1]! + diffs[n - 2]! + diffs2[0]!)
  if (values.every((v) => v !== 0)) {
    const r = values[1]! / values[0]!
    if (Number.isInteger(r) && values.every((v, i) => i === 0 || v === values[i - 1]! * r)) preds.push(values[n - 1]! * r)
  }
  const evens = values.filter((_, i) => i % 2 === 0)
  const odds = values.filter((_, i) => i % 2 === 1)
  if (evens.length >= 3 && odds.length >= 3) {
    const de = evens.slice(1).map((v, i) => v - evens[i]!)
    const dodd = odds.slice(1).map((v, i) => v - odds[i]!)
    if (constant(de) && constant(dodd)) {
      const next = n % 2 === 0 ? evens : odds
      const d = n % 2 === 0 ? de[0]! : dodd[0]!
      preds.push(next[next.length - 1]! + d)
    }
  }
  return preds
}

interface PlanEntry {
  build: (rng: Rng) => SeriesRule
  length: number
}

const pickSign = (rng: Rng) => (rng.int(0, 1) === 0 ? 1 : -1)

/** Arithmetic letter series of `count` terms that stays within A–Z. */
function letterArith(rng: Rng, count: number, minStep: number, maxStep: number, sign = pickSign(rng)): Arith {
  const step = rng.int(minStep, maxStep) * sign
  const span = Math.abs(step) * (count - 1)
  const lo = sign > 0 ? MIN_LETTER : MIN_LETTER + span
  const hi = sign > 0 ? MAX_LETTER - span : MAX_LETTER
  return { start: rng.int(lo, hi), step }
}

/** The 12 scored items, easiest first: one rule family (and kind) per level. */
const PLAN: PlanEntry[] = [
  // 1 constant step up, numbers
  { length: 5, build: (r) => ({ family: 'constant', kind: 'number', start: r.int(2, 20), step: r.int(2, 9) }) },
  // 2 constant letter skips
  { length: 5, build: (r) => ({ family: 'constant', kind: 'letter', ...letterArith(r, 6, 2, 4) }) },
  // 3 constant step down, numbers
  {
    length: 6,
    build: (r) => {
      const step = r.int(3, 9)
      return { family: 'constant', kind: 'number', start: 6 * step + r.int(1, 30), step: -step }
    },
  },
  // 4 two interleaved number series (one rising, one falling)
  {
    length: 7,
    build: (r) => {
      const up = { start: r.int(1, 15), step: r.int(2, 6) }
      const downStep = r.int(2, 6)
      const down = { start: 3 * downStep + r.int(20, 40), step: -downStep }
      return r.int(0, 1) === 0
        ? { family: 'interleaved', kind: 'number', a: up, b: down }
        : { family: 'interleaved', kind: 'number', a: down, b: up }
    },
  },
  // 5 two interleaved letter series
  {
    length: 7,
    build: (r) => {
      const s = pickSign(r)
      return { family: 'interleaved', kind: 'letter', a: letterArith(r, 5, 1, 3, s), b: letterArith(r, 4, 2, 4, -s) }
    },
  },
  // 6 growing step (+d, +d+1, +d+2, ...), numbers
  { length: 6, build: (r) => ({ family: 'growing', kind: 'number', start: r.int(1, 20), firstStep: r.int(1, 4), increment: 1 }) },
  // 7 growing letter skips (A B D G K ...), rising or falling
  {
    length: 5,
    build: (r) => {
      const firstStep = r.int(1, 2)
      const span = 5 * firstStep + 10 // sum of 5 steps firstStep..firstStep+4
      return r.int(0, 1) === 0
        ? { family: 'growing', kind: 'letter', start: r.int(MIN_LETTER, MAX_LETTER - span), firstStep, increment: 1 }
        : { family: 'growing', kind: 'letter', start: r.int(MIN_LETTER + span, MAX_LETTER), firstStep: -firstStep, increment: -1 }
    },
  },
  // 8 multiplication / doubling
  {
    length: 5,
    build: (r) => {
      const factor = r.int(2, 3)
      return { family: 'multiply', kind: 'number', start: factor === 2 ? r.int(2, 9) : r.int(2, 4), factor }
    },
  },
  // 9 combined letter + number terms (B3 D6 F9 ...)
  {
    length: 5,
    build: (r) => ({
      family: 'combined',
      kind: 'combined',
      letter: letterArith(r, 7, 1, 4, 1), // leaves room for a "one step too far" distractor
      number: { start: r.int(1, 9), step: r.int(2, 7) },
    }),
  },
  // 10 second-order differences (differences grow by 2–4)
  {
    length: 6,
    build: (r) => ({ family: 'second-order', kind: 'number', start: r.int(1, 20), firstStep: r.int(1, 5), increment: r.int(2, 4) }),
  },
  // 11 alternating operations: ×2 and +k (either order)
  {
    length: 6,
    build: (r) => {
      const ops: [Op, Op] = [{ op: '*', value: 2 }, { op: '+', value: r.int(1, 6) }]
      return { family: 'alternating-ops', kind: 'number', start: r.int(1, 6), ops: r.int(0, 1) === 0 ? ops : [ops[1], ops[0]] }
    },
  },
  // 12 alternating operations: ×3 and −k, or +a and ×2 with a falling step
  {
    length: 7,
    build: (r) => {
      const k = r.int(1, 4)
      const ops: [Op, Op] = r.int(0, 1) === 0 ? [{ op: '*', value: 3 }, { op: '-', value: k }] : [{ op: '*', value: 2 }, { op: '-', value: k }]
      return { family: 'alternating-ops', kind: 'number', start: r.int(k + 1, k + 4), ops }
    },
  },
]

export const ITEM_COUNT = PLAN.length

/** Numeric view of a rule: one value list per component (letters as positions). */
function components(rule: SeriesRule, count: number): number[][] {
  if (rule.family === 'combined') {
    return [
      Array.from({ length: count }, (_, i) => rule.letter.start + i * rule.letter.step),
      Array.from({ length: count }, (_, i) => rule.number.start + i * rule.number.step),
    ]
  }
  return [ruleValues(rule, count)]
}

/** True if all terms plus the answer are valid and the answer is unique under the generic models. */
export function isValidSeries(rule: SeriesRule, length: number): boolean {
  if (length < 5 || length > 7) return false
  const comps = components(rule, length + 1)
  for (let c = 0; c < comps.length; c++) {
    const values = comps[c]!
    const isLetter = rule.kind === 'letter' || (rule.kind === 'combined' && c === 0)
    const [lo, hi] = isLetter ? [MIN_LETTER, MAX_LETTER] : [0, MAX_NUMBER]
    if (values.some((v) => !Number.isInteger(v) || v < lo || v > hi)) return false
    // No term may repeat in a strictly rule-driven series (avoids degenerate items).
    if (rule.kind !== 'combined' && rule.family !== 'interleaved' && new Set(values).size !== values.length) return false
    const answer = values[length]!
    if (fittingPredictions(values.slice(0, length)).some((p) => p !== answer)) return false
  }
  return true
}

/** Candidate wrong answers (numeric), most plausible first. */
function numberDistractors(rule: SeriesRule, values: number[], answer: number, rng: Rng): number[] {
  const n = values.length
  const last = values[n - 1]!
  const lastDiff = last - values[n - 2]!
  const specific: number[] = [last + lastDiff] // naive constant-step continuation
  switch (rule.family) {
    case 'constant':
      specific.push(answer + rule.step, last - rule.step)
      break
    case 'interleaved': {
      const other = n % 2 === 0 ? rule.b : rule.a // series that does NOT continue next
      specific.push(other.start + Math.ceil(n / 2) * other.step, values[n - 2]!)
      break
    }
    case 'growing':
    case 'second-order': {
      specific.push(answer + rule.increment, answer - rule.increment, last + lastDiff + 1)
      break
    }
    case 'multiply':
      specific.push(last * (rule.factor + 1), answer + last, answer - rule.factor)
      break
    case 'alternating-ops': {
      const [next, other] = [rule.ops[n % 2]!, rule.ops[(n + 1) % 2]!]
      specific.push(applyOp(last, other), applyOp(applyOp(last, next), other))
      break
    }
    default:
      break
  }
  const generic = [answer + 1, answer - 1, answer + 2, answer - 2, answer + lastDiff, answer - lastDiff, answer + 10, answer - 10]
  const fallback = Array.from({ length: 20 }, (_, i) => answer + (i % 2 === 0 ? 1 : -1) * (3 + Math.floor(i / 2)))
  return [...rng.shuffle(specific), ...rng.shuffle(generic), ...fallback]
}

function takeDistinct(candidates: string[], answer: string, count: number): string[] {
  const out: string[] = []
  for (const c of candidates) {
    if (c !== answer && !out.includes(c)) out.push(c)
    if (out.length === count) break
  }
  if (out.length < count) throw new Error('not enough distractors')
  return out
}

function distractors(rule: SeriesRule, length: number, rng: Rng): { answer: string; wrong: string[] } {
  const comps = components(rule, length + 1)
  const want = OPTION_COUNT - 1
  if (rule.family === 'combined') {
    const [ls, ns] = comps as [number[], number[]]
    const l = ls[length]!
    const num = ns[length]!
    const answer = letter(l) + num
    const ld = rule.letter.step
    const nd = rule.number.step
    const pairs: [number, number][] = rng.shuffle<[number, number]>([
      [l, num + nd], [l + ld, num], [l - ld, num], [l, num - nd], [l + 1, num], [l, num + 1],
      [l - 1, num], [l, num - 1], [l + 1, num + nd], [l - 1, num - 1],
    ])
    const fallback: [number, number][] = Array.from({ length: 26 }, (_, i) => [((l + i) % 26) + 1, num + 1])
    const candidates = [...pairs, ...fallback]
      .filter(([a, b]) => a >= MIN_LETTER && a <= MAX_LETTER && b >= 0)
      .map(([a, b]) => letter(a) + b)
    return { answer, wrong: takeDistinct(candidates, answer, want) }
  }
  const values = comps[0]!
  const answerValue = values[length]!
  const isLetter = rule.kind === 'letter'
  const candidates = numberDistractors(rule, values.slice(0, length), answerValue, rng)
  const inRange = (v: number) => Number.isInteger(v) && (isLetter ? v >= MIN_LETTER && v <= MAX_LETTER : v >= 0)
  const fmt = (v: number) => (isLetter ? letter(v) : String(v))
  const letterFallback = isLetter ? Array.from({ length: 26 }, (_, i) => i + 1) : []
  const answer = fmt(answerValue)
  return { answer, wrong: takeDistinct([...candidates, ...letterFallback].filter(inRange).map(fmt), answer, want) }
}

function buildItem(entry: PlanEntry, level: number, rng: Rng, idPrefix: string): SeriesItem {
  let rule = entry.build(rng)
  for (let tries = 0; !isValidSeries(rule, entry.length); tries++) {
    if (tries > 200) throw new Error(`could not build a valid series for level ${level}`)
    rule = entry.build(rng)
  }
  const { answer, wrong } = distractors(rule, entry.length, rng)
  const options = rng.shuffle([answer, ...wrong])
  return {
    id: `${idPrefix}${level}`,
    stem: { terms: ruleTerms(rule, entry.length), kind: rule.kind, level, rule },
    options,
    correctIndex: options.indexOf(answer),
  }
}

/** 12 scored items ordered by difficulty. Pure: same seed, same items. */
export function generateItems(seed: number): SeriesItem[] {
  const rng = createRng(seed)
  return PLAN.map((entry, i) => buildItem(entry, i + 1, rng, 'ln-'))
}

/** One easy practice item (constant step, numbers). */
export function generatePractice(seed: number): SeriesItem[] {
  const rng = createRng(seed ^ 0x5eed)
  return [buildItem(PLAN[0]!, 1, rng, 'ln-practice-')]
}

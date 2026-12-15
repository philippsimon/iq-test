/**
 * Symbol search: each item shows two target symbols and a group of five
 * symbols from the shared original set (src/batteries/_shared/symbols).
 * The answer is "yes" when the group contains a target. Exactly half of the
 * items are "yes" items; later items use more distractors from the targets'
 * shape family, so they are harder to scan.
 */
import { createRng, type Rng } from '../../../../core/rng'
import { SYMBOLS } from '../../../_shared/symbols/symbols'

export const ITEM_COUNT = 60
export const PRACTICE_COUNT = 3
export const GROUP_SIZE = 5
export const TIME_LIMIT_SEC = 120

export type Answer = 'yes' | 'no'

export interface SearchItem {
  id: string
  targets: [string, string]
  group: string[]
  answer: Answer
}

const familyOf = new Map(SYMBOLS.map((s) => [s.id, s.family]))

/** Number of distractors that must share a target's family at position `i` of `count`. */
export function similarDistractors(i: number, count: number): number {
  const third = i / count
  if (third < 1 / 3) return 0
  if (third < 2 / 3) return 1
  return 2
}

function makeItem(rng: Rng, id: string, answer: Answer, similar: number): SearchItem {
  const ids = SYMBOLS.map((s) => s.id)
  const targets = rng.sample(ids, 2) as [string, string]
  const families = new Set(targets.map((t) => familyOf.get(t)))
  const others = ids.filter((s) => !targets.includes(s))
  const near = rng.shuffle(others.filter((s) => families.has(familyOf.get(s))))
  const distractorCount = answer === 'yes' ? GROUP_SIZE - 1 : GROUP_SIZE
  const chosen = near.slice(0, Math.min(similar, distractorCount))
  const rest = rng.shuffle(others.filter((s) => !chosen.includes(s)))
  chosen.push(...rest.slice(0, distractorCount - chosen.length))
  if (answer === 'yes') chosen.push(rng.pick(targets))
  return { id, targets, group: rng.shuffle(chosen), answer }
}

function makeItems(rng: Rng, prefix: string, count: number, answers: Answer[]): SearchItem[] {
  return answers.slice(0, count).map((a, i) => makeItem(rng, `${prefix}${i + 1}`, a, similarDistractors(i, count)))
}

export function generateSymbolSearch(seed: number, count = ITEM_COUNT, practiceCount = PRACTICE_COUNT) {
  const rng = createRng(seed)
  const practiceAnswers: Answer[] = rng.shuffle(['yes', 'no', rng.pick(['yes', 'no'] as Answer[])])
  const practice = makeItems(rng, 'p', practiceCount, practiceAnswers)
  const half = Math.floor(count / 2)
  const answers = rng.shuffle<Answer>([
    ...Array<Answer>(half).fill('yes'),
    ...Array<Answer>(count - half).fill('no'),
  ])
  const items = makeItems(rng, 's', count, answers)
  return { practice, items }
}

/** True if the group contains one of the targets. */
export function containsTarget(item: Pick<SearchItem, 'targets' | 'group'>): boolean {
  return item.group.some((s) => item.targets.includes(s))
}

/** Raw score: correct minus incorrect answers, floored at 0. Unanswered items do not count. */
export function scoreSymbolSearch(items: readonly SearchItem[], responses: readonly Answer[]): number {
  let score = 0
  responses.forEach((r, i) => {
    if (!items[i]) return
    score += r === items[i]!.answer ? 1 : -1
  })
  return Math.max(0, score)
}

/**
 * Keyboard scheme: Y, J (German "Ja"; Y/Z swap on QWERTZ) or S (Portuguese
 * "Sim") mean yes, N means no, in every language.
 */
export function keyToAnswer(key: string): Answer | null {
  const k = key.toLowerCase()
  if (k === 'y' || k === 'j' || k === 's') return 'yes'
  if (k === 'n') return 'no'
  return null
}

export { familyOf }

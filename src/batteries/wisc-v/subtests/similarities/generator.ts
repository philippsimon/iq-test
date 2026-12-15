import { createRng, type Rng } from '../../../../core/rng'
import type { ChoiceItem } from '../../../../core/types'
import { bank as de } from './items.de'
import { bank as en } from './items.en'
import { bank as ptBR } from './items.pt-BR'
import { bank as ptPT } from './items.pt-PT'

/** Two words whose common category or property the child names. */
export interface SimilaritiesStem {
  words: readonly [string, string]
}

/**
 * One hand-authored item. `correct` is the best answer; the three distractors
 * are (in this order, by convention) a difference, a superficial shared
 * feature and a property of only one word. The generator decides the order
 * in which they are shown.
 */
export interface SimilaritiesBankItem {
  id: string
  words: readonly [string, string]
  correct: string
  distractors: readonly [string, string, string]
}

export interface SimilaritiesBank {
  practice: readonly SimilaritiesBankItem[]
  /** Ordered from easy (concrete categories) to hard (abstract concepts). */
  items: readonly SimilaritiesBankItem[]
}

export type SimilaritiesItem = ChoiceItem<SimilaritiesStem, string>

export const banks = { en, de, 'pt-BR': ptBR, 'pt-PT': ptPT } as const
export type BankLocale = keyof typeof banks

/** Item bank for a UI locale; unknown locales fall back to English. */
export function bankFor(locale: string): SimilaritiesBank {
  return locale in banks ? banks[locale as BankLocale] : banks.en
}

function toChoice(item: SimilaritiesBankItem, rng: Rng): SimilaritiesItem {
  const options = rng.shuffle([item.correct, ...item.distractors])
  return { id: item.id, stem: { words: item.words }, options, correctIndex: options.indexOf(item.correct) }
}

/** Scored items in fixed (easy → hard) order with seeded option order. */
export function generateItems(seed: number, locale: string): SimilaritiesItem[] {
  const rng = createRng(seed)
  return bankFor(locale).items.map((item) => toChoice(item, rng))
}

/** Practice items; a separate random stream so scored items do not depend on them. */
export function generatePractice(seed: number, locale: string): SimilaritiesItem[] {
  const rng = createRng(seed ^ 0x5eed)
  return bankFor(locale).practice.map((item) => toChoice(item, rng))
}

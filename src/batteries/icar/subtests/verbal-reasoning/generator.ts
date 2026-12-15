import { createRng, type Rng } from '../../../../core/rng'
import type { ChoiceItem } from '../../../../core/types'
import { bank as de } from './items.de'
import { bank as en } from './items.en'
import { bank as ptBR } from './items.pt-BR'
import { bank as ptPT } from './items.pt-PT'

export type VerbalItemType = 'deduction' | 'analogy' | 'number' | 'vocabulary'

export interface VerbalStem {
  type: VerbalItemType
  /** The problem text, including the question. */
  text: string
}

/** One hand-authored item: one correct answer and five distractors. */
export interface VerbalBankItem {
  id: string
  type: VerbalItemType
  text: string
  correct: string
  distractors: readonly [string, string, string, string, string]
}

export interface VerbalBank {
  practice: readonly VerbalBankItem[]
  items: readonly VerbalBankItem[]
}

export type VerbalItem = ChoiceItem<VerbalStem, string>

export const banks = { en, de, 'pt-BR': ptBR, 'pt-PT': ptPT } as const
export type BankLocale = keyof typeof banks

/** Item bank for a UI locale; unknown locales fall back to English. */
export function bankFor(locale: string): VerbalBank {
  return locale in banks ? banks[locale as BankLocale] : banks.en
}

function toChoice(item: VerbalBankItem, rng: Rng): VerbalItem {
  const options = rng.shuffle([item.correct, ...item.distractors])
  return {
    id: item.id,
    stem: { type: item.type, text: item.text },
    options,
    correctIndex: options.indexOf(item.correct),
  }
}

/** Scored items in authored order with seeded option order. */
export function generateItems(seed: number, locale: string): VerbalItem[] {
  const rng = createRng(seed)
  return bankFor(locale).items.map((item) => toChoice(item, rng))
}

/** Practice items; a separate random stream so scored items do not depend on them. */
export function generatePractice(seed: number, locale: string): VerbalItem[] {
  const rng = createRng(seed ^ 0x5eed)
  return bankFor(locale).practice.map((item) => toChoice(item, rng))
}

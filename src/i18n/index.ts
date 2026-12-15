import { createI18n } from 'vue-i18n'
import de from './locales/de.json'
import en from './locales/en.json'
import { detectLocale, LOCALE_STORAGE_KEY, SUPPORTED_LOCALES, type Locale } from './detect'
import { subtestMessages } from '../batteries/registry'

export type MessageSchema = typeof en

/** Global messages plus co-located subtest messages under subtests.<battery>.<subtest>. */
export function buildMessages(): Record<Locale, Record<string, unknown>> {
  const base: Record<Locale, Record<string, unknown>> = { en: { ...en }, de: { ...de } }
  for (const locale of SUPPORTED_LOCALES) {
    base[locale].subtests = subtestMessages(locale)
  }
  return base
}

function readStored(): string | null {
  try {
    return localStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {
    return null
  }
}

const initial = detectLocale(navigator.languages ?? [navigator.language], readStored())

export const i18n = createI18n({
  legacy: false,
  locale: initial,
  fallbackLocale: 'en',
  messages: buildMessages() as never,
})

document.documentElement.lang = initial

export function setLocale(locale: Locale): void {
  i18n.global.locale.value = locale
  document.documentElement.lang = locale
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    /* storage disabled: keep choice for this page view only */
  }
}

export { SUPPORTED_LOCALES, type Locale }

export const SUPPORTED_LOCALES = ['en', 'de', 'pt-BR', 'pt-PT'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'
export const LOCALE_STORAGE_KEY = 'iq-test:locale'

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/**
 * Maps one BCP 47 language tag to a supported locale, or null (ADR-0006).
 * Portuguese has two variants (ADR-0013): `pt-BR` and a bare `pt` give
 * Brazilian Portuguese; every other region (`pt-PT`, `pt-AO`, `pt-MZ`, …)
 * follows the European norm and gives European Portuguese. Script and other
 * subtags are skipped when looking for the region (`pt-Latn-BR` is Brazilian).
 */
export function matchLocale(tag: string): Locale | null {
  const [primary = '', ...rest] = tag.toLowerCase().split(/[-_]/)
  const region = rest.find((s) => /^([a-z]{2}|\d{3})$/.test(s)) ?? ''
  if (primary === 'pt') return region === '' || region === 'br' ? 'pt-BR' : 'pt-PT'
  return isLocale(primary) ? primary : null
}

/**
 * Picks the UI language (ADR-0006): a stored user choice wins, then the first
 * browser language that maps to a supported locale, then English.
 */
export function detectLocale(browserLanguages: readonly string[], stored: string | null): Locale {
  if (isLocale(stored)) return stored
  for (const tag of browserLanguages) {
    const match = matchLocale(tag)
    if (match) return match
  }
  return DEFAULT_LOCALE
}

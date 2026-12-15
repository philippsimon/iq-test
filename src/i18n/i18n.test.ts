import { describe, expect, it } from 'vitest'
import de from './locales/de.json'
import en from './locales/en.json'
import { detectLocale } from './detect'
import { allSubtestLocaleFiles } from '../batteries/registry'

function keys(obj: unknown, prefix = ''): string[] {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) return [prefix]
  return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k))
}

describe('detectLocale', () => {
  it('uses the primary subtag of the first supported browser language', () => {
    expect(detectLocale(['de-AT', 'en'], null)).toBe('de')
    expect(detectLocale(['fr-FR', 'de'], null)).toBe('de')
  })
  it('falls back to English', () => {
    expect(detectLocale(['fr-FR'], null)).toBe('en')
    expect(detectLocale([], null)).toBe('en')
  })
  it('prefers a valid stored choice', () => {
    expect(detectLocale(['de-DE'], 'en')).toBe('en')
    expect(detectLocale(['de-DE'], 'xx')).toBe('de')
  })
})

describe('translations', () => {
  it('German has exactly the English keys', () => {
    expect(keys(de).sort()).toEqual(keys(en).sort())
  })
  it('every subtest locale file has the same keys as its English sibling', () => {
    const files = allSubtestLocaleFiles()
    for (const [path, messages] of Object.entries(files)) {
      const enPath = path.replace(/\/[^/]+\.json$/, '/en.json')
      expect(files[enPath], `${enPath} missing`).toBeDefined()
      expect(keys(messages).sort(), path).toEqual(keys(files[enPath]).sort())
    }
  })
})

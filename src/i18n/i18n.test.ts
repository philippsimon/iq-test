import { describe, expect, it } from 'vitest'
import de from './locales/de.json'
import en from './locales/en.json'
import ptBR from './locales/pt-BR.json'
import ptPT from './locales/pt-PT.json'
import { detectLocale, SUPPORTED_LOCALES } from './detect'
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
  it('maps Portuguese regions to the two Portuguese variants', () => {
    expect(detectLocale(['pt-BR'], null)).toBe('pt-BR')
    expect(detectLocale(['pt'], null)).toBe('pt-BR')
    expect(detectLocale(['pt-PT'], null)).toBe('pt-PT')
    expect(detectLocale(['pt-AO', 'en'], null)).toBe('pt-PT')
    expect(detectLocale(['fr-FR', 'pt-br'], null)).toBe('pt-BR')
    expect(detectLocale(['pt-Latn-BR'], null)).toBe('pt-BR')
    expect(detectLocale(['pt-Latn'], null)).toBe('pt-BR')
    expect(detectLocale(['pt-Latn-PT'], null)).toBe('pt-PT')
    expect(detectLocale(['en'], 'pt-PT')).toBe('pt-PT')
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
  it.each([
    ['de', de],
    ['pt-BR', ptBR],
    ['pt-PT', ptPT],
  ])('%s has exactly the English keys', (_, messages) => {
    expect(keys(messages).sort()).toEqual(keys(en).sort())
  })
  it('every subtest locale file has the same keys as its English sibling', () => {
    const files = allSubtestLocaleFiles()
    for (const [path, messages] of Object.entries(files)) {
      const enPath = path.replace(/\/[^/]+\.json$/, '/en.json')
      expect(files[enPath], `${enPath} missing`).toBeDefined()
      expect(keys(messages).sort(), path).toEqual(keys(files[enPath]).sort())
    }
  })
  it('every subtest has a locale file for every supported language', () => {
    const files = allSubtestLocaleFiles()
    for (const enPath of Object.keys(files).filter((p) => p.endsWith('/en.json'))) {
      for (const locale of SUPPORTED_LOCALES) {
        const path = enPath.replace(/en\.json$/, `${locale}.json`)
        expect(files[path], `${path} missing`).toBeDefined()
      }
    }
  })
})

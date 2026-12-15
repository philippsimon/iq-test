import { expect } from '@playwright/test'
import type { Browser, Page } from '@playwright/test'

export type Lang = 'en' | 'de' | 'pt-BR' | 'pt-PT'

/** New page whose browser language is `lang` (navigator.languages). */
export async function pageWithLocale(browser: Browser, lang: Lang | string): Promise<Page> {
  const context = await browser.newContext({ locale: lang })
  return context.newPage()
}

/** Store results directly, to test views without running a subtest. */
export async function seedResults(page: Page, results: unknown[]): Promise<void> {
  await page.addInitScript((r) => {
    localStorage.setItem('iq-test:results:v1', JSON.stringify(r))
  }, results)
}

/**
 * The finished screen shows no score (children should not see it), so check
 * the stored result instead. `text` holds the expected raw and max score as
 * its first two numbers, e.g. "Your score: 5 of 120".
 */
export async function expectScore(page: Page, text: string, opts: { timeout?: number } = {}): Promise<void> {
  const [raw, max] = (text.match(/\d+/g) ?? []).map(Number)
  await expect(page.getByTestId('subtest-done')).toBeVisible({ timeout: opts.timeout })
  await expect(page.getByTestId('subtest-done')).not.toContainText(/\d+\s*(of|von)\s*\d+/)
  const subtestId = new URL(page.url()).hash.split('?')[0]!.split('/').pop()
  await expect
    .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('iq-test:results:v1') ?? '[]')))
    .toContainEqual(expect.objectContaining({ subtestId, rawScore: raw, maxScore: max }))
}

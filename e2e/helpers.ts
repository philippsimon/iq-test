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

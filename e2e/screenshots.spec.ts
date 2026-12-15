import { test } from '@playwright/test'
import { pageWithLocale } from './helpers'

/**
 * Regenerates documentation screenshots in both languages:
 *   npm run screenshots  →  docs/screenshots/<lang>-<name>.png
 * Subtest branches add their own entries to `pages`.
 */
const pages: { name: string; path: string }[] = [
  { name: 'home', path: './' },
  { name: 'battery-wisc-v', path: './#/battery/wisc-v' },
  { name: 'battery-icar', path: './#/battery/icar' },
]

for (const lang of ['en', 'de'] as const) {
  for (const p of pages) {
    test(`${lang}-${p.name}`, async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto(p.path)
      await page.waitForLoadState('networkidle')
      await page.screenshot({ path: `docs/screenshots/${lang}-${p.name}.png`, fullPage: true })
    })
  }
}

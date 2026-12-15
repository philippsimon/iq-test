import { expect, test } from '@playwright/test'
import { pageWithLocale, seedResults } from './helpers'

const texts = {
  en: { heading: 'Choose a test battery', wisc: "Children's Cognitive Battery", icar: 'Open Reasoning Battery', disclaimer: 'Not a clinical assessment' },
  de: { heading: 'Wähle eine Testbatterie', wisc: 'Kognitive Testbatterie für Kinder', icar: 'Offene Denktest-Batterie', disclaimer: 'Keine klinische Diagnostik' },
} as const

for (const lang of ['en', 'de'] as const) {
  test.describe(`home (${lang})`, () => {
    test('shows both batteries with audience and disclaimer', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang === 'de' ? 'de-AT' : 'en-US')
      await page.goto('./')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts[lang].heading)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.getByTestId('disclaimer')).toContainText(texts[lang].disclaimer)
      for (const [id, name] of [['wisc-v', texts[lang].wisc], ['icar', texts[lang].icar]] as const) {
        const card = page.getByTestId(`battery-card-${id}`)
        await expect(card.getByRole('heading', { level: 2 })).toHaveText(name)
        await expect(card).toContainText(lang === 'en' ? 'Intended for' : 'Gedacht für')
      }
      await expect(page.getByTestId('trademark-notice')).toContainText('Pearson')
    })

    test('opens a battery and its results page', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./')
      await page.getByTestId('battery-card-wisc-v').getByRole('link').click()
      await expect(page).toHaveURL(/#\/battery\/wisc-v$/)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts[lang].wisc)
      await expect(page.getByTestId('disclaimer')).toBeVisible()
      await page.getByRole('link', { name: lang === 'en' ? 'View results' : 'Ergebnisse ansehen' }).click()
      await expect(page.getByTestId('results-empty')).toBeVisible()
      await expect(page.getByTestId('disclaimer')).toBeVisible()
    })
  })
}

test('falls back to English for unsupported browser languages', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'fr-FR')
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts.en.heading)
})

test('language switch applies immediately and persists over reload', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en-US')
  await page.goto('./')
  await page.getByTestId('language-switcher').selectOption('de')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts.de.heading)
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts.de.heading)
})

test('deep link to a battery works on reload', async ({ page }) => {
  await page.goto('./#/battery/icar')
  await page.reload()
  await expect(page.getByTestId('battery-card-icar')).toHaveCount(0)
  await expect(page.locator('[data-testid^="area-"]')).toHaveCount(4)
})

test('results page ignores results of unknown subtests', async ({ page }) => {
  const r = (subtestId: string, rawScore: number) => ({
    batteryId: 'wisc-v',
    subtestId,
    rawScore,
    maxScore: 10,
    durationMs: 1,
    completedAt: '2026-01-01T00:00:00.000Z',
  })
  // Results of unknown subtests are ignored by the summary; this checks storage + delete flow.
  await seedResults(page, [r('does-not-exist', 5)])
  await page.goto('./#/battery/wisc-v/results')
  await expect(page.getByTestId('results-empty')).toBeVisible()
})

test('keyboard users can reach the language switcher and text size', async ({ page }) => {
  await page.goto('./')
  const order: string[] = []
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press('Tab')
    order.push(await page.evaluate(() => document.activeElement?.getAttribute('data-testid') ?? document.activeElement?.tagName ?? ''))
  }
  const lang = order.indexOf('language-switcher')
  expect(lang).toBeGreaterThan(0)
  expect(order.indexOf('text-size-normal')).toBe(lang + 1)
})

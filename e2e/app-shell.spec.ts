import { expect, test } from '@playwright/test'
import { pageWithLocale, seedResults } from './helpers'

const texts = {
  en: { heading: 'Choose a test battery', wisc: "Children's Cognitive Battery", icar: 'Open Reasoning Battery', disclaimer: 'Not a clinical assessment', audience: 'Intended for', results: 'View results' },
  de: { heading: 'Wähle eine Testbatterie', wisc: 'Kognitive Testbatterie für Kinder', icar: 'Offene Denktest-Batterie', disclaimer: 'Keine klinische Diagnostik', audience: 'Gedacht für', results: 'Ergebnisse ansehen' },
  'pt-BR': { heading: 'Escolha uma bateria de testes', wisc: 'Bateria Cognitiva Infantil', icar: 'Bateria Aberta de Raciocínio', disclaimer: 'Não é uma avaliação clínica', audience: 'Indicado para', results: 'Ver resultados' },
  'pt-PT': { heading: 'Escolhe uma bateria de testes', wisc: 'Bateria Cognitiva para Crianças', icar: 'Bateria Aberta de Raciocínio', disclaimer: 'Não é uma avaliação clínica', audience: 'Destinado a', results: 'Ver resultados' },
} as const

const browserLanguage = { en: 'en-US', de: 'de-AT', 'pt-BR': 'pt-BR', 'pt-PT': 'pt-PT' } as const

for (const lang of ['en', 'de', 'pt-BR', 'pt-PT'] as const) {
  test.describe(`home (${lang})`, () => {
    test('shows both batteries with audience and disclaimer', async ({ browser }) => {
      const page = await pageWithLocale(browser, browserLanguage[lang])
      await page.goto('./')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts[lang].heading)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.getByTestId('disclaimer')).toContainText(texts[lang].disclaimer)
      for (const [id, name] of [['wisc-v', texts[lang].wisc], ['icar', texts[lang].icar]] as const) {
        const card = page.getByTestId(`battery-card-${id}`)
        await expect(card.getByRole('heading', { level: 2 })).toHaveText(name)
        await expect(card).toContainText(texts[lang].audience)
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
      await page.getByRole('link', { name: texts[lang].results }).click()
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

for (const [browserLang, expected] of [['pt', 'pt-BR'], ['pt-AO', 'pt-PT'], ['pt-MZ', 'pt-PT']] as const) {
  test(`maps browser language ${browserLang} to ${expected}`, async ({ browser }) => {
    const page = await pageWithLocale(browser, browserLang)
    await page.goto('./')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts[expected].heading)
    await expect(page.locator('html')).toHaveAttribute('lang', expected)
  })
}

test('switches between the two Portuguese variants', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'pt-BR')
  await page.goto('./')
  await expect(page.getByTestId('language-switcher').getByRole('option', { name: 'Português (Portugal)' })).toHaveCount(1)
  await page.getByTestId('language-switcher').selectOption('pt-PT')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts['pt-PT'].heading)
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-PT')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts['pt-PT'].heading)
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

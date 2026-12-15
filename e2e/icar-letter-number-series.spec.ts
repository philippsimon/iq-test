import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale } from './helpers'

const texts = {
  en: {
    name: 'Letter and Number Series',
    prompt: 'Which term comes next?',
    tryExample: 'Try an example',
    start: 'Start the test',
    correct: 'Correct!',
    next: 'Next',
    score: (n: number) => `Your score: ${n} of 12`,
    series: 'Series:',
  },
  de: {
    name: 'Buchstaben- und Zahlenreihen',
    prompt: 'Wie geht die Reihe weiter?',
    tryExample: 'Beispiel ausprobieren',
    start: 'Test starten',
    correct: 'Richtig!',
    next: 'Weiter',
    score: (n: number) => `Dein Ergebnis: ${n} von 12`,
    series: 'Reihe:',
  },
} as const

async function correctIndex(page: Page): Promise<number> {
  return Number(await page.getByTestId('choice-runner').getAttribute('data-correct-index'))
}

for (const lang of ['en', 'de'] as const) {
  const t = texts[lang]
  test.describe(`icar letter-number-series (${lang})`, () => {
    test('runs practice with feedback and all 12 scored items', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./#/battery/icar/letter-number-series?seed=5')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.name)
      await expect(page.getByTestId('instructions')).toBeVisible()
      await page.getByRole('button', { name: t.tryExample }).click()

      // Practice: series with a "?" box, 6 options, feedback after answering.
      await expect(page.getByText(t.prompt)).toBeVisible()
      const series = page.getByTestId('series')
      await expect(series).toHaveAttribute('aria-label', new RegExp(`^${t.series} .+, \\?$`))
      await expect(page.getByTestId('series-missing')).toHaveText('?')
      await expect(page.getByRole('group').getByRole('button')).toHaveCount(6)
      await page.getByTestId(`option-${await correctIndex(page)}`).click()
      await expect(page.getByTestId('feedback')).toContainText(t.correct)
      await page.getByRole('button', { name: t.next }).click()

      await page.getByRole('button', { name: t.start }).click()
      // Answer the first 10 items correctly and the last 2 wrongly: no discontinue rule.
      for (let i = 0; i < 12; i++) {
        await expect(page.getByTestId('item-counter')).toContainText(String(i + 1))
        await expect(page.getByTestId('series').getByRole('listitem')).not.toHaveCount(0)
        const ci = await correctIndex(page)
        const pick = i < 10 ? ci : (ci + 1) % 6
        await page.getByTestId(`option-${pick}`).click()
      }
      await expect(page.getByTestId('subtest-score')).toHaveText(t.score(10))
      await expect(page.getByTestId('time-left')).toHaveCount(0)
    })
  })
}

test('the same seed shows the same items', async ({ browser }) => {
  const read = async () => {
    const page = await pageWithLocale(browser, 'en')
    await page.goto('./#/battery/icar/letter-number-series?seed=9')
    await page.getByRole('button', { name: 'Try an example' }).click()
    return page.getByTestId('series').getAttribute('aria-label')
  }
  expect(await read()).toBe(await read())
})

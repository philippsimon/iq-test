import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale, expectScore } from './helpers'

const BATTERY = 'wisc-v'
const AREA = 'FRI'
const ITEMS = 26
const PRACTICE = 2
const OPTIONS = 5

const texts = {
  en: {
    startPractice: 'Try an example',
    matrix: /by \d (squares|figures).*missing/,
    correct: 'Correct!',
    next: 'Next',
    option: (n: number) => `Option ${n}`,
    score: (s: number, m: number) => `Your score: ${s} of ${m}`,
    toResults: 'See all results',
    delete: 'Delete my results',
    showNow: 'Show results now (for adults)',
  },
  de: {
    startPractice: 'Beispiel ausprobieren',
    matrix: /mal \d (Feldern|Figuren).*fehlt/,
    correct: 'Richtig!',
    next: 'Weiter',
    option: (n: number) => `Antwort ${n}`,
    score: (s: number, m: number) => `Dein Ergebnis: ${s} von ${m}`,
    toResults: 'Alle Ergebnisse ansehen',
    delete: 'Meine Ergebnisse löschen',
    showNow: 'Ergebnisse jetzt anzeigen (für Erwachsene)',
  },
} as const

async function correctIndex(page: Page): Promise<number> {
  return Number(await page.getByTestId('choice-runner').getAttribute('data-correct-index'))
}

async function runPractice(page: Page, t: (typeof texts)['en' | 'de']) {
  await page.getByRole('button', { name: t.startPractice }).click()
  for (let i = 1; i <= PRACTICE; i++) {
    await expect(page.getByTestId('choice-runner')).toHaveAttribute('data-item-id', `mr-p-${i}`)
    await expect(page.getByTestId('matrix')).toHaveAccessibleName(t.matrix)
    const k = await correctIndex(page)
    await page.getByRole('button', { name: t.option(k + 1), exact: true }).click()
    await expect(page.getByTestId('feedback')).toContainText(t.correct)
    await page.getByRole('button', { name: t.next }).click()
  }
}

for (const lang of ['en', 'de'] as const) {
  const t = texts[lang]
  test.describe(`${BATTERY} matrix reasoning (${lang})`, () => {
    test('practice, all scored items, results and deletion', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto(`./#/battery/${BATTERY}/matrix-reasoning?seed=1`)
      await expect(page.getByTestId('instructions')).toBeVisible()
      await runPractice(page, t)

      await page.getByTestId('start-scored').click()
      for (let i = 1; i <= ITEMS; i++) {
        const runner = page.getByTestId('choice-runner')
        await expect(runner).toHaveAttribute('data-item-id', `mr-${i}`)
        await expect(page.getByTestId('item-stem').getByRole('img')).toHaveAccessibleName(t.matrix)
        await expect(runner.getByRole('button', { name: t.option(OPTIONS), exact: true })).toBeVisible()
        const k = await correctIndex(page)
        await runner.getByRole('button', { name: t.option(k + 1), exact: true }).click()
      }
      await expectScore(page, t.score(ITEMS, ITEMS))

      await page.getByRole('link', { name: t.toResults }).click()
      // Only one subtest is finished: scores stay hidden until an adult reveals them.
      await expect(page.getByTestId('results-locked')).toBeVisible()
      await expect(page.getByTestId(`index-${AREA}`)).toHaveCount(0)
      await page.getByRole('button', { name: t.showNow }).click()
      await expect(page.getByTestId(`index-${AREA}`)).toContainText('100 %')
      page.on('dialog', (dialog) => dialog.accept())
      await page.getByRole('button', { name: t.delete }).click()
      await expect(page.getByTestId('results-empty')).toBeVisible()
      await expect(page.getByTestId(`index-${AREA}`)).toHaveCount(0)
    })
  })
}

test('stops after three wrong answers in a row', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await page.goto(`./#/battery/${BATTERY}/matrix-reasoning?seed=2`)
  await runPractice(page, texts.en)
  await page.getByTestId('start-scored').click()
  for (let i = 1; i <= 3; i++) {
    await expect(page.getByTestId('choice-runner')).toHaveAttribute('data-item-id', `mr-${i}`)
    const k = await correctIndex(page)
    await page.getByRole('button', { name: texts.en.option(((k + 1) % OPTIONS) + 1), exact: true }).click()
  }
  await expectScore(page, texts.en.score(0, ITEMS))
})

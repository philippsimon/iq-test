import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale } from './helpers'

const texts = {
  en: {
    name: '3D Rotation',
    startPractice: 'Try an example',
    startScored: 'Start the test',
    correct: 'Correct!',
    incorrect: 'Not quite',
    target: 'Cube to compare',
    option: 'Cube 1',
    score: (n: number) => `Your score: ${n} of 12`,
  },
  de: {
    name: '3D-Drehung',
    startPractice: 'Beispiel ausprobieren',
    startScored: 'Test starten',
    correct: 'Richtig!',
    incorrect: 'Nicht ganz',
    target: 'Vergleichswürfel',
    option: 'Würfel 1',
    score: (n: number) => `Dein Ergebnis: ${n} von 12`,
  },
} as const

async function correctIndex(page: Page): Promise<number> {
  return Number(await page.getByTestId('choice-runner').getAttribute('data-correct-index'))
}

for (const lang of ['en', 'de'] as const) {
  const tx = texts[lang]
  test.describe(`icar three-d-rotation (${lang})`, () => {
    test('practice with feedback, then all scored items', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./#/battery/icar/three-d-rotation?seed=1')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(tx.name)
      await page.getByRole('button', { name: tx.startPractice }).click()

      // practice: one item, cubes are labelled images
      await expect(page.getByRole('img', { name: new RegExp(tx.target) })).toBeVisible()
      await expect(page.getByRole('img', { name: tx.option, exact: true })).toBeVisible()
      await expect(page.getByTestId('choice-runner').getByRole('button')).toHaveCount(6)
      await page.getByTestId(`option-${await correctIndex(page)}`).click()
      await expect(page.getByTestId('feedback')).toContainText(tx.correct)
      await page.getByTestId('next').click()

      await page.getByRole('button', { name: tx.startScored }).click()
      for (let i = 0; i < 12; i++) {
        const c = await correctIndex(page)
        // answer the last item wrongly to check scoring
        await page.getByTestId(`option-${i === 11 ? (c + 1) % 6 : c}`).click()
      }
      await expect(page.getByTestId('subtest-score')).toHaveText(tx.score(11))
    })

    test('wrong practice answer shows the correct one', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./#/battery/icar/three-d-rotation?seed=2')
      await page.getByRole('button', { name: tx.startPractice }).click()
      const c = await correctIndex(page)
      await page.getByTestId(`option-${(c + 1) % 6}`).click()
      await expect(page.getByTestId('feedback')).toContainText(tx.incorrect)
    })
  })
}

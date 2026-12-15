import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale } from './helpers'

const texts = {
  en: {
    name: 'Visual Puzzles',
    startPractice: 'Try an example',
    startScored: 'Start the test',
    confirm: 'Confirm',
    correct: 'Correct!',
    incorrect: 'Not quite',
    piece: /^Piece 1,/,
    target: /^Shape to build/,
    score: (n: number) => `Your score: ${n} of 20`,
  },
  de: {
    name: 'Figurenpuzzle',
    startPractice: 'Beispiel ausprobieren',
    startScored: 'Test starten',
    confirm: 'Bestätigen',
    correct: 'Richtig!',
    incorrect: 'Nicht ganz',
    piece: /^Teil 1,/,
    target: /^Figur zum Nachbauen/,
    score: (n: number) => `Dein Ergebnis: ${n} von 20`,
  },
} as const

async function solution(page: Page): Promise<number[]> {
  const s = await page.getByTestId('puzzle-runner').getAttribute('data-solution')
  return s!.split(',').map(Number)
}

async function answer(page: Page, pieces: number[], confirm: string) {
  for (const p of pieces) await page.getByTestId(`piece-${p}`).click()
  await page.getByRole('button', { name: confirm }).click()
}

for (const lang of ['en', 'de'] as const) {
  const tx = texts[lang]
  test.describe(`wisc-v visual-puzzles (${lang})`, () => {
    test('practice with feedback, selection rules and all scored items', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./#/battery/wisc-v/visual-puzzles?seed=1')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(tx.name)
      await page.getByRole('button', { name: tx.startPractice }).click()

      await expect(page.getByRole('img', { name: tx.target })).toBeVisible()
      const first = page.getByRole('button', { name: tx.piece })
      await expect(first).toHaveAttribute('aria-pressed', 'false')
      const confirm = page.getByRole('button', { name: tx.confirm })
      await expect(confirm).toBeDisabled()

      // practice 1: toggling works, confirm only with three pieces, correct feedback
      const sol = await solution(page)
      await page.getByTestId(`piece-${sol[0]}`).click()
      await expect(page.getByTestId(`piece-${sol[0]}`)).toHaveAttribute('aria-pressed', 'true')
      await page.getByTestId(`piece-${sol[0]}`).click()
      await expect(page.getByTestId(`piece-${sol[0]}`)).toHaveAttribute('aria-pressed', 'false')
      for (const p of sol.slice(0, 2)) await page.getByTestId(`piece-${p}`).click()
      await expect(confirm).toBeDisabled()
      await page.getByTestId(`piece-${sol[2]}`).click()
      await expect(confirm).toBeEnabled()
      await confirm.click()
      await expect(page.getByTestId('feedback')).toContainText(tx.correct)
      await page.getByTestId('next').click()

      // practice 2: a wrong selection shows the solution
      const sol2 = await solution(page)
      const wrong = [0, 1, 2, 3, 4, 5].find((i) => !sol2.includes(i))!
      await answer(page, [sol2[0]!, sol2[1]!, wrong], tx.confirm)
      await expect(page.getByTestId('feedback')).toContainText(tx.incorrect)
      await expect(page.getByTestId('solution-mark')).toHaveCount(3)
      await page.getByTestId('next').click()

      await page.getByRole('button', { name: tx.startScored }).click()
      for (let i = 0; i < 20; i++) {
        const s = await solution(page)
        if (i === 0) {
          const w = [0, 1, 2, 3, 4, 5].find((x) => !s.includes(x))!
          await answer(page, [s[0]!, s[1]!, w], tx.confirm)
        } else {
          await answer(page, s, tx.confirm)
        }
      }
      await expect(page.getByTestId('subtest-score')).toHaveText(tx.score(19))
    })

    test('discontinues after three wrong answers in a row', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./#/battery/wisc-v/visual-puzzles?seed=3')
      await page.getByRole('button', { name: tx.startPractice }).click()
      for (let i = 0; i < 2; i++) {
        await answer(page, await solution(page), tx.confirm)
        await page.getByTestId('next').click()
      }
      await page.getByRole('button', { name: tx.startScored }).click()
      for (let i = 0; i < 3; i++) {
        const s = await solution(page)
        const w = [0, 1, 2, 3, 4, 5].find((x) => !s.includes(x))!
        await answer(page, [s[0]!, s[1]!, w], tx.confirm)
      }
      await expect(page.getByTestId('subtest-score')).toHaveText(tx.score(0))
    })
  })
}

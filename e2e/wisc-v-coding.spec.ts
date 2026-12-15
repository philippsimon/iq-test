import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale } from './helpers'

/**
 * Coding (wisc-v). `?time=<s>` shortens the scored phase so the time-out is
 * reached quickly. The answer key is read from `data-correct-symbol` only.
 */
const texts = {
  en: { name: 'Coding', practice: 'Try an example', correct: 'Correct!', incorrect: 'Not quite', score: 'Your score: 5 of 120', palette: 'Choose the symbol for the marked digit' },
  de: { name: 'Zeichen zuordnen', practice: 'Beispiel ausprobieren', correct: 'Richtig!', incorrect: 'Nicht ganz', score: 'Dein Ergebnis: 5 von 120', palette: 'Wähle das Zeichen für die markierte Ziffer' },
} as const

const correctSymbol = async (page: Page) =>
  (await page.getByTestId('coding-runner').getAttribute('data-correct-symbol'))!

async function wrongSymbol(page: Page): Promise<string> {
  const correct = await correctSymbol(page)
  const ids = await page.getByTestId('coding-palette').getByRole('button').evaluateAll((bs) =>
    bs.map((b) => b.getAttribute('data-testid')!.replace('palette-', '')),
  )
  return ids.find((id) => id !== correct)!
}

for (const lang of ['en', 'de'] as const) {
  test(`coding: practice, scored phase and time-out (${lang})`, async ({ browser }) => {
    const t = texts[lang]
    const page = await pageWithLocale(browser, lang)
    await page.goto('./#/battery/wisc-v/coding?seed=1&time=6')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.name)
    await expect(page.getByTestId('instructions')).toBeVisible()
    await page.getByRole('button', { name: t.practice }).click()

    // Practice: 6 untimed items with feedback; the first answer is wrong on purpose.
    await expect(page.getByTestId('coding-key').getByRole('listitem')).toHaveCount(9)
    await expect(page.getByRole('group', { name: t.palette }).getByRole('button')).toHaveCount(9)
    await expect(page.getByTestId('time-left')).toHaveCount(0)
    await page.getByTestId(`palette-${await wrongSymbol(page)}`).click()
    await expect(page.getByTestId('feedback')).toContainText(t.incorrect)
    await page.getByTestId('next').click()
    for (let i = 1; i < 6; i++) {
      await page.getByTestId(`palette-${await correctSymbol(page)}`).click()
      await expect(page.getByTestId('feedback')).toContainText(t.correct)
      await page.getByTestId('next').click()
    }

    // Scored phase: keyboard and pointer answers, then time-out.
    await page.getByTestId('start-scored').click()
    await expect(page.getByTestId('time-left')).toBeVisible()
    const palette = page.getByTestId('coding-palette').getByRole('button')
    await palette.first().focus()
    await page.keyboard.press('ArrowRight')
    await expect(palette.nth(1)).toBeFocused()
    for (let i = 0; i < 2; i++) {
      await page.getByTestId(`palette-${await correctSymbol(page)}`).focus()
      await page.keyboard.press('Enter')
    }
    for (let i = 0; i < 3; i++) await page.getByTestId(`palette-${await correctSymbol(page)}`).click()
    await page.getByTestId(`palette-${await wrongSymbol(page)}`).click()
    await expect(page.getByTestId('answered-count')).toContainText('6')
    await expect(page.getByTestId('coding-row').getByRole('img')).toHaveCount(6)

    await expect(page.getByTestId('subtest-score')).toHaveText(t.score, { timeout: 15_000 })
    const stored = await page.evaluate(() => localStorage.getItem('iq-test:results:v1'))
    expect(JSON.parse(stored!)).toEqual([expect.objectContaining({ subtestId: 'coding', rawScore: 5, maxScore: 120 })])
  })
}

test('coding: leaving the page stops the timer and saves nothing', async ({ page }) => {
  await page.goto('./#/battery/wisc-v/coding?seed=2&time=2')
  await page.getByTestId('subtest-frame').getByRole('button').first().click()
  for (let i = 0; i < 6; i++) {
    await page.getByTestId(`palette-${await correctSymbol(page)}`).click()
    await page.getByTestId('next').click()
  }
  await page.getByTestId('start-scored').click()
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('link', { name: 'Leave test' }).click()
  await expect(page).toHaveURL(/#\/battery\/wisc-v$/)
  await page.waitForTimeout(3000)
  expect(await page.evaluate(() => localStorage.getItem('iq-test:results:v1'))).toBeNull()
})

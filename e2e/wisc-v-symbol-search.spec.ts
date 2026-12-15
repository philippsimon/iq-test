import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale } from './helpers'

/**
 * Symbol search (wisc-v). `?time=<s>` shortens the scored phase. Keyboard:
 * Y, J or S = yes, N = no. The answer key is read from `data-answer` only.
 */
const texts = {
  en: { name: 'Symbol Search', practice: 'Try an example', yes: 'Yes', no: 'No', yesKey: 'y', correct: 'Correct!', wrong: 'The right answer is', score: 'Your score: 3 of 60' },
  de: { name: 'Zeichen suchen', practice: 'Beispiel ausprobieren', yes: 'Ja', no: 'Nein', yesKey: 'j', correct: 'Richtig!', wrong: 'Die richtige Antwort ist', score: 'Dein Ergebnis: 3 von 60' },
  'pt-BR': { name: 'Procurar Símbolos', practice: 'Fazer um exemplo', yes: 'Sim', no: 'Não', yesKey: 's', correct: 'Correto!', wrong: 'A resposta certa é', score: 'Sua pontuação: 3 de 60' },
  'pt-PT': { name: 'Pesquisa de Símbolos', practice: 'Experimentar um exemplo', yes: 'Sim', no: 'Não', yesKey: 's', correct: 'Certo!', wrong: 'A resposta certa é', score: 'A tua pontuação: 3 de 60' },
} as const

const answerOf = async (page: Page) =>
  (await page.getByTestId('symbol-search-runner').getAttribute('data-answer')) as 'yes' | 'no'

for (const lang of ['en', 'de', 'pt-BR', 'pt-PT'] as const) {
  test(`symbol search: practice, scored phase and time-out (${lang})`, async ({ browser }) => {
    const t = texts[lang]
    const page = await pageWithLocale(browser, lang)
    await page.goto('./#/battery/wisc-v/symbol-search?seed=1&time=6')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.name)
    await page.getByRole('button', { name: t.practice }).click()

    // Practice: 3 untimed items with feedback; the first answer is wrong on purpose.
    await expect(page.getByTestId('targets').getByRole('img')).toHaveCount(2)
    await expect(page.getByTestId('group').getByRole('img')).toHaveCount(5)
    await expect(page.getByTestId('time-left')).toHaveCount(0)
    const first = await answerOf(page)
    await page.getByRole('button', { name: first === 'yes' ? t.no : t.yes }).click()
    await expect(page.getByTestId('feedback')).toContainText(t.wrong)
    await page.getByTestId('next').click()
    for (let i = 1; i < 3; i++) {
      await page.keyboard.press((await answerOf(page)) === 'yes' ? t.yesKey : 'n')
      await expect(page.getByTestId('feedback')).toContainText(t.correct)
      await page.getByTestId('next').click()
    }

    // Scored phase: 4 correct (keyboard and buttons), 1 wrong → 4 − 1 = 3.
    await page.getByTestId('start-scored').click()
    await expect(page.getByTestId('time-left')).toBeVisible()
    for (let i = 0; i < 2; i++) await page.keyboard.press((await answerOf(page)) === 'yes' ? t.yesKey : 'n')
    for (let i = 0; i < 2; i++) await page.getByTestId(`answer-${await answerOf(page)}`).click()
    await page.getByTestId(`answer-${(await answerOf(page)) === 'yes' ? 'no' : 'yes'}`).click()
    await expect(page.getByTestId('answered-count')).toContainText('5')

    await expect(page.getByTestId('subtest-score')).toHaveText(t.score, { timeout: 15_000 })
    const stored = await page.evaluate(() => localStorage.getItem('iq-test:results:v1'))
    expect(JSON.parse(stored!)).toEqual([expect.objectContaining({ subtestId: 'symbol-search', rawScore: 3, maxScore: 60 })])
  })
}

test('symbol search: the other language key also works', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'de')
  await page.goto('./#/battery/wisc-v/symbol-search?seed=3')
  await page.getByRole('button', { name: texts.de.practice }).click()
  const answer = await answerOf(page)
  await page.keyboard.press(answer === 'yes' ? 'y' : 'n')
  await expect(page.getByTestId('feedback')).toContainText(texts.de.correct)
})

test('symbol search: S (Portuguese "Sim") also means yes in English', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await page.goto('./#/battery/wisc-v/symbol-search?seed=3')
  await page.getByRole('button', { name: texts.en.practice }).click()
  const answer = await answerOf(page)
  await page.keyboard.press(answer === 'yes' ? 's' : 'n')
  await expect(page.getByTestId('feedback')).toContainText(texts.en.correct)
})

test('symbol search: wisc-v overview lists both processing-speed subtests', async ({ page }) => {
  await page.goto('./#/battery/wisc-v')
  await expect(page.getByTestId('area-PSI')).toContainText('Coding')
  await expect(page.getByTestId('area-PSI')).toContainText('Symbol Search')
})

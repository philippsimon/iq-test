import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale, expectScore } from './helpers'

const URL = './#/battery/wisc-v/similarities?seed=1'

const texts = {
  en: { name: 'Similarities', practicePair: /carrot\s*–\s*potato/, firstPair: /bus\s*–\s*train/, score: 'Your score: 24 of 24', zero: 'Your score: 0 of 24', ids: 'sim-en' },
  de: { name: 'Gemeinsamkeiten', practicePair: /Möhre\s*–\s*Kartoffel/, firstPair: /Straßenbahn\s*–\s*Auto/, score: 'Dein Ergebnis: 24 von 24', zero: 'Dein Ergebnis: 0 von 24', ids: 'sim-de' },
  'pt-BR': { name: 'Semelhanças', practicePair: /cenoura\s*–\s*batata/, firstPair: /ônibus\s*–\s*trem/, score: 'Sua pontuação: 24 de 24', zero: 'Sua pontuação: 0 de 24', ids: 'sim-ptbr' },
  'pt-PT': { name: 'Semelhanças', practicePair: /cenoura\s*–\s*batata/, firstPair: /autocarro\s*–\s*comboio/, score: 'A tua pontuação: 24 de 24', zero: 'A tua pontuação: 0 de 24', ids: 'sim-ptpt' },
} as const

async function correctIndex(page: Page): Promise<number> {
  return Number(await page.getByTestId('choice-runner').getAttribute('data-correct-index'))
}

async function answer(page: Page, correct: boolean): Promise<void> {
  const i = await correctIndex(page)
  await page.getByTestId(`option-${correct ? i : (i + 1) % 4}`).click()
}

async function doPractice(page: Page): Promise<void> {
  await page.getByTestId('subtest-frame').getByRole('button').first().click()
  for (let n = 0; n < 2; n++) {
    await answer(page, true)
    await expect(page.getByTestId('feedback')).toBeVisible()
    await page.getByTestId('next').click()
  }
  await page.getByTestId('start-scored').click()
}

for (const lang of ['en', 'de', 'pt-BR', 'pt-PT'] as const) {
  test.describe(`similarities (${lang})`, () => {
    test('practice with feedback, then all scored items', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto(URL)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts[lang].name)
      await page.getByTestId('subtest-frame').getByRole('button').first().click()

      // Practice: German run shows German words.
      await expect(page.getByTestId('word-pair')).toHaveText(texts[lang].practicePair)
      await expect(page.getByRole('group').getByRole('button')).toHaveCount(4)
      const i = await correctIndex(page)
      await page.getByTestId(`option-${(i + 1) % 4}`).click()
      await expect(page.getByTestId('feedback')).toBeVisible()
      await page.getByTestId('next').click()
      await answer(page, true)
      await expect(page.getByTestId('feedback')).toBeVisible()
      await page.getByTestId('next').click()
      await page.getByTestId('start-scored').click()

      await expect(page.getByTestId('word-pair')).toHaveText(texts[lang].firstPair)
      for (let n = 0; n < 24; n++) {
        await expect(page.getByTestId('choice-runner')).toHaveAttribute('data-item-id', `${texts[lang].ids}-${String(n + 1).padStart(2, '0')}`)
        await answer(page, true)
      }
      await expectScore(page, texts[lang].score)
    })

    test('stops after three wrong answers in a row', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto(URL)
      await doPractice(page)
      for (let n = 0; n < 3; n++) await answer(page, false)
      await expectScore(page, texts[lang].zero)
    })
  })
}

test('keeps the item language when the UI language changes mid-test', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await page.goto(URL)
  await doPractice(page)
  await expect(page.getByTestId('word-pair')).toHaveText(texts.en.firstPair)
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByTestId('language-switcher').selectOption('de')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts.de.name)
  await expect(page.getByTestId('word-pair')).toHaveText(texts.en.firstPair)
  await answer(page, true)
  await expect(page.getByTestId('word-pair')).toHaveText(/strawberry/)
})

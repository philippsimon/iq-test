import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale, expectScore } from './helpers'

const URL = './#/battery/icar/verbal-reasoning?seed=1'

const texts = {
  en: { name: 'Verbal Reasoning', practice: /Glove is to hand/, first: /Feather is to bird/, score: 'Your score: 12 of 12', zero: 'Your score: 0 of 12', ids: 'vr-en' },
  de: { name: 'Sprachliches Schlussfolgern', practice: /Handschuh verhält sich zu Hand/, first: /Wolle verhält sich zu Schaf/, score: 'Dein Ergebnis: 12 von 12', zero: 'Dein Ergebnis: 0 von 12', ids: 'vr-de' },
  'pt-BR': { name: 'Raciocínio Verbal', practice: /Luva está para mão/, first: /Pena está para pássaro/, score: 'Sua pontuação: 12 de 12', zero: 'Sua pontuação: 0 de 12', ids: 'vr-ptbr' },
  'pt-PT': { name: 'Raciocínio Verbal', practice: /Luva está para mão/, first: /Pena está para ave/, score: 'A tua pontuação: 12 de 12', zero: 'A tua pontuação: 0 de 12', ids: 'vr-ptpt' },
} as const

async function answer(page: Page, correct: boolean): Promise<void> {
  const i = Number(await page.getByTestId('choice-runner').getAttribute('data-correct-index'))
  await page.getByTestId(`option-${correct ? i : (i + 1) % 6}`).click()
}

async function startScored(page: Page): Promise<void> {
  await page.getByTestId('subtest-frame').getByRole('button').first().click()
  await answer(page, true)
  await expect(page.getByTestId('feedback')).toBeVisible()
  await page.getByTestId('next').click()
  await page.getByTestId('start-scored').click()
}

for (const lang of ['en', 'de', 'pt-BR', 'pt-PT'] as const) {
  test.describe(`verbal reasoning (${lang})`, () => {
    test('practice with feedback, then all scored items', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto(URL)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts[lang].name)
      await page.getByTestId('subtest-frame').getByRole('button').first().click()

      await expect(page.getByTestId('item-text')).toHaveText(texts[lang].practice)
      await expect(page.getByRole('group').getByRole('button')).toHaveCount(6)
      await answer(page, false)
      await expect(page.getByTestId('feedback')).toBeVisible()
      await page.getByTestId('next').click()
      await page.getByTestId('start-scored').click()

      await expect(page.getByTestId('item-text')).toHaveText(texts[lang].first)
      await expect(page.getByTestId('time-left')).toHaveCount(0)
      for (let n = 0; n < 12; n++) {
        await expect(page.getByTestId('choice-runner')).toHaveAttribute('data-item-id', `${texts[lang].ids}-${String(n + 1).padStart(2, '0')}`)
        await answer(page, true)
      }
      await expectScore(page, texts[lang].score)
    })

    test('has no discontinue rule', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto(URL)
      await startScored(page)
      for (let n = 0; n < 12; n++) {
        await expect(page.getByTestId('choice-runner')).toHaveAttribute('data-item-id', `${texts[lang].ids}-${String(n + 1).padStart(2, '0')}`)
        await answer(page, false)
      }
      await expectScore(page, texts[lang].zero)
    })
  })
}

test('keeps the item language when the UI language changes mid-test', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'de')
  await page.goto(URL)
  await startScored(page)
  await page.getByRole('button', { name: 'Menü' }).click()
  await page.getByTestId('language-switcher').selectOption('en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts.en.name)
  await expect(page.getByTestId('item-text')).toHaveText(texts.de.first)
})

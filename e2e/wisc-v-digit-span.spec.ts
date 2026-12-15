import { expect, test, type Page } from '@playwright/test'
import { pageWithLocale, expectScore } from './helpers'

/**
 * Digit memory (wisc-v/digit-span). `?fast=1` shortens the digit presentation
 * so a full run takes a few seconds; one test checks the normal timing.
 */
const texts = {
  en: {
    name: 'Digit Memory',
    tryExample: 'Try an example',
    start: 'Start the test',
    keypad: 'Number pad',
    backspace: 'Delete last digit',
    submit: 'Done',
    backward: 'Backwards',
    sequencing: 'Smallest to largest',
    score: 'Your score: 7 of 46',
    completed: 'Completed',
  },
  de: {
    name: 'Zahlen merken',
    tryExample: 'Beispiel ausprobieren',
    start: 'Test starten',
    keypad: 'Ziffernfeld',
    backspace: 'Letzte Ziffer löschen',
    submit: 'Fertig',
    backward: 'Rückwärts',
    sequencing: 'Von klein nach groß',
    score: 'Dein Ergebnis: 7 von 46',
    completed: 'Erledigt',
  },
} as const

type Input = 'keypad' | 'keyboard'

/** Waits for trial `id` to accept input, then answers it right or wrong. */
async function answer(page: Page, id: string, right: boolean, input: Input = 'keypad') {
  const trial = page.getByTestId('digit-span-trial')
  await expect(trial).toHaveAttribute('data-trial-id', id)
  await expect(trial).toHaveAttribute('data-stage', 'responding')
  const expected = (await trial.getAttribute('data-expected'))!
  // Generated digits are 1–9, so a leading 0 is always wrong.
  const typed = right ? expected : `0${expected.slice(1)}`
  for (const d of typed) {
    if (input === 'keypad') await page.getByTestId(`key-${d}`).click()
    else await page.keyboard.press(d)
  }
  await expect(page.getByTestId('digit-span-response')).toHaveAttribute('data-value', typed)
  if (input === 'keypad') await page.getByTestId('key-submit').click()
  else await page.keyboard.press('Enter')
}

async function practice(page: Page, id: string, right: boolean, input: Input = 'keypad') {
  await answer(page, id, right, input)
  const feedback = page.getByTestId('digit-span-feedback')
  await expect(feedback).toHaveAttribute('data-correct', String(right))
  if (input === 'keypad') await page.getByTestId('digit-span-next').click()
  else await page.keyboard.press('Enter')
}

for (const lang of ['en', 'de'] as const) {
  const t = texts[lang]
  test(`digit span: full run with practice and discontinue rule (${lang})`, async ({ browser }) => {
    const page = await pageWithLocale(browser, lang)
    await page.goto('./#/battery/wisc-v/digit-span?seed=1&fast=1')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.name)
    await page.getByRole('button', { name: t.tryExample }).click()

    // Part 1 example (SubtestFrame practice phase), with accessible keypad.
    await expect(page.getByRole('group', { name: t.keypad })).toBeVisible()
    await expect(page.getByRole('button', { name: t.backspace })).toBeVisible()
    await expect(page.getByRole('button', { name: t.submit })).toBeVisible()
    await practice(page, 'forward-practice', true)
    await page.getByRole('button', { name: t.start }).click()

    // Forward: lengths 2 and 3 right, both of length 4 wrong → part stops (4 points).
    await answer(page, 'forward-2-1', true)
    await answer(page, 'forward-2-2', true)
    await answer(page, 'forward-3-1', true)
    await answer(page, 'forward-3-2', true)
    await answer(page, 'forward-4-1', false)
    await answer(page, 'forward-4-2', false)

    // Backward: intro, wrong example with feedback, then one right (1 point).
    await expect(page.getByTestId('digit-span-part-intro')).toBeVisible()
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(t.backward)
    await page.getByTestId('digit-span-part-practice').click()
    await practice(page, 'backward-practice', false)
    await answer(page, 'backward-2-1', true)
    await answer(page, 'backward-2-2', false)
    // One wrong at length 2 does not stop the part; both wrong at length 3 do.
    await answer(page, 'backward-3-1', false)
    await answer(page, 'backward-3-2', false)

    // Sequencing with the physical keyboard (2 points), including a correction.
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(t.sequencing)
    await page.getByTestId('digit-span-part-practice').click()
    await practice(page, 'sequencing-practice', true, 'keyboard')
    const trial = page.getByTestId('digit-span-trial')
    await expect(trial).toHaveAttribute('data-trial-id', 'sequencing-2-1')
    await expect(trial).toHaveAttribute('data-stage', 'responding')
    await page.keyboard.press('7')
    await page.keyboard.press('Backspace')
    await expect(page.getByTestId('digit-span-response')).toHaveAttribute('data-value', '')
    await answer(page, 'sequencing-2-1', true, 'keyboard')
    await answer(page, 'sequencing-2-2', true, 'keyboard')
    await answer(page, 'sequencing-3-1', false, 'keyboard')
    await answer(page, 'sequencing-3-2', false)

    await expect(page.getByTestId('subtest-done')).toBeVisible()
    await expectScore(page, t.score)

    await page.goto('./#/battery/wisc-v')
    await expect(page.getByTestId('subtest-card-digit-span')).toContainText(t.completed)
    await expect(page.getByTestId('area-WMI')).toContainText(t.name)
  })
}

test('digit span: digits appear one at a time with normal timing', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await page.goto('./#/battery/wisc-v/digit-span?seed=1')
  await page.getByRole('button', { name: 'Try an example' }).click()
  const trial = page.getByTestId('digit-span-trial')
  await expect(trial).toHaveAttribute('data-stage', 'presenting')
  const expected = (await trial.getAttribute('data-expected'))!
  const display = page.getByTestId('digit-display')
  // Keypad is locked while digits are shown.
  await expect(page.getByTestId('key-1')).toBeDisabled()
  await expect(display).toHaveText(expected[0]!)
  const digit = page.getByTestId('shown-digit')
  const firstSize = await digit.evaluate((e) => e.getBoundingClientRect().height)
  await expect(display).toHaveText(expected[1]!)
  // Regression: the second digit used to reuse the pause dot's element and render tiny.
  await expect(digit).toHaveText(expected[1]!)
  expect(await digit.evaluate((e) => e.getBoundingClientRect().height)).toBe(firstSize)
  expect(firstSize).toBeGreaterThan(60)
  await expect(trial).toHaveAttribute('data-stage', 'responding', { timeout: 5000 })
  await expect(page.getByTestId('key-1')).toBeEnabled()
  await expect(display).not.toContainText(expected[1]!)
})

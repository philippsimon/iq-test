import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { pageWithLocale } from './helpers'

/** Raw scores near the provisional age-10 expectation, with clear strength (WMI) and weakness (PSI). */
const r = (subtestId: string, rawScore: number, maxScore: number) => ({
  batteryId: 'wisc-v',
  subtestId,
  rawScore,
  maxScore,
  durationMs: 1000,
  completedAt: '2026-12-15T10:00:00.000Z',
})
const ALL = [
  r('similarities', 14, 24),
  r('visual-puzzles', 9, 20),
  r('matrix-reasoning', 15, 26),
  r('digit-span', 32, 46),
  r('coding', 30, 120),
  r('symbol-search', 18, 60),
]

async function seed(page: Page, results: unknown[], child?: unknown) {
  await page.addInitScript(
    ([res, ch]) => {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem('iq-test:results:v1', JSON.stringify(res))
        if (ch) localStorage.setItem('iq-test:child:v1', JSON.stringify({ 'wisc-v': ch }))
        sessionStorage.setItem('seeded', '1')
      }
    },
    [results, child] as const,
  )
}

/** Opens a results page; partial results are behind the results gate, so reveal them like an adult would. */
async function openResults(page: Page, path: string) {
  await page.goto(path)
  const locked = page.getByTestId('results-locked')
  await expect(page.getByTestId('ability-report').or(locked)).toBeVisible()
  if (await locked.isVisible()) await locked.getByRole('button').first().click()
}

const T = {
  en: { full: /about \d+–\d+/, strength: 'Relative strength', weakness: 'Relative weakness', needAge: 'Enter the child', pdfWord: 'Working Memory' },
  de: { full: /etwa \d+–\d+/, strength: 'Relative Stärke', weakness: 'Relative Schwäche', needAge: 'Gib das Alter', pdfWord: 'Arbeitsged' },
} as const

for (const lang of ['en', 'de'] as const) {
  test.describe(`ability report (${lang})`, () => {
    test('asks for age, then shows bands and profile', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await seed(page, ALL)
      await openResults(page, './#/battery/wisc-v/results')
      await expect(page.getByTestId('need-age')).toContainText(T[lang].needAge)
      await page.getByTestId('child-years').fill('10')
      await page.getByTestId('child-months').fill('0')
      await expect(page.getByTestId('band-full')).toContainText(T[lang].full)
      await expect(page.getByTestId('band-nonverbal')).toContainText(T[lang].full)
      await expect(page.getByTestId('estimate-caveat')).toBeVisible()
      await expect(page.getByTestId('profile-WMI')).toHaveAttribute('data-level', 'strength')
      await expect(page.getByTestId('profile-WMI')).toContainText(T[lang].strength)
      await expect(page.getByTestId('profile-PSI')).toHaveAttribute('data-level', 'weakness')
      await expect(page.getByTestId('profile-PSI')).toContainText(T[lang].weakness)
      // persisted locally
      await page.reload()
      await expect(page.getByTestId('child-years')).toHaveValue('10')
    })

    test('exports a PNG image and a PDF report', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await seed(page, ALL, { nickname: 'Mia', years: 10, months: 3 })
      await openResults(page, './#/battery/wisc-v/results')
      await expect(page.getByTestId('band-full')).toBeVisible()

      const [png] = await Promise.all([page.waitForEvent('download'), page.getByTestId('export-image').click()])
      expect(png.suggestedFilename()).toMatch(/Mia-\d{4}-\d{2}-\d{2}\.png$/)
      const pngBytes = readFileSync((await png.path())!)
      expect(pngBytes.subarray(1, 4).toString()).toBe('PNG')

      const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByTestId('export-pdf').click()])
      expect(pdf.suggestedFilename()).toMatch(/\.pdf$/)
      const pdfText = readFileSync((await pdf.path())!).toString('latin1')
      expect(pdfText.startsWith('%PDF')).toBe(true)
      expect(pdfText).toContain(T[lang].pdfWord)
      expect(pdfText).toContain('Mia')
    })
  })
}

test('nonverbal band works without the verbal subtest; full band then explains what is missing', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await seed(page, ALL.filter((x) => x.subtestId !== 'similarities'), { nickname: '', years: 10, months: 0 })
  await openResults(page, './#/battery/wisc-v/results')
  await expect(page.getByTestId('band-nonverbal')).toContainText(/about \d+–\d+/)
  await expect(page.getByTestId('band-full')).toContainText('including verbal comprehension')
})

for (const years of ['4', '40']) {
  test(`no estimate for age ${years} (outside the norm ages)`, async ({ browser }) => {
    const page = await pageWithLocale(browser, 'en')
    await seed(page, ALL)
    await openResults(page, './#/battery/wisc-v/results')
    await page.getByTestId('child-years').fill(years)
    await expect(page.getByTestId('age-out-of-range')).toContainText('6–16')
    await expect(page.getByTestId('band-full')).toHaveCount(0)
    // profile falls back to percent correct
    await expect(page.getByTestId('profile-chart')).toBeVisible()
  })
}

test('months are clamped and empty months count as 0 in the PDF', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await seed(page, ALL, { nickname: 'Mia', years: 10, months: 15 })
  await openResults(page, './#/battery/wisc-v/results')
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByTestId('export-pdf').click()])
  const text = readFileSync((await pdf.path())!).toString('latin1')
  expect(text).toContain('10 years, 11 months')
  await page.getByTestId('child-months').fill('')
  const [pdf2] = await Promise.all([page.waitForEvent('download'), page.getByTestId('export-pdf').click()])
  expect(readFileSync((await pdf2.path())!).toString('latin1')).toContain('10 years, 0 months')
})

test('PDF reports completed areas even when there is too little data for a profile', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await seed(page, [ALL[0], ALL[2]], { nickname: '', years: 10, months: 0 })
  await openResults(page, './#/battery/wisc-v/results')
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByTestId('export-pdf').click()])
  const text = readFileSync((await pdf.path())!).toString('latin1')
  // similarities 14/24 and matrix 15/26 are both 58 %; the other three areas are not taken
  expect(text.split('Result: 58 % correct').length - 1).toBe(2)
  expect(text.split('Result: not taken').length - 1).toBe(3)
})

test('a nickname in a non-Latin script still produces a PDF', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await seed(page, ALL, { nickname: 'Алиса 小明', years: 10, months: 0 })
  await openResults(page, './#/battery/wisc-v/results')
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByTestId('export-pdf').click()])
  const bytes = readFileSync((await pdf.path())!)
  expect(bytes.subarray(0, 4).toString()).toBe('%PDF')
  // the name is embedded as an image, not as garbled text
  expect(bytes.toString('latin1')).not.toContain('Child: ')
})

test('too little data shows no estimate and no profile', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await seed(page, [ALL[0], ALL[2]], { nickname: '', years: 10, months: 0 })
  await openResults(page, './#/battery/wisc-v/results')
  await expect(page.getByTestId('band-full')).toContainText('at least four areas')
  await expect(page.getByTestId('band-nonverbal')).toContainText('at least three')
  await expect(page.getByTestId('profile-need-more')).toBeVisible()
})

test('deleting results also deletes child details', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await seed(page, ALL, { nickname: 'Mia', years: 10, months: 3 })
  await openResults(page, './#/battery/wisc-v/results')
  page.on('dialog', (d) => d.accept())
  await page.getByRole('button', { name: 'Delete my results' }).click()
  await expect(page.getByTestId('results-empty')).toBeVisible()
  const stored = await page.evaluate(() => localStorage.getItem('iq-test:child:v1'))
  expect(stored).toBe('{}')
})

test('icar battery shows the profile but no age estimate', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  const ir = (subtestId: string, rawScore: number) => ({ ...r(subtestId, rawScore, 12), batteryId: 'icar' })
  await seed(page, [ir('matrix-reasoning', 6), ir('letter-number-series', 10), ir('verbal-reasoning', 7)])
  await openResults(page, './#/battery/icar/results')
  await expect(page.getByTestId('ability-report')).toBeVisible()
  await expect(page.getByTestId('band-full')).toHaveCount(0)
  await expect(page.getByTestId('profile-LN')).toHaveAttribute('data-level', 'strength')
  await expect(page.getByTestId('ability-report')).toContainText('About the person')
})

test('the report stays hidden behind the results gate until revealed', async ({ browser }) => {
  const page = await pageWithLocale(browser, 'en')
  await seed(page, ALL.slice(0, 3), { nickname: 'Mia', years: 10, months: 0 })
  await page.goto('./#/battery/wisc-v/results')
  await expect(page.getByTestId('results-locked')).toBeVisible()
  await expect(page.getByTestId('ability-report')).toHaveCount(0)
  await page.getByRole('button', { name: 'Show results now (for adults)' }).click()
  await expect(page.getByTestId('ability-report')).toBeVisible()
})

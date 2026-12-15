import { expect, test } from '@playwright/test'
import { pageWithLocale, seedResults } from './helpers'

const ICAR = ['matrix-reasoning', 'letter-number-series', 'verbal-reasoning', 'three-d-rotation']
const result = (subtestId: string, rawScore: number) => ({
  batteryId: 'icar',
  subtestId,
  rawScore,
  maxScore: 12,
  durationMs: 1,
  completedAt: '2026-01-01T00:00:00.000Z',
})

const texts = {
  en: { delete: 'Delete my results', progress: '2 of 4 subtests finished', showNow: 'Show results now (for adults)', completed: 'Completed', score: /\d+ of 12/ },
  de: { delete: 'Meine Ergebnisse löschen', progress: '2 von 4 Untertests abgeschlossen', showNow: 'Ergebnisse jetzt anzeigen (für Erwachsene)', completed: 'Erledigt', score: /\d+ von 12/ },
} as const

for (const lang of ['en', 'de'] as const) {
  const t = texts[lang]
  test.describe(`no scores until the end (${lang})`, () => {
    test('overview and results hide scores while subtests are open', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await seedResults(page, [result(ICAR[0]!, 7), result(ICAR[1]!, 3)])
      await page.goto('./#/battery/icar')
      const card = page.getByTestId(`subtest-card-${ICAR[0]}`)
      await expect(card).toContainText(t.completed)
      await expect(card).not.toContainText(t.score)

      await page.goto('./#/battery/icar/results')
      await expect(page.getByTestId('results-locked')).toContainText(t.progress)
      await expect(page.getByTestId('index-MR')).toHaveCount(0)
      await expect(page.getByRole('button', { name: t.delete })).toBeVisible()
      await page.getByRole('button', { name: t.showNow }).click()
      await expect(page.getByTestId('results-locked')).toHaveCount(0)
      await expect(page.locator('[data-testid^="index-"]').first()).toBeVisible()
    })

    test('results show directly once all subtests are finished', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await seedResults(page, ICAR.map((id) => result(id, 6)))
      await page.goto('./#/battery/icar/results')
      await expect(page.getByTestId('results-locked')).toHaveCount(0)
      await expect(page.locator('[data-testid^="index-"]').first()).toBeVisible()
    })
  })
}

import { test } from '@playwright/test'
import { readdirSync, existsSync } from 'node:fs'
import { pageWithLocale } from './helpers'

/**
 * Regenerates documentation screenshots in both languages:
 *   npm run screenshots  →  docs/screenshots/<lang>-<name>.png
 * Every subtest found under src/batteries/<battery>/subtests/<id>/ gets an
 * "intro" and a "practice" screenshot automatically (seed=1), so subtest
 * branches never need to edit this file.
 */
const pages: { name: string; path: string; practice?: boolean; seed?: boolean }[] = [
  { name: 'home', path: './' },
  { name: 'results-wisc-v', path: './#/battery/wisc-v/results', seed: true },
]

/** Example results for the ability report screenshot (fictional child). */
const exampleResults = [
  ['similarities', 16, 24],
  ['visual-puzzles', 9, 20],
  ['matrix-reasoning', 15, 26],
  ['digit-span', 32, 46],
  ['coding', 30, 120],
  ['symbol-search', 18, 60],
].map(([subtestId, rawScore, maxScore]) => ({
  batteryId: 'wisc-v',
  subtestId,
  rawScore,
  maxScore,
  durationMs: 1000,
  completedAt: '2026-12-15T10:00:00.000Z',
}))

for (const battery of readdirSync('src/batteries', { withFileTypes: true })) {
  if (!battery.isDirectory() || !existsSync(`src/batteries/${battery.name}/battery.ts`)) continue
  pages.push({ name: `battery-${battery.name}`, path: `./#/battery/${battery.name}` })
  const dir = `src/batteries/${battery.name}/subtests`
  if (!existsSync(dir)) continue
  for (const sub of readdirSync(dir, { withFileTypes: true })) {
    if (!sub.isDirectory()) continue
    pages.push({
      name: `${battery.name}-${sub.name}`,
      path: `./#/battery/${battery.name}/${sub.name}?seed=1`,
      practice: true,
    })
  }
}

for (const lang of ['en', 'de'] as const) {
  for (const p of pages) {
    test(`${lang}-${p.name}`, async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      if (p.seed) {
        await page.addInitScript((r) => {
          localStorage.setItem('iq-test:results:v1', JSON.stringify(r))
          localStorage.setItem('iq-test:child:v1', JSON.stringify({ 'wisc-v': { nickname: 'Mia', years: 10, months: 3 } }))
        }, exampleResults)
      }
      await page.goto(p.path)
      await page.waitForLoadState('networkidle')
      await page.screenshot({ path: `docs/screenshots/${lang}-${p.name}.png`, fullPage: true })
      if (p.practice) {
        await page.getByTestId('subtest-frame').getByRole('button').first().click()
        await page.waitForTimeout(300)
        await page.screenshot({ path: `docs/screenshots/${lang}-${p.name}-practice.png`, fullPage: true })
      }
    })
  }
}

// Tablet in distraction-free test mode with large text, menu closed and open.
for (const lang of ['en', 'de'] as const) {
  test(`${lang}-tablet-focus-mode`, async ({ browser }) => {
    const page = await pageWithLocale(browser, lang)
    await page.setViewportSize({ width: 820, height: 1180 })
    await page.addInitScript(() => localStorage.setItem('iq-test:text-size:v1', 'large'))
    await page.goto('./#/battery/wisc-v/matrix-reasoning?seed=1')
    await page.getByTestId('subtest-frame').getByRole('button').first().click()
    await page.waitForTimeout(300)
    await page.screenshot({ path: `docs/screenshots/${lang}-tablet-focus-mode.png` })
    await page.getByTestId('focus-menu-button').click()
    await page.screenshot({ path: `docs/screenshots/${lang}-tablet-focus-menu.png` })
  })
}

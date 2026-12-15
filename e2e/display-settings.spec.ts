import { expect, test } from '@playwright/test'
import { pageWithLocale } from './helpers'

const texts = {
  en: { nav: 'Tests', tryExample: 'Try an example', start: 'Start the test', menu: 'Menu', leave: 'Leave test', back: /Back to overview/, xl: 'Extra large text size', textSize: 'Text size' },
  de: { nav: 'Tests', tryExample: 'Beispiel ausprobieren', start: 'Test starten', menu: 'Menü', leave: 'Test verlassen', back: /Zurück zur Übersicht/, xl: 'Sehr große Textgröße', textSize: 'Textgröße' },
} as const

const rootFontSize = (page: import('@playwright/test').Page) =>
  page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))

for (const lang of ['en', 'de'] as const) {
  const t = texts[lang]
  test.describe(`display settings (${lang})`, () => {
    test('text size can be enlarged and is remembered', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./')
      expect(await rootFontSize(page)).toBe(16)
      const xl = page.getByRole('group', { name: t.textSize }).getByRole('button', { name: t.xl })
      await expect(xl).toHaveAttribute('aria-pressed', 'false')
      await xl.click()
      await expect(xl).toHaveAttribute('aria-pressed', 'true')
      expect(await rootFontSize(page)).toBe(24)
      await page.reload()
      expect(await rootFontSize(page)).toBe(24)
      await expect(page.getByRole('button', { name: t.xl })).toHaveAttribute('aria-pressed', 'true')
    })

    test('hides header, footer and back link during a test behind a menu', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./#/battery/icar/letter-number-series?seed=5')
      const nav = page.getByRole('link', { name: t.nav, exact: true })
      const menu = page.getByRole('button', { name: t.menu })
      // Instructions: normal page chrome.
      await expect(nav).toBeVisible()
      await expect(page.getByTestId('trademark-notice')).toBeVisible()
      await expect(menu).toHaveCount(0)

      await page.getByRole('button', { name: t.tryExample }).click()
      await expect(nav).toHaveCount(0)
      await expect(page.getByTestId('trademark-notice')).toHaveCount(0)
      await expect(page.getByRole('link', { name: t.back })).toHaveCount(0)
      await expect(page.getByTestId('language-switcher')).toBeHidden()
      await expect(menu).toHaveAttribute('aria-expanded', 'false')

      // Menu holds text size and leave; Escape closes it and returns focus.
      await menu.click()
      await expect(menu).toHaveAttribute('aria-expanded', 'true')
      await expect(page.getByRole('link', { name: t.leave })).toBeVisible()
      await expect(page.getByTestId('language-switcher')).toBeVisible()
      await page.getByRole('button', { name: t.xl }).click()
      expect(await rootFontSize(page)).toBe(24)
      await page.keyboard.press('Escape')
      await expect(page.getByRole('link', { name: t.leave })).toBeHidden()
      await expect(menu).toBeFocused()

      // Tabbing out of the open menu closes it.
      await menu.click()
      await expect(page.getByTestId('text-size-normal')).toBeFocused()
      for (let i = 0; i < 5; i++) await page.keyboard.press('Tab')
      await expect(page.getByRole('link', { name: t.leave })).toBeHidden()

      // Finish practice and all scored items: normal chrome comes back.
      const runner = page.getByTestId('choice-runner')
      await page.getByTestId(`option-${await runner.getAttribute('data-correct-index')}`).click()
      await expect(page.getByTestId('correct-mark')).toHaveCount(1)
      await page.getByTestId('next').click()
      await page.getByRole('button', { name: t.start }).click()
      await expect(nav).toHaveCount(0)
      for (let i = 0; i < 12; i++) {
        await expect(page.getByTestId('item-counter')).toContainText(String(i + 1))
        await page.getByTestId('option-0').click()
      }
      await expect(page.getByTestId('subtest-done')).toBeVisible()
      await expect(nav).toBeVisible()
      await expect(page.getByTestId('trademark-notice')).toBeVisible()
      await expect(menu).toHaveCount(0)
    })

    test('leave test returns to the battery overview', async ({ browser }) => {
      const page = await pageWithLocale(browser, lang)
      await page.goto('./#/battery/wisc-v/similarities?seed=1')
      await page.getByTestId('subtest-frame').getByRole('button').first().click()
      await page.getByRole('button', { name: t.menu }).click()
      await page.getByRole('link', { name: t.leave }).click()
      await expect(page).toHaveURL(/#\/battery\/wisc-v$/)
      await expect(page.getByRole('link', { name: t.nav, exact: true })).toBeVisible()
      await expect(page.getByRole('button', { name: t.menu })).toHaveCount(0)
    })
  })
}

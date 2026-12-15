# Tasks

## 1. Text size

- [x] 1.1 `useDisplaySettings` composable: text size parse/persist/apply on the root element (verify: unit test)
- [x] 1.2 `TextSizeControl.vue` in the header, EN/DE locales (verify: typecheck, i18n parity test)
- [x] 1.3 `CubeSvg`, `ShapeSvg`, `SymbolGlyph` sized in `rem` (verify: screenshots)

## 2. Distraction-free test mode

- [x] 2.1 Shared focus flag set by `SubtestFrame` for practice/ready/test phases
- [x] 2.2 `FocusBar.vue` with burger menu (text size, leave test); `App.vue` hides header/footer, `SubtestView` hides back link
- [x] 2.3 Playwright `e2e/display-settings.spec.ts`: text size persists, header hidden during test, menu, Escape, leave, header back after finish, EN and DE (verify: `npm run test:e2e`)

## 3. Verification

- [x] 3.1 `npm run check` passes
- [x] 3.2 Screenshots regenerated, including a tablet focus-mode screenshot

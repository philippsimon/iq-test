# Proposal

## Why

On a tablet the text and controls are too small, and while a child works on a
subtest the page still shows the site header, navigation, language switcher,
footer notices and a back link. For children with attention difficulties
(e.g. ADHD) these elements are distracting. The owner asked for bigger text,
an option to change the size, and hiding non-essential UI behind a menu
during a test.

## What Changes

- A text size setting with three steps (normal, large, extra large) in the
  site header. It scales all text, buttons and item figures, applies
  immediately and is remembered on this device.
- A distraction-free test mode: from the start of the practice until the end
  of the scored items the site header, footer and back link are hidden. A
  single menu button (burger icon) opens a panel with the text size setting,
  the language switcher and a way to leave the test.
- Item figures that were sized in pixels (cubes, puzzle shapes, symbols) are
  sized in `rem` so they grow with the text size.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `app-shell`: adds the text size setting and the distraction-free test mode.

## Impact

- New `src/composables/useDisplaySettings.ts`, `src/components/TextSizeControl.vue`,
  `src/components/FocusBar.vue`.
- `App.vue`, `AppHeader.vue`, `SubtestFrame.vue`, `SubtestView.vue` and three
  shared SVG components; EN/DE locale keys.
- No change to items, scoring or stored results.

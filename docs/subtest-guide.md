# How to add a subtest

A subtest is one folder; no shared file needs to change (ADR-0008).

```
src/batteries/<battery>/subtests/<subtest-id>/
  index.ts          SubtestDefinition (default export)
  generator.ts      pure, seeded item generation (+ scoring helpers)
  generator.test.ts Vitest: determinism, validity of every item, answer key
  <Name>.vue        UI built on SubtestFrame (+ ChoiceItemRunner for multiple choice)
  locales/en.json   { name, short, instructions, ... }
  locales/de.json   same keys as en.json
  locales/pt-BR.json, locales/pt-PT.json   same keys (ADR-0013)
e2e/<battery>-<subtest-id>.spec.ts   Playwright: full run in EN and DE
openspec/changes/add-<subtest-id>/   proposal, spec delta, tasks
```

## index.ts

```ts
import type { SubtestDefinition } from '../../../../core/types'

const definition: SubtestDefinition = {
  id: 'matrix-reasoning',
  batteryId: 'wisc-v',
  indexArea: 'FRI',          // must be one of the battery's indexAreas
  order: 30,                 // sort order inside the battery
  estimatedMinutes: 6,
  component: () => import('./MatrixReasoning.vue'),
}
export default definition
```

## Component

The component receives `seed: number` and must emit `complete(SubtestResult)`.
`SubtestFrame` does that for you and handles instructions, practice, start
and the score screen:

```vue
<script setup lang="ts">
import SubtestFrame from '../../../../components/subtest/SubtestFrame.vue'
import ChoiceItemRunner from '../../../../components/subtest/ChoiceItemRunner.vue'
import { generateItems, generatePractice } from './generator'
const props = defineProps<{ seed: number }>()
defineEmits(['complete'])
const practice = generatePractice(props.seed)
const items = generateItems(props.seed)
</script>
<template>
  <SubtestFrame battery-id="wisc-v" subtest-id="matrix-reasoning" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <ChoiceItemRunner :items="practice" practice @done="done">...slots...</ChoiceItemRunner>
    </template>
    <template #test="{ finish }">
      <ChoiceItemRunner :items="items" :discontinue-after="3" @done="finish">...slots...</ChoiceItemRunner>
    </template>
  </SubtestFrame>
</template>
```

## Rules

- Items must be original. Do not copy items, pictures or wording from any
  published test (ADR-0004, ADR-0009). Document in the spec how items are made.
- Generators use `createRng(seed)` only. Items must get harder as the test
  proceeds.
- Verbal items are written separately for each language, not translated word
  by word; keep them culturally neutral and age-appropriate.
- Do not render the answer key into visible text. `ChoiceItemRunner` exposes
  `data-correct-index` for tests only.
- `?seed=<n>` in the URL (`#/battery/<b>/<s>?seed=1`) gives reproducible items
  for e2e tests and screenshots. Add your subtest to `e2e/screenshots.spec.ts`.
- Timed subtests: use `timeLimitFromUrl()` / `useCountdown()` from
  `src/batteries/_shared/timing.ts`. `?time=<seconds>` (1–600) overrides the
  scored time limit, e.g. `#/battery/wisc-v/coding?seed=1&time=5` in e2e tests.
- Colour is never the only cue; SVGs have `role="img"` and an `aria-label`
  or are decorative.

import type { NormSet } from './types'

/**
 * PROVISIONAL age expectations for the children's battery (ADR-0012).
 *
 * These are NOT norms from a standardisation sample. They are rough
 * expectations so that a 10-year-old and a 6-year-old with the same raw score
 * are not judged the same. Replace with calibrated values (ADR-0012 option C)
 * as soon as data exists; bump the id when numbers change.
 *
 * - literature: anchored on published developmental findings for the task type
 *   (e.g. typical forward/backward digit spans by age), converted to our
 *   scoring rules.
 * - model: our own assumption from item difficulty and pilot runs.
 */
const norms: NormSet = {
  id: 'wisc-v-provisional-v1',
  batteryId: 'wisc-v',
  nonverbalAreas: ['VSI', 'FRI', 'WMI', 'PSI'],
  requiredAreasFull: ['VCI'],
  areaIntercorrelation: 0.45,
  ageRange: [6, 16],
  subtests: [
    {
      subtestId: 'similarities',
      source: 'model',
      note: '24 multiple-choice items, discontinue after 3 errors.',
      anchors: [
        { age: 6, mean: 8, sd: 4 },
        { age: 10, mean: 14, sd: 4 },
        { age: 16, mean: 19, sd: 3.5 },
      ],
    },
    {
      subtestId: 'visual-puzzles',
      source: 'model',
      note: '20 items, discontinue after 3 errors.',
      anchors: [
        { age: 6, mean: 5, sd: 3 },
        { age: 10, mean: 9, sd: 3.5 },
        { age: 16, mean: 13, sd: 3.5 },
      ],
    },
    {
      subtestId: 'matrix-reasoning',
      source: 'model',
      note: '26 items, discontinue after 3 errors.',
      anchors: [
        { age: 6, mean: 8, sd: 4 },
        { age: 10, mean: 14, sd: 4 },
        { age: 16, mean: 19, sd: 4 },
      ],
    },
    {
      subtestId: 'digit-span',
      source: 'literature',
      note:
        'Typical spans by age (forward about 4.5 / 6 / 6.5–7, backward about 3 / 4 / 5 at ages 6 / 10 / 16) converted to correct trials (2 per length).',
      anchors: [
        { age: 6, mean: 15, sd: 4 },
        { age: 10, mean: 23, sd: 4.5 },
        { age: 16, mean: 28, sd: 5 },
      ],
    },
    {
      subtestId: 'coding',
      source: 'model',
      note: 'Correct symbol selections in 120 s; assumes about 2.5 s per item at age 10.',
      anchors: [
        { age: 6, mean: 25, sd: 8 },
        { age: 10, mean: 45, sd: 10 },
        { age: 16, mean: 70, sd: 12 },
      ],
    },
    {
      subtestId: 'symbol-search',
      source: 'model',
      note: 'Correct minus incorrect in 120 s.',
      anchors: [
        { age: 6, mean: 14, sd: 6 },
        { age: 10, mean: 28, sd: 7 },
        { age: 16, mean: 42, sd: 8 },
      ],
    },
  ],
}

export default norms

import type { SubtestDefinition } from '../../../../core/types'

/** Working memory: digit span task type (forward, backward, sequencing) with original, generated sequences. */
const definition: SubtestDefinition = {
  id: 'digit-span',
  batteryId: 'wisc-v',
  indexArea: 'WMI',
  order: 40,
  estimatedMinutes: 8,
  component: () => import('./DigitSpan.vue'),
}

export default definition

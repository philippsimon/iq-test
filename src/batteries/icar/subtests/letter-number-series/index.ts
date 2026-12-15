import type { SubtestDefinition } from '../../../../core/types'

const definition: SubtestDefinition = {
  id: 'letter-number-series',
  batteryId: 'icar',
  indexArea: 'LN',
  order: 20,
  estimatedMinutes: 6,
  component: () => import('./LetterNumberSeries.vue'),
}

export default definition

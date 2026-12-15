import type { SubtestDefinition } from '../../../../core/types'

const definition: SubtestDefinition = {
  id: 'similarities',
  batteryId: 'wisc-v',
  indexArea: 'VCI',
  order: 10,
  estimatedMinutes: 8,
  component: () => import('./Similarities.vue'),
}

export default definition

import type { SubtestDefinition } from '../../../../core/types'

const definition: SubtestDefinition = {
  id: 'matrix-reasoning',
  batteryId: 'wisc-v',
  indexArea: 'FRI',
  order: 30,
  estimatedMinutes: 10,
  component: () => import('./MatrixReasoning.vue'),
}

export default definition

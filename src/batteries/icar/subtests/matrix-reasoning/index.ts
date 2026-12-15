import type { SubtestDefinition } from '../../../../core/types'

const definition: SubtestDefinition = {
  id: 'matrix-reasoning',
  batteryId: 'icar',
  indexArea: 'MR',
  order: 10,
  estimatedMinutes: 10,
  component: () => import('./MatrixReasoning.vue'),
}

export default definition

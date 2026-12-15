import type { SubtestDefinition } from '../../../../core/types'

const definition: SubtestDefinition = {
  id: 'verbal-reasoning',
  batteryId: 'icar',
  indexArea: 'VR',
  order: 30,
  estimatedMinutes: 8,
  component: () => import('./VerbalReasoning.vue'),
}

export default definition

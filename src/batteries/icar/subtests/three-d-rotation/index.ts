import type { SubtestDefinition } from '../../../../core/types'

const definition: SubtestDefinition = {
  id: 'three-d-rotation',
  batteryId: 'icar',
  indexArea: 'R3D',
  order: 40,
  estimatedMinutes: 8,
  component: () => import('./ThreeDRotation.vue'),
}

export default definition

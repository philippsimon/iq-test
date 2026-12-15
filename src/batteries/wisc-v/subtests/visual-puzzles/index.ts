import type { SubtestDefinition } from '../../../../core/types'

const definition: SubtestDefinition = {
  id: 'visual-puzzles',
  batteryId: 'wisc-v',
  indexArea: 'VSI',
  order: 20,
  estimatedMinutes: 8,
  component: () => import('./VisualPuzzles.vue'),
}

export default definition

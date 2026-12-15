import type { SubtestDefinition } from '../../../../core/types'

/** Timed symbol-coding task (Processing Speed). Items: see generator.ts. */
const definition: SubtestDefinition = {
  id: 'coding',
  batteryId: 'wisc-v',
  indexArea: 'PSI',
  order: 50,
  estimatedMinutes: 4,
  component: () => import('./Coding.vue'),
}
export default definition

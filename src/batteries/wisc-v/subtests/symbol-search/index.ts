import type { SubtestDefinition } from '../../../../core/types'

/** Timed symbol-search task (Processing Speed). Items: see generator.ts. */
const definition: SubtestDefinition = {
  id: 'symbol-search',
  batteryId: 'wisc-v',
  indexArea: 'PSI',
  order: 51,
  estimatedMinutes: 4,
  component: () => import('./SymbolSearch.vue'),
}
export default definition

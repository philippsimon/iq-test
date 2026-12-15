/**
 * Matrix reasoning for the 16+ battery: 12 original, procedurally generated
 * 3×3 matrices of medium to high difficulty (see ../../../_shared/matrix/generator.ts).
 */
import { generateMatrixItems, type MatrixItem, type MatrixSpec } from '../../../_shared/matrix/generator'

export const OPTION_COUNT = 6

export const ITEM_SPECS: readonly MatrixSpec[] = [
  { size: 3, varying: 2, minDistribution: 1 },
  { size: 3, varying: 2, minDistribution: 1 },
  { size: 3, varying: 2, minDistribution: 2 },
  { size: 3, varying: 3, minDistribution: 1 },
  { size: 3, varying: 3, minDistribution: 1 },
  { size: 3, varying: 3, minDistribution: 2 },
  { size: 3, varying: 3, minDistribution: 2 },
  { size: 3, varying: 3, minDistribution: 3 },
  { size: 3, varying: 4, minDistribution: 2 },
  { size: 3, varying: 4, minDistribution: 2 },
  { size: 3, varying: 4, minDistribution: 3 },
  { size: 3, varying: 4, minDistribution: 3 },
]

export const PRACTICE_SPECS: readonly MatrixSpec[] = [{ size: 3, varying: 2, minDistribution: 1 }]

export function generateItems(seed: number): MatrixItem[] {
  return generateMatrixItems(seed, ITEM_SPECS, OPTION_COUNT, 'mr')
}

export function generatePractice(seed: number): MatrixItem[] {
  return generateMatrixItems(seed ^ 0x5bd1e995, PRACTICE_SPECS, OPTION_COUNT, 'mr-p')
}

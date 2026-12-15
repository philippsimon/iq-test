/**
 * Matrix reasoning for the children's battery: 26 original, procedurally
 * generated items from 2×2 analogies to 3×3 matrices with four varying
 * attributes (see ../../../_shared/matrix/generator.ts).
 */
import { generateMatrixItems, type MatrixItem, type MatrixSpec } from '../../../_shared/matrix/generator'

export const OPTION_COUNT = 5
export const DISCONTINUE_AFTER = 3

const repeat = (spec: MatrixSpec, n: number): MatrixSpec[] => Array.from({ length: n }, () => spec)

/** Difficulty schedule: grid size, number of varying attributes, Latin-square rules. */
export const ITEM_SPECS: readonly MatrixSpec[] = [
  ...repeat({ size: 2, varying: 1 }, 4),
  ...repeat({ size: 2, varying: 2 }, 4),
  ...repeat({ size: 3, varying: 1 }, 3),
  ...repeat({ size: 3, varying: 2 }, 3),
  ...repeat({ size: 3, varying: 2, minDistribution: 1 }, 3),
  ...repeat({ size: 3, varying: 3 }, 3),
  ...repeat({ size: 3, varying: 3, minDistribution: 2 }, 3),
  ...repeat({ size: 3, varying: 4, minDistribution: 2 }, 3),
]

export const PRACTICE_SPECS: readonly MatrixSpec[] = [
  { size: 2, varying: 1 },
  { size: 3, varying: 1 },
]

export function generateItems(seed: number): MatrixItem[] {
  return generateMatrixItems(seed, ITEM_SPECS, OPTION_COUNT, 'mr')
}

export function generatePractice(seed: number): MatrixItem[] {
  return generateMatrixItems(seed ^ 0x5bd1e995, PRACTICE_SPECS, OPTION_COUNT, 'mr-p')
}

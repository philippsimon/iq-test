import type { NormSet } from './types'
import wiscV from './wisc-v-provisional-v1'

export * from './types'

const sets: NormSet[] = [wiscV]

export function normsFor(batteryId: string): NormSet | undefined {
  return sets.find((s) => s.batteryId === batteryId)
}

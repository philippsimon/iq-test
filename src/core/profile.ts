/**
 * Strengths and weaknesses relative to the child's own average (ipsative).
 * Needs no norms; with an age, area z-scores are used, otherwise percent correct.
 */
import type { IndexArea } from './types'

export type ProfileLevel = 'strength' | 'typical' | 'weakness'

export interface ProfileEntry {
  indexArea: IndexArea
  value: number
  /** value − mean of all areas */
  difference: number
  level: ProfileLevel
}

/** z units ≈ 10 IQ-scale points; percent units = percentage points. */
export const THRESHOLD_Z = 0.67
export const THRESHOLD_PERCENT = 15
export const MIN_AREAS_PROFILE = 3

export function buildProfile(
  values: readonly { indexArea: IndexArea; value: number }[],
  threshold: number,
): ProfileEntry[] | null {
  if (values.length < MIN_AREAS_PROFILE) return null
  const mean = values.reduce((s, v) => s + v.value, 0) / values.length
  return values.map(({ indexArea, value }) => {
    const difference = value - mean
    const level: ProfileLevel =
      difference >= threshold ? 'strength' : difference <= -threshold ? 'weakness' : 'typical'
    return { indexArea, value, difference, level }
  })
}

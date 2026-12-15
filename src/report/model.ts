/**
 * Builds everything the report views and exports need from results, the
 * child's details and provisional norms (ADR-0012).
 */
import { classify, estimateAbility, type AbilityEstimate, type Band, type Classification } from '../core/estimate'
import { normsFor } from '../core/norms'
import { buildProfile, THRESHOLD_PERCENT, THRESHOLD_Z, type ProfileEntry } from '../core/profile'
import { percentCorrect, summarizeByIndex } from '../core/scoring'
import type { BatteryDefinition, SubtestDefinition, SubtestResult } from '../core/types'
import type { ChildInfo } from '../core/child'

export interface ChartRow {
  indexArea: string
  /** Position on the chart scale. */
  value: number
  level: ProfileEntry['level']
}

export interface ReportModel {
  batteryId: string
  child: ChildInfo
  hasAge: boolean
  /** 'age' = IQ-like scale vs. provisional age expectation; 'percent' = percent correct. */
  scale: 'age' | 'percent'
  chart: { min: number; max: number; typical: [number, number] | null; rows: ChartRow[] } | null
  estimate: AbilityEstimate | null
  full: (Band & { classification: Classification }) | null
  nonverbal: (Band & { classification: Classification }) | null
  subtests: { def: SubtestDefinition; result: SubtestResult | undefined }[]
}

export function supportsEstimate(batteryId: string): boolean {
  return normsFor(batteryId) !== undefined
}

export function buildReport(
  battery: BatteryDefinition,
  subtests: readonly SubtestDefinition[],
  results: readonly SubtestResult[],
  child: ChildInfo,
): ReportModel {
  const norms = normsFor(battery.id)
  const hasAge = child.years !== null && child.years > 0
  const mine = subtests.map((def) => ({
    def,
    result: results.find((r) => r.batteryId === battery.id && r.subtestId === def.id),
  }))

  let estimate: AbilityEstimate | null = null
  let chart: ReportModel['chart'] = null
  let scale: ReportModel['scale'] = 'percent'

  if (norms && hasAge) {
    estimate = estimateAbility(norms, subtests, results, { years: Number(child.years), months: Number(child.months) || 0 })
    scale = 'age'
    const ordered = battery.indexAreas
      .map((a) => estimate!.areas.find((x) => x.indexArea === a))
      .filter((x): x is NonNullable<typeof x> => !!x)
    const profile = buildProfile(
      ordered.map((a) => ({ indexArea: a.indexArea, value: a.z })),
      THRESHOLD_Z,
    )
    if (profile) {
      chart = {
        min: 55,
        max: 145,
        typical: [85, 115],
        rows: profile.map((p) => ({
          indexArea: p.indexArea,
          value: Math.max(55, Math.min(145, 100 + 15 * p.value)),
          level: p.level,
        })),
      }
    }
  } else {
    const summary = summarizeByIndex(subtests, results, battery.indexAreas).filter((s) => s.meanPercent !== null)
    const profile = buildProfile(
      summary.map((s) => ({ indexArea: s.indexArea, value: s.meanPercent! })),
      THRESHOLD_PERCENT,
    )
    if (profile) {
      chart = { min: 0, max: 100, typical: null, rows: profile.map((p) => ({ indexArea: p.indexArea, value: p.value, level: p.level })) }
    }
  }

  const withClass = (b: Band | null) => (b ? { ...b, classification: classify(b.center) } : null)
  return {
    batteryId: battery.id,
    child,
    hasAge,
    scale,
    chart,
    estimate,
    full: withClass(estimate?.full ?? null),
    nonverbal: withClass(estimate?.nonverbal ?? null),
    subtests: mine,
  }
}

export { percentCorrect }

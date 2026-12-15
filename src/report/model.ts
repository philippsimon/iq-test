/**
 * Builds everything the report views and exports need from results, the
 * child's details and provisional norms (ADR-0012).
 */
import { classify, estimateAbility, isAgeSupported, type AbilityEstimate, type Band, type Classification } from '../core/estimate'
import { normsFor } from '../core/norms'
import { buildProfile, THRESHOLD_PERCENT, THRESHOLD_Z, type ProfileEntry } from '../core/profile'
import { percentCorrect, summarizeByIndex } from '../core/scoring'
import type { BatteryDefinition, SubtestDefinition, SubtestResult } from '../core/types'
import { sanitizeChild, type ChildInfo } from '../core/child'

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
  /** Age entered but outside the norm set's ages: no estimate. */
  ageOutOfRange: boolean
  /** Norm ages for the out-of-range note. */
  normAges: [number, number] | null
  /** Battery for adults (16+): neutral "person" wording. */
  adult: boolean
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
  rawChild: ChildInfo,
): ReportModel {
  const norms = normsFor(battery.id)
  const child = sanitizeChild(rawChild)
  const hasAge = child.years !== null
  const age = { years: child.years ?? 0, months: child.months }
  const ageOutOfRange = !!norms && hasAge && !isAgeSupported(norms, age)
  const mine = subtests.map((def) => ({
    def,
    result: results.find((r) => r.batteryId === battery.id && r.subtestId === def.id),
  }))

  let estimate: AbilityEstimate | null = null
  let chart: ReportModel['chart'] = null
  let scale: ReportModel['scale'] = 'percent'

  if (norms && hasAge && !ageOutOfRange) {
    estimate = estimateAbility(norms, subtests, results, age)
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
    ageOutOfRange,
    normAges: norms ? norms.ageRange : null,
    adult: battery.ageRange[0] >= 16,
    scale,
    chart,
    estimate,
    full: withClass(estimate?.full ?? null),
    nonverbal: withClass(estimate?.nonverbal ?? null),
    subtests: mine,
  }
}

export { percentCorrect }

type T = (key: string, params?: Record<string, unknown>) => string

/** "about 95–120", "above 130" or "below 70". */
export function bandText(band: Band, t: T): string {
  if (band.kind === 'above') return t('report.estimate.above', { low: band.low })
  if (band.kind === 'below') return t('report.estimate.below', { high: band.high })
  return t('report.estimate.range', { low: band.low, high: band.high })
}

/** Areas with at least one completed subtest, with their mean percent correct. */
export function completedAreas(model: ReportModel): Map<string, number> {
  const byArea = new Map<string, number[]>()
  for (const { def, result } of model.subtests) {
    if (!result) continue
    const list = byArea.get(def.indexArea) ?? []
    list.push(percentCorrect(result))
    byArea.set(def.indexArea, list)
  }
  return new Map([...byArea].map(([a, ps]) => [a, Math.round(ps.reduce((x, y) => x + y, 0) / ps.length)]))
}

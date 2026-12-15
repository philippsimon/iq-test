/**
 * Rough ability estimate (ADR-0012). Framework-free and pure.
 *
 * raw score → z vs provisional age expectation → mean z per index area →
 * composite of area z's rescaled for their intercorrelation → IQ scale
 * (100 + 15 z), reported only as a band.
 */
import type { NormSet, SubtestNorm } from './norms/types'
import type { IndexArea, SubtestDefinition, SubtestResult } from './types'

export interface AgeInput {
  years: number
  months: number
}

export function ageInYears(age: AgeInput): number {
  return age.years + age.months / 12
}

export function expectedAt(norm: SubtestNorm, age: number): { mean: number; sd: number } {
  const a = norm.anchors
  if (age <= a[0]!.age) return { mean: a[0]!.mean, sd: a[0]!.sd }
  const last = a[a.length - 1]!
  if (age >= last.age) return { mean: last.mean, sd: last.sd }
  for (let i = 0; i < a.length - 1; i++) {
    const lo = a[i]!
    const hi = a[i + 1]!
    if (age >= lo.age && age <= hi.age) {
      const t = (age - lo.age) / (hi.age - lo.age)
      return { mean: lo.mean + t * (hi.mean - lo.mean), sd: lo.sd + t * (hi.sd - lo.sd) }
    }
  }
  return { mean: last.mean, sd: last.sd }
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export function subtestZ(norm: SubtestNorm, raw: number, age: number): number {
  const { mean, sd } = expectedAt(norm, age)
  return clamp((raw - mean) / sd, -3, 3)
}

export interface AreaScore {
  indexArea: IndexArea
  /** Mean z of completed subtests in the area. */
  z: number
  /** Same on the IQ-like scale (100 ± 15), rounded. For charts only. */
  scaled: number
  subtests: number
}

export function areaScores(
  norms: NormSet,
  subtests: readonly SubtestDefinition[],
  results: readonly SubtestResult[],
  age: number,
): AreaScore[] {
  const byArea = new Map<IndexArea, number[]>()
  for (const s of subtests) {
    const norm = norms.subtests.find((n) => n.subtestId === s.id)
    const r = results.find((x) => x.batteryId === s.batteryId && x.subtestId === s.id)
    if (!norm || !r) continue
    const list = byArea.get(s.indexArea) ?? []
    list.push(subtestZ(norm, r.rawScore, age))
    byArea.set(s.indexArea, list)
  }
  return [...byArea.entries()].map(([indexArea, zs]) => {
    const z = zs.reduce((a, b) => a + b, 0) / zs.length
    return { indexArea, z, scaled: Math.round(100 + 15 * z), subtests: zs.length }
  })
}

export interface Band {
  /** 'range' = low–high; 'above' = above `low`; 'below' = below `high` (open-ended at the extremes). */
  kind: 'range' | 'above' | 'below'
  low: number
  high: number
  center: number
  areasUsed: IndexArea[]
}

/** Open-ended labels start where a full-width band would lie entirely beyond these values. */
export const OPEN_ABOVE = 130
export const OPEN_BELOW = 70

export const BAND_HALF_WIDTH = 12
export const MIN_AREAS_FULL = 4
export const MIN_AREAS_NONVERBAL = 3

/** Composite band from area z's, or null when too few areas are available. */
export function compositeBand(
  areas: readonly AreaScore[],
  intercorrelation: number,
  minAreas: number,
  halfWidth = BAND_HALF_WIDTH,
): Band | null {
  const k = areas.length
  if (k < minAreas || k === 0) return null
  const meanZ = areas.reduce((s, a) => s + a.z, 0) / k
  // SD of a mean of k standard scores with mean intercorrelation r.
  const sdOfMean = Math.sqrt((1 + (k - 1) * intercorrelation) / k)
  const center = 100 + 15 * (meanZ / sdOfMean)
  const round5 = (v: number) => Math.round(v / 5) * 5
  const low = round5(center - halfWidth)
  const high = round5(center + halfWidth)
  const areasUsed = areas.map((a) => a.indexArea)
  const c = Math.round(center)
  // Keep the full width; beyond the extremes switch to open-ended labels instead of clamping.
  if (low >= OPEN_ABOVE) return { kind: 'above', low: OPEN_ABOVE, high, center: c, areasUsed }
  if (high <= OPEN_BELOW) return { kind: 'below', low, high: OPEN_BELOW, center: c, areasUsed }
  return { kind: 'range', low, high, center: c, areasUsed }
}

export type Classification =
  | 'wellBelow'
  | 'below'
  | 'lowAverage'
  | 'average'
  | 'highAverage'
  | 'above'
  | 'wellAbove'

/** Descriptive range for a band centre (conventional IQ classification bands). */
export function classify(center: number): Classification {
  if (center < 70) return 'wellBelow'
  if (center < 80) return 'below'
  if (center < 90) return 'lowAverage'
  if (center < 110) return 'average'
  if (center < 120) return 'highAverage'
  if (center < 130) return 'above'
  return 'wellAbove'
}

export function isAgeSupported(norms: NormSet, age: AgeInput): boolean {
  const years = ageInYears(age)
  return years >= norms.ageRange[0] && years < norms.ageRange[1] + 1
}

export interface AbilityEstimate {
  age: number
  areas: AreaScore[]
  full: Band | null
  nonverbal: Band | null
  normsId: string
}

/** Callers must check `isAgeSupported` first; outside the norm ages no estimate may be shown. */
export function estimateAbility(
  norms: NormSet,
  subtests: readonly SubtestDefinition[],
  results: readonly SubtestResult[],
  age: AgeInput,
): AbilityEstimate {
  const years = ageInYears(age)
  const areas = areaScores(norms, subtests, results, years)
  const nonverbalAreas = areas.filter((a) => norms.nonverbalAreas.includes(a.indexArea))
  return {
    age: years,
    areas,
    full: norms.requiredAreasFull.every((r) => areas.some((a) => a.indexArea === r))
      ? compositeBand(areas, norms.areaIntercorrelation, MIN_AREAS_FULL)
      : null,
    nonverbal: compositeBand(nonverbalAreas, norms.areaIntercorrelation, MIN_AREAS_NONVERBAL),
    normsId: norms.id,
  }
}

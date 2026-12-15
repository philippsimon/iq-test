/** Expected raw score at an anchor age (years). */
export interface NormAnchor {
  age: number
  mean: number
  sd: number
}

export interface SubtestNorm {
  subtestId: string
  /** Where the numbers come from, shown in the PDF method section. */
  source: 'literature' | 'model'
  note: string
  /** Sorted by age; values between anchors are interpolated linearly. */
  anchors: NormAnchor[]
}

export interface NormSet {
  id: string
  batteryId: string
  /** Areas that need no language skills, for the nonverbal composite. */
  nonverbalAreas: readonly string[]
  /** Areas that must be present for the overall (full) band. */
  requiredAreasFull: readonly string[]
  /** Assumed mean correlation between area scores (for composite scaling). */
  areaIntercorrelation: number
  /** Ages the norms cover; outside, the nearest age is used. */
  ageRange: [number, number]
  subtests: SubtestNorm[]
}

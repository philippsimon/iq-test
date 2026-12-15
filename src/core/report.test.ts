import { describe, expect, it } from 'vitest'
import { areaScores, classify, compositeBand, estimateAbility, expectedAt, isAgeSupported, subtestZ } from './estimate'
import { sanitizeChild } from './child'
import { normsFor } from './norms'
import { buildProfile, THRESHOLD_PERCENT } from './profile'
import type { SubtestDefinition, SubtestResult } from './types'

const norms = normsFor('wisc-v')!
const def = (id: string, indexArea: string): SubtestDefinition => ({
  id,
  batteryId: 'wisc-v',
  indexArea,
  order: 0,
  estimatedMinutes: 1,
  component: async () => null,
})
const subs = [
  def('similarities', 'VCI'),
  def('visual-puzzles', 'VSI'),
  def('matrix-reasoning', 'FRI'),
  def('digit-span', 'WMI'),
  def('coding', 'PSI'),
  def('symbol-search', 'PSI'),
]
const res = (subtestId: string, rawScore: number): SubtestResult => ({
  batteryId: 'wisc-v',
  subtestId,
  rawScore,
  maxScore: 100,
  durationMs: 1,
  completedAt: '2026-01-01T00:00:00.000Z',
})
/** Results exactly at the age-10 expectation. */
const average10 = norms.subtests.map((n) => res(n.subtestId, expectedAt(n, 10).mean))

describe('provisional norms', () => {
  it('cover every wisc-v subtest with increasing means', () => {
    expect(norms.subtests.map((s) => s.subtestId).sort()).toEqual(subs.map((s) => s.id).sort())
    for (const n of norms.subtests) {
      for (let i = 1; i < n.anchors.length; i++) expect(n.anchors[i]!.mean).toBeGreaterThan(n.anchors[i - 1]!.mean)
    }
  })
  it('interpolates and clamps by age', () => {
    const n = norms.subtests.find((s) => s.subtestId === 'matrix-reasoning')!
    expect(expectedAt(n, 8).mean).toBe(11)
    expect(expectedAt(n, 3).mean).toBe(8)
    expect(subtestZ(n, 1000, 10)).toBe(3)
  })
})

describe('estimate', () => {
  it('gives an average band for expected scores', () => {
    const e = estimateAbility(norms, subs, average10, { years: 10, months: 0 })
    expect(e.full).toMatchObject({ low: 90, high: 110, center: 100 })
    expect(e.nonverbal).toMatchObject({ center: 100 })
    expect(classify(e.full!.center)).toBe('average')
  })
  it('the same raw scores look stronger for a younger child', () => {
    const young = estimateAbility(norms, subs, average10, { years: 8, months: 0 })
    expect(young.full!.center).toBeGreaterThan(110)
  })
  it('supports only ages inside the norm range', () => {
    expect(isAgeSupported(norms, { years: 6, months: 0 })).toBe(true)
    expect(isAgeSupported(norms, { years: 16, months: 11 })).toBe(true)
    expect(isAgeSupported(norms, { years: 5, months: 11 })).toBe(false)
    expect(isAgeSupported(norms, { years: 17, months: 0 })).toBe(false)
    expect(isAgeSupported(norms, { years: 40, months: 0 })).toBe(false)
  })
  it('keeps the band width and uses open-ended labels at the extremes', () => {
    const at = (z: number) => ['A', 'B', 'C', 'D', 'E'].map((indexArea) => ({ indexArea, z, scaled: 0, subtests: 1 }))
    const high = compositeBand(at(3), 0.45, 4)!
    expect(high.kind).toBe('above')
    expect(high.low).toBe(130)
    const low = compositeBand(at(-3), 0.45, 4)!
    expect(low.kind).toBe('below')
    expect(low.high).toBe(70)
    const mid = compositeBand(at(1.5), 0.45, 4)!
    expect(mid.kind).toBe('range')
    expect(mid.high - mid.low).toBeGreaterThanOrEqual(20)
  })
  it('the full band needs the verbal area', () => {
    const nv = average10.filter((r) => r.subtestId !== 'similarities')
    const e = estimateAbility(norms, subs, nv, { years: 10, months: 0 })
    expect(e.full).toBeNull()
    expect(e.nonverbal).not.toBeNull()
  })
  it('needs four areas for the full band and three for nonverbal', () => {
    const three = average10.filter((r) => ['similarities', 'matrix-reasoning', 'digit-span'].includes(r.subtestId))
    const e = estimateAbility(norms, subs, three, { years: 10, months: 0 })
    expect(e.full).toBeNull()
    expect(e.nonverbal).toBeNull()
    const nv = average10.filter((r) => r.subtestId !== 'similarities')
    const e2 = estimateAbility(norms, subs, nv, { years: 10, months: 0 })
    expect(e2.nonverbal).not.toBeNull()
    expect(e2.nonverbal!.areasUsed).not.toContain('VCI')
  })
  it('rescales the mean of correlated z-scores', () => {
    const areas = ['A', 'B', 'C', 'D', 'E'].map((indexArea) => ({ indexArea, z: 1, scaled: 115, subtests: 1 }))
    // mean z 1 with r=.45, k=5 → composite z ≈ 1.34 → ≈ 120
    expect(compositeBand(areas, 0.45, 4)!.center).toBe(120)
  })
  it('averages subtests inside an area', () => {
    const a = areaScores(norms, subs, [res('coding', 55), res('symbol-search', 21)], 10)
    expect(a).toHaveLength(1)
    expect(a[0]!.z).toBeCloseTo(0, 5)
  })
})

describe('profile', () => {
  it('labels relative strengths and weaknesses', () => {
    const p = buildProfile(
      [
        { indexArea: 'VCI', value: 60 },
        { indexArea: 'WMI', value: 85 },
        { indexArea: 'PSI', value: 40 },
      ],
      THRESHOLD_PERCENT,
    )!
    expect(p.map((e) => e.level)).toEqual(['typical', 'strength', 'weakness'])
  })
  it('needs three areas', () => {
    expect(buildProfile([{ indexArea: 'VCI', value: 1 }], 1)).toBeNull()
  })
})

describe('child input', () => {
  it('clamps months and turns empty input into defaults', () => {
    expect(sanitizeChild({ nickname: 'x', years: 10, months: 15 })).toEqual({ nickname: 'x', years: 10, months: 11 })
    expect(sanitizeChild({ nickname: '', years: 10, months: '' as never })).toMatchObject({ months: 0 })
    expect(sanitizeChild({ nickname: '', years: '' as never, months: 0 })).toMatchObject({ years: null })
    expect(sanitizeChild({ nickname: '', years: -3, months: -2 })).toMatchObject({ years: null, months: 0 })
  })
})

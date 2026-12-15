import { describe, expect, it } from 'vitest'
import { clearResults, loadResults, saveResult, type KeyValueStore } from './results'
import { createRng } from './rng'
import { percentCorrect, summarizeByIndex } from './scoring'
import type { SubtestDefinition, SubtestResult } from './types'

function memoryStore(): KeyValueStore {
  const m = new Map<string, string>()
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v) }
}

const result = (subtestId: string, rawScore: number, maxScore = 10, batteryId = 'b'): SubtestResult => ({
  batteryId,
  subtestId,
  rawScore,
  maxScore,
  durationMs: 1000,
  completedAt: '2026-01-01T00:00:00.000Z',
})

describe('rng', () => {
  it('is deterministic for a seed', () => {
    const a = createRng(42)
    const b = createRng(42)
    expect(Array.from({ length: 5 }, () => a.next())).toEqual(Array.from({ length: 5 }, () => b.next()))
  })
  it('int stays in range and shuffle keeps elements', () => {
    const r = createRng(1)
    for (let i = 0; i < 1000; i++) {
      const n = r.int(3, 7)
      expect(n).toBeGreaterThanOrEqual(3)
      expect(n).toBeLessThanOrEqual(7)
    }
    expect(r.shuffle([1, 2, 3, 4]).sort()).toEqual([1, 2, 3, 4])
    expect(new Set(r.sample([1, 2, 3, 4, 5], 3)).size).toBe(3)
  })
})

describe('scoring', () => {
  const sub = (id: string, indexArea: SubtestDefinition['indexArea']): SubtestDefinition => ({
    id,
    batteryId: 'b',
    indexArea,
    order: 0,
    estimatedMinutes: 1,
    component: async () => ({}) as never,
  })
  it('percentCorrect handles zero max', () => {
    expect(percentCorrect({ rawScore: 0, maxScore: 0 })).toBe(0)
    expect(percentCorrect({ rawScore: 7, maxScore: 10 })).toBe(70)
  })
  it('averages percent per index area', () => {
    const subs = [sub('a', 'PSI'), sub('c', 'PSI'), sub('d', 'VCI')]
    const summary = summarizeByIndex(subs, [result('a', 5), result('c', 7)], ['PSI', 'VCI'])
    expect(summary).toEqual([
      { indexArea: 'PSI', completed: 2, total: 2, meanPercent: 60 },
      { indexArea: 'VCI', completed: 0, total: 1, meanPercent: null },
    ])
  })
})

describe('results storage', () => {
  it('keeps only the latest result per subtest and clears per battery', () => {
    const store = memoryStore()
    saveResult(result('a', 1), store)
    saveResult(result('a', 2), store)
    saveResult(result('x', 3, 10, 'other'), store)
    expect(loadResults(store).filter((r) => r.batteryId === 'b')).toHaveLength(1)
    expect(loadResults(store).find((r) => r.subtestId === 'a')!.rawScore).toBe(2)
    clearResults('b', store)
    expect(loadResults(store)).toHaveLength(1)
  })
  it('survives corrupt storage', () => {
    const store = memoryStore()
    store.setItem('iq-test:results:v1', '{oops')
    expect(loadResults(store)).toEqual([])
  })
})

import { shouldDiscontinue } from './scoring'
describe('discontinue rule', () => {
  it('stops after N consecutive errors only', () => {
    expect(shouldDiscontinue([true, false, false], 3)).toBe(false)
    expect(shouldDiscontinue([true, false, false, false], 3)).toBe(true)
    expect(shouldDiscontinue([false, false, false], undefined)).toBe(false)
  })
})

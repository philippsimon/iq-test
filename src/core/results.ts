import type { SubtestResult } from './types'

/** Results stay on the device (spec: test-engine / Local-only results). */
export const RESULTS_KEY = 'iq-test:results:v1'

export interface KeyValueStore {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export function loadResults(store: KeyValueStore = localStorage): SubtestResult[] {
  try {
    const raw = store.getItem(RESULTS_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as SubtestResult[]) : []
  } catch {
    return []
  }
}

/** Saves a result, replacing any earlier result of the same subtest. */
export function saveResult(result: SubtestResult, store: KeyValueStore = localStorage): SubtestResult[] {
  const others = loadResults(store).filter(
    (r) => !(r.batteryId === result.batteryId && r.subtestId === result.subtestId),
  )
  const next = [...others, result]
  store.setItem(RESULTS_KEY, JSON.stringify(next))
  return next
}

export function clearResults(batteryId: string, store: KeyValueStore = localStorage): SubtestResult[] {
  const next = loadResults(store).filter((r) => r.batteryId !== batteryId)
  store.setItem(RESULTS_KEY, JSON.stringify(next))
  return next
}

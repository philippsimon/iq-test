import type { KeyValueStore } from './results'

/** Child details for the report; stored only on this device (ADR-0012). */
export interface ChildInfo {
  nickname: string
  years: number | null
  months: number
}

export const CHILD_KEY = 'iq-test:child:v1'

type ChildMap = Record<string, ChildInfo>

function readAll(store: KeyValueStore): ChildMap {
  try {
    const parsed: unknown = JSON.parse(store.getItem(CHILD_KEY) ?? '{}')
    return parsed && typeof parsed === 'object' ? (parsed as ChildMap) : {}
  } catch {
    return {}
  }
}

export function loadChild(batteryId: string, store: KeyValueStore = localStorage): ChildInfo {
  return readAll(store)[batteryId] ?? { nickname: '', years: null, months: 0 }
}

export function saveChild(batteryId: string, info: ChildInfo, store: KeyValueStore = localStorage): void {
  const all = readAll(store)
  all[batteryId] = info
  store.setItem(CHILD_KEY, JSON.stringify(all))
}

export function clearChild(batteryId: string, store: KeyValueStore = localStorage): void {
  const all = readAll(store)
  delete all[batteryId]
  store.setItem(CHILD_KEY, JSON.stringify(all))
}

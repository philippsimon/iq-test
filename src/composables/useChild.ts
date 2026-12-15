import { reactive } from 'vue'
import { clearChild, loadChild, saveChild, type ChildInfo } from '../core/child'

const cache = reactive<Record<string, ChildInfo>>({})

/** Reactive, locally persisted child details per battery. */
export function useChild(batteryId: string) {
  if (!cache[batteryId]) cache[batteryId] = loadChild(batteryId)
  return {
    child: cache[batteryId]!,
    save() {
      saveChild(batteryId, { ...cache[batteryId]! })
    },
    clear() {
      clearChild(batteryId)
      Object.assign(cache[batteryId]!, { nickname: '', years: null, months: 0 })
    },
  }
}

import { ref } from 'vue'
import { clearChild } from '../core/child'
import { clearResults, loadResults, saveResult } from '../core/results'
import type { SubtestResult } from '../core/types'

const results = ref<SubtestResult[]>(loadResults())

/** Reactive wrapper around the local results store. */
export function useResults() {
  return {
    results,
    save(result: SubtestResult) {
      results.value = saveResult(result)
    },
    /** Deletes results and the locally stored child details of a battery. */
    clear(batteryId: string) {
      results.value = clearResults(batteryId)
      clearChild(batteryId)
    },
    resultOf(batteryId: string, subtestId: string) {
      return results.value.find((r) => r.batteryId === batteryId && r.subtestId === subtestId)
    },
  }
}

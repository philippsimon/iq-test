import { ref } from 'vue'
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
    clear(batteryId: string) {
      results.value = clearResults(batteryId)
    },
    resultOf(batteryId: string, subtestId: string) {
      return results.value.find((r) => r.batteryId === batteryId && r.subtestId === subtestId)
    },
  }
}

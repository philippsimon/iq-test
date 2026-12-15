/**
 * Time limits for timed subtests. `?time=<seconds>` in the hash query
 * (e.g. `#/battery/wisc-v/coding?seed=1&time=5`) overrides the default limit
 * of the scored phase; it exists so UI tests and demos run quickly.
 */
import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

export const MIN_TIME_SEC = 1
export const MAX_TIME_SEC = 600

/** Parses a `time` override from a query string; returns `fallback` when missing or invalid. */
export function parseTimeLimit(query: string, fallback: number): number {
  const raw = new URLSearchParams(query).get('time')
  if (raw === null || raw.trim() === '') return fallback
  const n = Math.round(Number(raw))
  if (!Number.isFinite(n)) return fallback
  return Math.min(MAX_TIME_SEC, Math.max(MIN_TIME_SEC, n))
}

/** Time limit for the current page (reads the query part of `location.hash`). */
export function timeLimitFromUrl(fallback: number): number {
  return parseTimeLimit(location.hash.split('?')[1] ?? '', fallback)
}

/**
 * Countdown that starts when the calling component mounts and stops when it
 * unmounts (e.g. the participant leaves the page). Uses a deadline so a
 * throttled interval cannot extend the limit. Calls `onExpire` once.
 */
export function useCountdown(seconds: number, onExpire: () => void): { secondsLeft: Ref<number>; stop: () => void } {
  const secondsLeft = ref(seconds)
  let timer: ReturnType<typeof setInterval> | undefined
  let deadline = 0
  const stop = () => {
    if (timer) clearInterval(timer)
    timer = undefined
  }
  const tick = () => {
    const left = Math.max(0, Math.ceil((deadline - performance.now()) / 1000))
    secondsLeft.value = left
    if (left <= 0) {
      stop()
      onExpire()
    }
  }
  onMounted(() => {
    deadline = performance.now() + seconds * 1000
    timer = setInterval(tick, 250)
  })
  onBeforeUnmount(stop)
  return { secondsLeft, stop }
}

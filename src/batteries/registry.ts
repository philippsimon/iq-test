import type { BatteryDefinition, SubtestDefinition } from '../core/types'

/**
 * Batteries and subtests are discovered from the file system (ADR-0008), so a
 * new subtest is just a new folder: src/batteries/<battery>/subtests/<id>/index.ts
 */
const batteryModules = import.meta.glob<{ default: BatteryDefinition }>('./*/battery.ts', { eager: true })
const subtestModules = import.meta.glob<{ default: SubtestDefinition }>('./*/subtests/*/index.ts', { eager: true })
const localeModules = import.meta.glob<{ default: Record<string, unknown> }>('./*/subtests/*/locales/*.json', {
  eager: true,
})

export const batteries: BatteryDefinition[] = Object.values(batteryModules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order)

export const subtests: SubtestDefinition[] = Object.values(subtestModules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order)

export function getBattery(id: string): BatteryDefinition | undefined {
  return batteries.find((b) => b.id === id)
}

export function subtestsOf(batteryId: string): SubtestDefinition[] {
  return subtests.filter((s) => s.batteryId === batteryId)
}

export function getSubtest(batteryId: string, subtestId: string): SubtestDefinition | undefined {
  return subtests.find((s) => s.batteryId === batteryId && s.id === subtestId)
}

/** Messages of all subtests for a locale, nested as { [battery]: { [subtest]: {...} } }. */
export function subtestMessages(locale: string): Record<string, Record<string, unknown>> {
  const out: Record<string, Record<string, unknown>> = {}
  for (const [path, mod] of Object.entries(localeModules)) {
    const m = path.match(/^\.\/([^/]+)\/subtests\/([^/]+)\/locales\/([^/]+)\.json$/)
    if (!m || m[3] !== locale) continue
    const [, battery, subtest] = m as unknown as [string, string, string]
    ;(out[battery] ??= {})[subtest] = mod.default
  }
  return out
}

/** All subtest locale files, for the key parity test. */
export function allSubtestLocaleFiles(): Record<string, Record<string, unknown>> {
  return Object.fromEntries(Object.entries(localeModules).map(([p, m]) => [p, m.default]))
}

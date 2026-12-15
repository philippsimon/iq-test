/**
 * Index area / domain code, defined per battery (e.g. 'FRI' for the WISC-V-style
 * battery, 'MR' for the ICAR-style battery). Label: i18n key indexAreas.<code>.
 */
export type IndexArea = string

export interface BatteryDefinition {
  id: string
  /** Texts: i18n keys batteries.<id>.{name,subtitle,description,audience} */
  ageRange: [number, number]
  indexAreas: readonly IndexArea[]
  order: number
}

export interface SubtestDefinition {
  id: string
  batteryId: string
  indexArea: IndexArea
  /** Sort order within the battery. */
  order: number
  estimatedMinutes: number
  /** Lazily loaded UI component. Props: { seed: number }. Emits: complete(SubtestResult). */
  component: () => Promise<unknown>
}

export interface SubtestResult {
  batteryId: string
  subtestId: string
  rawScore: number
  maxScore: number
  durationMs: number
  /** ISO timestamp */
  completedAt: string
}

/** A multiple-choice item. `stem` and `options` are rendered by the subtest. */
export interface ChoiceItem<Stem = unknown, Option = unknown> {
  id: string
  stem: Stem
  options: Option[]
  correctIndex: number
}

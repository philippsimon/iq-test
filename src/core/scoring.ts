import type { IndexArea, SubtestDefinition, SubtestResult } from './types'

export function percentCorrect(r: Pick<SubtestResult, 'rawScore' | 'maxScore'>): number {
  if (r.maxScore <= 0) return 0
  return Math.round((r.rawScore / r.maxScore) * 100)
}

export interface IndexSummary {
  indexArea: IndexArea
  completed: number
  total: number
  /** Mean percent correct of completed subtests, or null if none completed. */
  meanPercent: number | null
}

/** Mean percent correct per index area. Never an IQ or standard score (ADR-0004). */
export function summarizeByIndex(
  subtests: readonly SubtestDefinition[],
  results: readonly SubtestResult[],
  areas: readonly IndexArea[],
): IndexSummary[] {
  return areas.map((indexArea) => {
    const inArea = subtests.filter((s) => s.indexArea === indexArea)
    const done = inArea
      .map((s) => results.find((r) => r.subtestId === s.id && r.batteryId === s.batteryId))
      .filter((r): r is SubtestResult => r !== undefined)
    const meanPercent =
      done.length === 0
        ? null
        : Math.round(done.reduce((sum, r) => sum + percentCorrect(r), 0) / done.length)
    return { indexArea, completed: done.length, total: inArea.length, meanPercent }
  })
}

/**
 * Index after which a subtest stops: after `limit` consecutive wrong answers
 * (a discontinue rule, as used by individually administered tests). Returns
 * true when testing should stop.
 */
export function shouldDiscontinue(answers: readonly boolean[], limit: number | undefined): boolean {
  if (!limit || answers.length < limit) return false
  return answers.slice(-limit).every((correct) => !correct)
}

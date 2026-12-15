/**
 * Procedural matrix-reasoning items, shared by the `wisc-v` and `icar`
 * batteries (ADR-0009). Everything here is original and generated from a seed:
 * no item, picture or layout is taken from a published test (ADR-0004).
 *
 * A matrix is a 2×2 or 3×3 grid of cells. Every cell shows one or more copies
 * of a simple figure described by five attributes (shape, fill, count, size,
 * rotation). Each attribute follows one rule over the grid:
 *
 * - constant:      the same value in every cell,
 * - progression:   the value steps along an ordered scale from cell to cell,
 *                  across each row ('row') or down each column ('column'),
 * - distribution:  (3×3 only) three values appear once in every row and every
 *                  column, as in a Latin square.
 *
 * The bottom-right cell is missing. The rules determine it uniquely, so every
 * other option (distractor) breaks at least one rule. Distractors differ from
 * the answer in exactly one or two visible attributes.
 *
 * Framework-free and pure: all randomness comes from the passed `Rng`.
 */
import { createRng, type Rng } from '../../../core/rng'
import type { ChoiceItem } from '../../../core/types'

export const SHAPES = ['triangle', 'square', 'pentagon', 'circle', 'cross'] as const
export const FILLS = ['empty', 'striped', 'solid'] as const
export const COUNTS = [1, 2, 3, 4] as const
export const SIZES = ['small', 'medium', 'large'] as const
export const ROTATIONS = [0, 90, 180, 270] as const

export type Shape = (typeof SHAPES)[number]
export type Fill = (typeof FILLS)[number]
export type FigureSize = (typeof SIZES)[number]

/** One cell: `count` copies of the same shape. Colour is never used as a cue. */
export interface MatrixFigure {
  shape: Shape
  fill: Fill
  count: number
  size: FigureSize
  /** Degrees clockwise; one of ROTATIONS. */
  rotation: number
}

export type Attribute = keyof MatrixFigure
export const ATTRIBUTES: readonly Attribute[] = ['shape', 'fill', 'count', 'size', 'rotation']

/** Values of every attribute; rules work on indices into these lists. */
const LEVELS: Record<Attribute, readonly (string | number)[]> = {
  shape: SHAPES,
  fill: FILLS,
  count: COUNTS,
  size: SIZES,
  rotation: ROTATIONS,
}

/**
 * Length of the ordered scale a progression may use (a prefix of LEVELS):
 * shape by number of corners (triangle → square → pentagon), fill by density
 * (empty → striped → solid), count, size, and rotation in quarter turns.
 */
const PROGRESSION_LEVELS: Record<Attribute, number> = { shape: 3, fill: 3, count: 4, size: 3, rotation: 4 }
/** Rotation is cyclic: 270° + 90° = 0°. */
const CYCLIC: Record<Attribute, boolean> = { shape: false, fill: false, count: false, size: false, rotation: true }

export type Rule =
  | { kind: 'constant'; value: number }
  | { kind: 'progression'; direction: 'row' | 'column'; start: number; step: number }
  | { kind: 'distribution'; values: [number, number, number]; shift: 1 | 2 }

export type Rules = Record<Attribute, Rule>

export interface MatrixStem {
  size: 2 | 3
  /** Row-major cells; the last one (bottom-right) is `null` = missing. */
  cells: (MatrixFigure | null)[]
  /** The rules the item was built from (for tests; never rendered). */
  rules: Rules
}

export type MatrixItem = ChoiceItem<MatrixStem, MatrixFigure>

/** Difficulty of one item. */
export interface MatrixSpec {
  size: 2 | 3
  /** Number of attributes that are not constant (1–4). */
  varying: number
  /** Minimum number of varying attributes that use distribution (3×3 only). */
  minDistribution?: number
}

function levelIndex(rule: Rule, attr: Attribute, r: number, c: number): number {
  switch (rule.kind) {
    case 'constant':
      return rule.value
    case 'progression': {
      const t = rule.direction === 'row' ? c : r
      const v = rule.start + rule.step * t
      const n = LEVELS[attr].length
      return CYCLIC[attr] ? ((v % n) + n) % n : v
    }
    case 'distribution':
      return rule.values[(c + rule.shift * r) % 3]!
  }
}

/** The figure the rules prescribe for row `r`, column `c`. */
export function cellFigure(rules: Rules, r: number, c: number): MatrixFigure {
  const at = (attr: Attribute) => LEVELS[attr][levelIndex(rules[attr], attr, r, c)]!
  return {
    shape: at('shape') as Shape,
    fill: at('fill') as Fill,
    count: at('count') as number,
    size: at('size') as FigureSize,
    rotation: at('rotation') as number,
  }
}

/** Rotational symmetry of each shape in degrees (0 = every rotation looks the same). */
const SYMMETRY: Record<Shape, number> = { triangle: 120, square: 90, pentagon: 72, circle: 0, cross: 90 }

/** The figure as it looks: rotations that cannot be seen are folded to 0. */
export function normalize(f: MatrixFigure): MatrixFigure {
  const sym = SYMMETRY[f.shape]
  return { ...f, rotation: sym === 0 ? 0 : f.rotation % sym }
}

/** Equal for two figures exactly when they look the same. */
export function visualKey(f: MatrixFigure): string {
  const n = normalize(f)
  return `${n.shape}|${n.fill}|${n.count}|${n.size}|${n.rotation}`
}

/** Number of attributes in which two figures visibly differ. */
export function attributeDistance(a: MatrixFigure, b: MatrixFigure): number {
  const na = normalize(a)
  const nb = normalize(b)
  return ATTRIBUTES.filter((k) => na[k] !== nb[k]).length
}

/** True when `figure` is what the rules require in the missing cell. */
export function satisfiesRules(stem: MatrixStem, figure: MatrixFigure): boolean {
  return visualKey(figure) === visualKey(cellFigure(stem.rules, stem.size - 1, stem.size - 1))
}

function makeRule(rng: Rng, attr: Attribute, kind: Rule['kind'], size: 2 | 3): Rule {
  const n = LEVELS[attr].length
  if (kind === 'constant') return { kind, value: rng.int(0, n - 1) }
  if (kind === 'distribution') {
    const values = rng.sample(
      Array.from({ length: n }, (_, i) => i),
      3,
    ) as [number, number, number]
    return { kind, values, shift: rng.pick([1, 2] as const) }
  }
  const direction = rng.pick(['row', 'column'] as const)
  const step = rng.pick([1, -1])
  const span = size - 1
  if (CYCLIC[attr]) return { kind, direction, step, start: rng.int(0, n - 1) }
  const m = PROGRESSION_LEVELS[attr]
  // Keep start + step * t inside [0, m - 1] for t = 0..span.
  const start = step > 0 ? rng.int(0, m - 1 - span) : rng.int(span, m - 1)
  return { kind, direction, step, start }
}

/** Chooses the attributes and rules of one item. */
export function makeRules(rng: Rng, spec: MatrixSpec): Rules {
  const varying = Math.max(1, Math.min(4, spec.varying))
  // Shape and rotation never vary together: rotation is shown on one
  // rotation-sensitive shape (the triangle) so every turn is visible.
  let chosen: Attribute[]
  do {
    chosen = rng.sample(ATTRIBUTES, varying)
  } while (chosen.includes('shape') && chosen.includes('rotation'))

  const kinds = new Map<Attribute, Rule['kind']>()
  const minDist = spec.size === 3 ? Math.min(spec.minDistribution ?? 0, varying) : 0
  rng.shuffle(chosen).forEach((attr, i) => {
    const dist = spec.size === 3 && (i < minDist || rng.next() < 0.35)
    kinds.set(attr, dist ? 'distribution' : 'progression')
  })

  const rules = {} as Rules
  for (const attr of ATTRIBUTES) rules[attr] = makeRule(rng, attr, kinds.get(attr) ?? 'constant', spec.size)
  if (kinds.has('rotation')) rules.shape = { kind: 'constant', value: SHAPES.indexOf('triangle') }
  else rules.rotation = { kind: 'constant', value: 0 }
  return rules
}

/** Each figure's attribute values that occur in the visible cells. */
function valuesInMatrix(cells: readonly (MatrixFigure | null)[]): Record<Attribute, Set<string | number>> {
  const out = {} as Record<Attribute, Set<string | number>>
  for (const attr of ATTRIBUTES) out[attr] = new Set(cells.flatMap((c) => (c ? [c[attr]] : [])))
  return out
}

/**
 * How well "pick the option most similar to all others" finds the answer
 * without looking at the matrix: 1 when the answer alone is the most central
 * option, 1/k when it ties with k-1 others, 0 otherwise.
 */
export function centralityGuessRate(options: readonly MatrixFigure[], correctIndex: number): number {
  const sums = options.map((o) => options.reduce((sum, p) => sum + attributeDistance(o, p), 0))
  const min = Math.min(...sums)
  const best = sums.filter((v) => v === min).length
  return sums[correctIndex] === min ? 1 / best : 0
}

/**
 * Distractors: figures that differ from the answer in exactly one or two
 * visible attributes, all looking different from each other and from the
 * answer. Values that appear elsewhere in the matrix are preferred, so a
 * distractor cannot be ruled out just because its value is new. Among
 * several random sets one is kept that mixes one- and two-attribute changes
 * and in which the answer is the "average" option only as often as chance,
 * so neither picking nor avoiding the most typical option helps.
 */
export function makeDistractors(rng: Rng, stem: MatrixStem, answer: MatrixFigure, count: number): MatrixFigure[] {
  const seen = valuesInMatrix(stem.cells)
  type Candidate = { figure: MatrixFigure; changes: number; score: number }
  const alternatives = (attr: Attribute) => LEVELS[attr].filter((v) => v !== answer[attr])
  const plausibility = (attr: Attribute, v: string | number) =>
    (seen[attr].has(v) ? 2 : 0) + (stem.rules[attr].kind === 'constant' ? 0 : 1)

  const raw: Candidate[] = []
  ATTRIBUTES.forEach((a, i) => {
    for (const va of alternatives(a)) {
      raw.push({ figure: { ...answer, [a]: va }, changes: 1, score: plausibility(a, va) })
      for (const b of ATTRIBUTES.slice(i + 1)) {
        for (const vb of alternatives(b)) {
          raw.push({
            figure: { ...answer, [a]: va, [b]: vb },
            changes: 2,
            score: (plausibility(a, va) + plausibility(b, vb)) / 2,
          })
        }
      }
    }
  })
  // Keep visibly distinct candidates at visible distance 1–2, most plausible first.
  const keys = new Set([visualKey(answer)])
  const pool: Candidate[] = []
  for (const c of rng.shuffle(raw).sort((x, y) => y.score - x.score)) {
    const key = visualKey(c.figure)
    const d = attributeDistance(c.figure, answer)
    if (d < 1 || d > 2 || keys.has(key)) continue
    keys.add(key)
    pool.push({ ...c, changes: d })
  }
  if (pool.length < count) throw new Error('not enough distractors')
  const top = pool.slice(0, Math.max(count + 4, count * 3))

  // Over many items the answer should be the most central option about as
  // often as chance (1 in optionCount), neither more nor less.
  const wantCentral = rng.next() < 1.6 / (count + 1) // ties share the hit
  let best: { set: Candidate[]; cost: number } | undefined
  for (let trial = 0; trial < 60; trial++) {
    const set = rng.sample(top, count)
    const kinds = new Set(set.map((c) => c.changes))
    const guess = centralityGuessRate([answer, ...set.map((c) => c.figure)], 0)
    const plaus = set.reduce((sum, c) => sum + c.score, 0) / count
    const miss = wantCentral ? (guess > 0 ? 0 : 1) : guess
    const cost = miss * 10 + (kinds.size < 2 ? 5 : 0) - plaus
    if (!best || cost < best.cost) best = { set, cost }
  }
  return best!.set.map((c) => c.figure)
}

/** One matrix item: grid with the bottom-right cell missing, answer and distractors shuffled. */
export function generateMatrixItem(rng: Rng, spec: MatrixSpec, optionCount: number, id: string): MatrixItem {
  const rules = makeRules(rng, spec)
  const n = spec.size
  const cells: (MatrixFigure | null)[] = []
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) cells.push(cellFigure(rules, r, c))
  const answer = cells[cells.length - 1]!
  cells[cells.length - 1] = null
  const stem: MatrixStem = { size: n, cells, rules }
  const distractors = makeDistractors(rng, stem, answer, optionCount - 1)
  const correctIndex = rng.int(0, optionCount - 1)
  const options = [...rng.shuffle(distractors)]
  options.splice(correctIndex, 0, answer)
  return { id, stem, options, correctIndex }
}

/** Items for a list of specs from one seed (pure and reproducible). */
export function generateMatrixItems(
  seed: number,
  specs: readonly MatrixSpec[],
  optionCount: number,
  idPrefix: string,
): MatrixItem[] {
  const rng = createRng(seed)
  return specs.map((spec, i) => generateMatrixItem(rng, spec, optionCount, `${idPrefix}-${i + 1}`))
}

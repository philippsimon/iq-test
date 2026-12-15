import { createRng, type Rng } from '../../../../core/rng'
import type { ChoiceItem } from '../../../../core/types'
import {
  AXES,
  GLYPHS,
  ROTATIONS,
  isConsistent,
  mirrorCube,
  perpendicular,
  rotateCube,
  sameView,
  sharedGlyphs,
  viewOf,
  VISIBLE_NORMALS,
  type Cube,
  type CubeView,
} from './cube'

/**
 * Three-dimensional rotation items (original, procedurally generated).
 *
 * A cube gets six different glyphs in random orientations. The stem shows it
 * in isometric view. Exactly one of six options is a view of the same cube
 * after a rotation; the five distractors are views that no rotation of that
 * cube can produce (glyph turned on its face, glyphs swapped, a wrong
 * neighbouring face, or the mirror image of the cube). Correctness is checked
 * with `isConsistent`, not assumed.
 */
export type RotationItem = ChoiceItem<CubeView, CubeView>

export const ITEM_COUNT = 12
export const OPTION_COUNT = 6

type Level = 0 | 1 | 2
type Distractor = 'twist' | 'swap' | 'neighbour' | 'mirror' | 'otherTwist'

const DISTRACTORS: Record<Level, Distractor[]> = {
  0: ['twist', 'swap', 'twist', 'neighbour'],
  1: ['twist', 'neighbour', 'swap', 'mirror', 'otherTwist'],
  2: ['mirror', 'twist', 'mirror', 'otherTwist'],
}

function randomCube(rng: Rng): Cube {
  const glyphs = rng.sample(
    GLYPHS.map((_, i) => i),
    6,
  )
  return AXES.map((normal, i) => ({ glyph: glyphs[i]!, normal, up: rng.pick(perpendicular(normal)) }))
}

/** A random rotated view of `cube` showing `shared` (or at least 2) target glyphs. */
function rotatedView(rng: Rng, cube: Cube, target: CubeView, shared: number | 'any'): CubeView {
  const views = ROTATIONS.slice(1)
    .map((m) => viewOf(rotateCube(cube, m)))
    .filter((v) => (shared === 'any' ? sharedGlyphs(target, v) >= 2 : sharedGlyphs(target, v) === shared))
  return rng.pick(views)
}

function twist(rng: Rng, view: CubeView, target: CubeView): CubeView {
  const known = view.map((f, i) => (target.some((t) => t.glyph === f.glyph) ? i : -1)).filter((i) => i >= 0)
  const i = rng.pick(known.length ? known : [0, 1, 2])
  const ups = perpendicular(VISIBLE_NORMALS[i]!).filter((u) => u.join() !== view[i]!.up.join())
  const out = view.map((f) => ({ ...f })) as CubeView
  out[i] = { glyph: view[i]!.glyph, up: rng.pick(ups) }
  return out
}

function makeDistractor(rng: Rng, kind: Distractor, cube: Cube, target: CubeView, correct: CubeView): CubeView {
  switch (kind) {
    case 'twist':
      return twist(rng, correct, target)
    case 'otherTwist':
      return twist(rng, rotatedView(rng, cube, target, 'any'), target)
    case 'swap': {
      const [a, b] = rng.sample([0, 1, 2], 2) as [number, number]
      const out = correct.map((f) => ({ ...f })) as CubeView
      out[a] = { glyph: correct[b]!.glyph, up: correct[a]!.up }
      out[b] = { glyph: correct[a]!.glyph, up: correct[b]!.up }
      return out
    }
    case 'neighbour': {
      const others = cube.map((f) => f.glyph).filter((g) => !correct.some((f) => f.glyph === g))
      const i = rng.int(0, 2)
      const out = correct.map((f) => ({ ...f })) as CubeView
      out[i] = { glyph: rng.pick(others), up: correct[i]!.up }
      return out
    }
    case 'mirror':
      return rotatedView(rng, mirrorCube(cube), target, 'any')
  }
}

function makeItem(rng: Rng, id: string, level: Level): RotationItem {
  for (;;) {
    const cube = randomCube(rng)
    const target = viewOf(cube)
    const correct = rotatedView(rng, cube, target, level === 0 ? 3 : level === 1 ? 2 : 'any')
    const distractors: CubeView[] = []
    const ok = (v: CubeView) =>
      !isConsistent(target, v) &&
      sharedGlyphs(target, v) >= 2 &&
      new Set(v.map((f) => f.glyph)).size === 3 &&
      !sameView(v, correct) &&
      !distractors.some((d) => sameView(d, v))
    const kinds = DISTRACTORS[level]
    for (let attempt = 0; attempt < 400 && distractors.length < OPTION_COUNT - 1; attempt++) {
      // Use the level's preferred distractor kinds first, then any kind.
      const pool: Distractor[] = attempt < 200 ? kinds : ['twist', 'swap', 'neighbour', 'mirror', 'otherTwist']
      const v = makeDistractor(rng, pool[distractors.length % pool.length]!, cube, target, correct)
      if (ok(v)) distractors.push(v)
    }
    if (distractors.length < OPTION_COUNT - 1) continue
    const options = rng.shuffle([correct, ...distractors])
    return { id, stem: target, options, correctIndex: options.indexOf(correct) }
  }
}

const levelOf = (i: number): Level => (i < 4 ? 0 : i < 8 ? 1 : 2)

export function generateItems(seed: number): RotationItem[] {
  const rng = createRng(seed ^ 0x3d3d)
  return Array.from({ length: ITEM_COUNT }, (_, i) => makeItem(rng, `r3d-${i + 1}`, levelOf(i)))
}

export function generatePractice(seed: number): RotationItem[] {
  const rng = createRng(seed ^ 0x9a11)
  return [makeItem(rng, 'r3d-p1', 0)]
}

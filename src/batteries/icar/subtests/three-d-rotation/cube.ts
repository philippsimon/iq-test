/**
 * Geometry of a cube whose six faces carry oriented glyphs.
 *
 * World axes: x and y are horizontal, z points up. The cube is always seen in
 * isometric view from the direction (1, 1, 1), so exactly the faces with the
 * normals +x, +y and +z are visible. Every face stores its glyph and the 3D
 * direction in which the glyph's "up" points. Rotating the cube rotates both
 * the normals and the up vectors, so glyph orientation is modelled exactly.
 */

export type Vec = readonly [number, number, number]
/** Rotation as a 3×3 row-major integer matrix (a signed permutation, det +1). */
export type Mat = readonly [Vec, Vec, Vec]

export interface Face {
  glyph: number
  normal: Vec
  up: Vec
}
/** A full cube: six faces with distinct glyphs and distinct normals. */
export type Cube = Face[]

/** What one visible face shows. */
export interface FaceView {
  glyph: number
  up: Vec
}
/** A view of a cube: the faces +x, +y and +z, in this order. */
export type CubeView = [FaceView, FaceView, FaceView]

export const VISIBLE_NORMALS: readonly Vec[] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]
export const AXES: readonly Vec[] = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
]

export const eq = (a: Vec, b: Vec) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2]
export const neg = (a: Vec): Vec => [-a[0], -a[1], -a[2]]
export const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
// `+ 0` turns -0 into 0 so vectors compare and serialise cleanly.
export const apply = (m: Mat, v: Vec): Vec => [dot(m[0], v) + 0, dot(m[1], v) + 0, dot(m[2], v) + 0]
export const transpose = (m: Mat): Mat => [
  [m[0][0], m[1][0], m[2][0]],
  [m[0][1], m[1][1], m[2][1]],
  [m[0][2], m[1][2], m[2][2]],
]
const det = (m: Mat) => dot(m[0], cross(m[1], m[2]))

/** Directions perpendicular to `normal` (the four possible glyph orientations). */
export function perpendicular(normal: Vec): Vec[] {
  return AXES.filter((a) => dot(a, normal) === 0)
}

function permutations(): number[][] {
  const out: number[][] = []
  for (const a of [0, 1, 2]) for (const b of [0, 1, 2]) for (const c of [0, 1, 2]) {
    if (a !== b && b !== c && a !== c) out.push([a, b, c])
  }
  return out
}

/** All 24 proper rotations of the cube (identity first). */
export const ROTATIONS: readonly Mat[] = (() => {
  const out: Mat[] = []
  for (const p of permutations()) {
    for (let signs = 0; signs < 8; signs++) {
      const rows = p.map((col, r) => {
        const row: [number, number, number] = [0, 0, 0]
        row[col] = signs & (1 << r) ? -1 : 1
        return row as Vec
      }) as unknown as Mat
      if (det(rows) === 1) out.push(rows)
    }
  }
  return out
})()

export function rotateCube(cube: Cube, m: Mat): Cube {
  return cube.map((f) => ({ glyph: f.glyph, normal: apply(m, f.normal), up: apply(m, f.up) }))
}

/** Mirror image of a cube (reflection through the plane x = y). Not reachable by rotation. */
export function mirrorCube(cube: Cube): Cube {
  const r = (v: Vec): Vec => [v[1], v[0], v[2]]
  return cube.map((f) => ({ glyph: f.glyph, normal: r(f.normal), up: r(f.up) }))
}

export function viewOf(cube: Cube): CubeView {
  return VISIBLE_NORMALS.map((n) => {
    const f = cube.find((x) => eq(x.normal, n))
    if (!f) throw new Error('cube has no face with normal ' + n.join(','))
    return { glyph: f.glyph, up: f.up }
  }) as CubeView
}

export function sameView(a: CubeView, b: CubeView): boolean {
  return a.every((f, i) => f.glyph === b[i]!.glyph && eq(f.up, b[i]!.up))
}

/**
 * Can `option` be a view of the same cube that is shown in `target`, after
 * some rotation? Only the three faces visible in the target are known; the
 * three hidden faces carry the other glyphs in unknown orientation. A view is
 * consistent when some rotation maps every known face onto its position in
 * the option with the same orientation, and every face of the option that
 * comes from a hidden face shows a glyph that is not visible in the target.
 */
export function isConsistent(target: CubeView, option: CubeView): boolean {
  if (new Set(option.map((f) => f.glyph)).size !== 3) return false
  const known = new Set(target.map((f) => f.glyph))
  return ROTATIONS.some((m) => {
    const back = transpose(m) // inverse rotation: option position → original position
    return option.every((f, i) => {
      const n = apply(back, VISIBLE_NORMALS[i]!)
      const k = VISIBLE_NORMALS.findIndex((v) => eq(v, n))
      if (k < 0) return !known.has(f.glyph)
      return target[k]!.glyph === f.glyph && eq(target[k]!.up, apply(back, f.up))
    })
  })
}

/** Number of glyphs from `target` that are visible in `option`. */
export function sharedGlyphs(target: CubeView, option: CubeView): number {
  return option.filter((f) => target.some((t) => t.glyph === f.glyph)).length
}

// ---------------------------------------------------------------- rendering

/** Screen projection of a 3D direction (isometric, SVG y axis points down). */
export function project(v: Vec): [number, number] {
  const c = Math.sqrt(3) / 2
  return [(v[1] - v[0]) * c, (v[0] + v[1]) * 0.5 - v[2]]
}

export interface FaceDrawing {
  /** Polygon points of the face, SVG "x,y x,y ..." with the cube centre at 0,0 and half edge 1. */
  points: string
  /** SVG matrix() that maps glyph coordinates ([-1, 1]², y down) onto the face. */
  transform: string
  /** Relative brightness 0..1 so the three faces are told apart by shading, not hue. */
  shade: number
  glyph: number
}

const fmt = (n: number) => (Math.round(n * 1000) / 1000 + 0).toString()

/** Drawing instructions for a view; `glyphScale` is the glyph size relative to the face. */
export function drawView(view: CubeView, glyphScale = 0.78): FaceDrawing[] {
  return view.map((f, i) => {
    const n = VISIBLE_NORMALS[i]!
    const up = f.up
    const right = cross(up, n) // viewed from outside: right = up × normal
    const corner = (a: number, b: number): [number, number] => {
      const p = project([n[0] + a * right[0] + b * up[0], n[1] + a * right[1] + b * up[1], n[2] + a * right[2] + b * up[2]])
      return p
    }
    const pts = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)]
    const [cx, cy] = project(n)
    const [rx, ry] = project(right)
    const [ux, uy] = project(up)
    // glyph (gx, gy) → centre + gx·right − gy·up (gy grows downwards)
    const s = glyphScale
    const transform = `matrix(${[rx * s, ry * s, -ux * s, -uy * s, cx, cy].map(fmt).join(' ')})`
    return {
      points: pts.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(' '),
      transform,
      shade: i === 2 ? 1 : i === 0 ? 0.82 : 0.66,
      glyph: f.glyph,
    }
  })
}

/**
 * Glyphs in local coordinates [-1, 1]² (y down, "up" is −y). None of them is
 * symmetric under a quarter or half turn, so every orientation looks different.
 */
export const GLYPHS: readonly { fill?: string; stroke?: string }[] = [
  // arrow
  { stroke: 'M0 0.8 V-0.35', fill: 'M-0.55 -0.2 L0 -0.85 L0.55 -0.2 Z' },
  // flag on a pole
  { stroke: 'M-0.6 0.85 V-0.8', fill: 'M-0.6 -0.85 L0.75 -0.5 L-0.6 -0.1 Z' },
  // L-shaped corner
  { fill: 'M-0.75 -0.8 H-0.3 V0.35 H0.75 V0.8 H-0.75 Z' },
  // quarter disc in the upper left corner
  { fill: 'M-0.8 -0.8 H0.45 A1.25 1.25 0 0 1 -0.8 0.45 Z' },
  // square with its upper half filled
  { stroke: 'M-0.7 -0.7 H0.7 V0.7 H-0.7 Z', fill: 'M-0.7 -0.7 H0.7 V0 H-0.7 Z' },
  // bar on top, dot lower right
  { fill: 'M-0.8 -0.8 H0.8 V-0.4 H-0.8 Z M0.12 0.45 a0.33 0.33 0 1 0 0.66 0 a0.33 0.33 0 1 0 -0.66 0 Z' },
  // key: ring on top, stem with a tooth to the right
  { stroke: 'M-0.32 -0.45 a0.32 0.32 0 1 0 0.64 0 a0.32 0.32 0 1 0 -0.64 0 M0 -0.13 V0.85 M0 0.55 H0.45' },
  // T shape
  { fill: 'M-0.8 -0.8 H0.8 V-0.42 H0.19 V0.8 H-0.19 V-0.42 H-0.8 Z' },
]

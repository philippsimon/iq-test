import { describe, expect, it } from 'vitest'
import {
  AXES,
  ROTATIONS,
  VISIBLE_NORMALS,
  cross,
  drawView,
  eq,
  isConsistent,
  mirrorCube,
  perpendicular,
  project,
  rotateCube,
  sharedGlyphs,
  viewOf,
  type Cube,
} from './cube'
import { ITEM_COUNT, OPTION_COUNT, generateItems, generatePractice } from './generator'

const cube: Cube = AXES.map((normal, i) => ({ glyph: i, normal, up: perpendicular(normal)[i % 4]! }))

describe('cube model', () => {
  it('has the 24 distinct proper rotations', () => {
    expect(ROTATIONS).toHaveLength(24)
    expect(new Set(ROTATIONS.map((m) => JSON.stringify(m))).size).toBe(24)
    expect(ROTATIONS[0]).toEqual([
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ])
  })

  it('gives 24 different views of a cube with distinct, oriented glyphs', () => {
    const views = ROTATIONS.map((m) => JSON.stringify(viewOf(rotateCube(cube, m))))
    expect(new Set(views).size).toBe(24)
  })

  it('accepts every rotated view and rejects the mirror image', () => {
    const target = viewOf(cube)
    for (const m of ROTATIONS) expect(isConsistent(target, viewOf(rotateCube(cube, m)))).toBe(true)
    const mirrored = mirrorCube(cube)
    for (const m of ROTATIONS) {
      const v = viewOf(rotateCube(mirrored, m))
      if (sharedGlyphs(target, v) >= 2) expect(isConsistent(target, v)).toBe(false)
    }
  })

  it('rejects a glyph turned on its face', () => {
    const target = viewOf(cube)
    const v = viewOf(rotateCube(cube, ROTATIONS[5]!))
    const i = v.findIndex((f) => target.some((t) => t.glyph === f.glyph))
    const turned = perpendicular(VISIBLE_NORMALS[i]!).find((u) => !eq(u, v[i]!.up))!
    v[i] = { glyph: v[i]!.glyph, up: turned }
    expect(isConsistent(target, v)).toBe(false)
  })

  it('projects without mirroring glyphs (right, down keep screen orientation)', () => {
    for (const n of VISIBLE_NORMALS) {
      for (const up of perpendicular(n)) {
        const [rx, ry] = project(cross(up, n))
        const [ux, uy] = project(up)
        // screen basis (right, down) must have positive determinant
        expect(rx * -uy - ry * -ux).toBeGreaterThan(0)
      }
    }
    expect(drawView(viewOf(cube))).toHaveLength(3)
  })
})

describe('three-d-rotation generator', () => {
  it('is deterministic for a seed', () => {
    expect(generateItems(7)).toEqual(generateItems(7))
    expect(generatePractice(7)).toEqual(generatePractice(7))
    expect(generateItems(7)).not.toEqual(generateItems(8))
  })

  it('has exactly one option consistent with the target in every item', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const items = [...generatePractice(seed), ...generateItems(seed)]
      expect(items).toHaveLength(ITEM_COUNT + 1)
      for (const item of items) {
        expect(item.options).toHaveLength(OPTION_COUNT)
        const consistent = item.options.map((o, i) => (isConsistent(item.stem, o) ? i : -1)).filter((i) => i >= 0)
        expect(consistent, item.id).toEqual([item.correctIndex])
        for (const o of item.options) {
          expect(new Set(o.map((f) => f.glyph)).size).toBe(3)
          expect(sharedGlyphs(item.stem, o)).toBeGreaterThanOrEqual(2)
        }
        const keys = item.options.map((o) => JSON.stringify(o))
        expect(new Set(keys).size).toBe(OPTION_COUNT)
      }
    }
  })

  it('gets harder: early items keep all three faces visible, later ones show hidden faces', () => {
    const items = generateItems(3)
    for (const item of items.slice(0, 4)) expect(sharedGlyphs(item.stem, item.options[item.correctIndex]!)).toBe(3)
    for (const item of items.slice(4, 8)) expect(sharedGlyphs(item.stem, item.options[item.correctIndex]!)).toBe(2)
  })

  it('spreads the correct answer over positions', () => {
    const positions = new Set(generateItems(11).map((i) => i.correctIndex))
    expect(positions.size).toBeGreaterThan(2)
  })
})

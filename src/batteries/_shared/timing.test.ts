import { describe, expect, it } from 'vitest'
import { parseTimeLimit } from './timing'

describe('parseTimeLimit', () => {
  it('uses the fallback when missing or invalid', () => {
    expect(parseTimeLimit('', 120)).toBe(120)
    expect(parseTimeLimit('seed=1', 120)).toBe(120)
    expect(parseTimeLimit('time=abc', 120)).toBe(120)
    expect(parseTimeLimit('time=', 120)).toBe(120)
  })
  it('reads and clamps the override', () => {
    expect(parseTimeLimit('seed=1&time=5', 120)).toBe(5)
    expect(parseTimeLimit('time=0', 120)).toBe(1)
    expect(parseTimeLimit('time=99999', 120)).toBe(600)
  })
})

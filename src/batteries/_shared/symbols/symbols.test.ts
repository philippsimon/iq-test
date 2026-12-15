import { describe, expect, it } from 'vitest'
import { getSymbol, SYMBOL_IDS, SYMBOLS } from './symbols'

describe('shared symbols', () => {
  it('has 12 symbols with unique ids, 4 per family', () => {
    expect(SYMBOLS).toHaveLength(12)
    expect(new Set(SYMBOL_IDS).size).toBe(12)
    for (const family of ['round', 'angular', 'linear']) {
      expect(SYMBOLS.filter((s) => s.family === family)).toHaveLength(4)
    }
  })
  it('every symbol has at least one shape and can be looked up', () => {
    for (const id of SYMBOL_IDS) expect(getSymbol(id).shapes.length).toBeGreaterThan(0)
    expect(() => getSymbol('nope')).toThrow()
  })
})

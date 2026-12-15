/**
 * Seeded pseudo-random number generator (mulberry32).
 * All item generators MUST use this instead of Math.random() so that
 * items are reproducible for a given seed (spec: test-engine / Reproducible items).
 */
export interface Rng {
  /** Float in [0, 1). */
  next(): number
  /** Integer in [min, max] (inclusive). */
  int(min: number, max: number): number
  /** Random element of a non-empty array. */
  pick<T>(items: readonly T[]): T
  /** New shuffled copy (Fisher–Yates). */
  shuffle<T>(items: readonly T[]): T[]
  /** `count` distinct elements. */
  sample<T>(items: readonly T[], count: number): T[]
}

export function createRng(seed: number): Rng {
  let a = seed >>> 0
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1))
  const shuffle = <T>(items: readonly T[]): T[] => {
    const out = [...items]
    for (let i = out.length - 1; i > 0; i--) {
      const j = int(0, i)
      ;[out[i], out[j]] = [out[j]!, out[i]!]
    }
    return out
  }
  return {
    next,
    int,
    pick: (items) => {
      if (items.length === 0) throw new Error('pick() from empty array')
      return items[int(0, items.length - 1)]!
    },
    shuffle,
    sample: (items, count) => shuffle(items).slice(0, count),
  }
}

/** A fresh seed for a new session (the only place randomness enters). */
export function newSeed(): number {
  return Math.floor(Math.random() * 2 ** 31)
}

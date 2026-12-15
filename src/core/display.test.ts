import { describe, expect, it } from 'vitest'
import { parseTextSize, textSizeScale, TEXT_SIZES } from './display'

describe('text size', () => {
  it('accepts known steps and falls back to normal', () => {
    expect(parseTextSize('large')).toBe('large')
    expect(parseTextSize('xlarge')).toBe('xlarge')
    expect(parseTextSize('huge')).toBe('normal')
    expect(parseTextSize(null)).toBe('normal')
  })
  it('scales the root font size in increasing steps', () => {
    const scales = TEXT_SIZES.map((s) => parseFloat(textSizeScale(s)))
    expect(scales).toEqual([...scales].sort((a, b) => a - b))
    expect(scales[0]).toBe(100)
  })
})

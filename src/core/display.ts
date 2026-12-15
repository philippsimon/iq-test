/** Text size steps offered to the visitor and their root font-size scale. */
export const TEXT_SIZES = ['normal', 'large', 'xlarge'] as const
export type TextSize = (typeof TEXT_SIZES)[number]

export const TEXT_SIZE_STORAGE_KEY = 'iq-test:text-size:v1'

const SCALE: Record<TextSize, string> = { normal: '100%', large: '125%', xlarge: '150%' }

/** Root font-size for a text size step. */
export function textSizeScale(size: TextSize): string {
  return SCALE[size]
}

/** A stored value if it is a known step, otherwise "normal". */
export function parseTextSize(value: string | null | undefined): TextSize {
  return (TEXT_SIZES as readonly string[]).includes(value ?? '') ? (value as TextSize) : 'normal'
}

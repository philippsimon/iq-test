<script setup lang="ts">
/** A polyomino drawn on its own grid; `cell` px per square so sizes compare across drawings. */
import { computed } from 'vue'
import { height, outline, width, type Shape } from './polyomino'

const props = withDefaults(defineProps<{ shape: Shape; label: string; cell?: number; tone?: 'target' | 'piece' }>(), {
  cell: 30,
  tone: 'piece',
})
const w = computed(() => width(props.shape))
const h = computed(() => height(props.shape))
const edges = computed(() => outline(props.shape))
const pad = 0.08
</script>

<template>
  <svg
    role="img"
    :aria-label="label"
    :viewBox="`${-pad} ${-pad} ${w + 2 * pad} ${h + 2 * pad}`"
    :width="(w + 2 * pad) * cell"
    :height="(h + 2 * pad) * cell"
    :style="{ width: `${((w + 2 * pad) * cell) / 16}rem`, height: `${((h + 2 * pad) * cell) / 16}rem` }"
  >
    <rect
      v-for="([x, y], i) in shape"
      :key="i"
      :x="x"
      :y="y"
      width="1"
      height="1"
      :fill="tone === 'target' ? '#cbd5e1' : '#e0e7ff'"
      stroke="#64748b"
      stroke-width="0.03"
    />
    <line
      v-for="([x1, y1, x2, y2], i) in edges"
      :key="`e${i}`"
      :x1="x1"
      :y1="y1"
      :x2="x2"
      :y2="y2"
      stroke="#0f172a"
      stroke-width="0.1"
      stroke-linecap="square"
    />
  </svg>
</template>

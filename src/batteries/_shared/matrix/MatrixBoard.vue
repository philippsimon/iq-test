<script setup lang="ts">
/** The matrix grid with its missing cell, as one accessible image. */
import { computed, useId } from 'vue'
import FigureGlyphs from './FigureGlyphs.vue'
import HatchPattern from './HatchPattern.vue'
import type { MatrixStem } from './generator'

const props = defineProps<{ stem: MatrixStem; label: string }>()
const patternId = `hatch-${useId()}`
const CELL = 120
const PAD = 10
const total = computed(() => props.stem.size * CELL)
const cells = computed(() =>
  props.stem.cells.map((figure, i) => ({
    figure,
    x: (i % props.stem.size) * CELL,
    y: Math.floor(i / props.stem.size) * CELL,
  })),
)
</script>

<template>
  <svg
    :viewBox="`-2 -2 ${total + 4} ${total + 4}`"
    class="mx-auto block w-full"
    :class="stem.size === 3 ? 'max-w-sm' : 'max-w-64'"
    role="img"
    :aria-label="label"
    data-testid="matrix"
  >
    <defs><HatchPattern :id="patternId" /></defs>
    <g v-for="(cell, i) in cells" :key="i">
      <rect
        :x="cell.x"
        :y="cell.y"
        :width="CELL"
        :height="CELL"
        fill="#ffffff"
        stroke="#94a3b8"
        stroke-width="2"
      />
      <FigureGlyphs
        v-if="cell.figure"
        :figure="cell.figure"
        :pattern-id="patternId"
        :x="cell.x + PAD"
        :y="cell.y + PAD"
      />
      <g v-else data-testid="missing-cell">
        <rect
          :x="cell.x + 8"
          :y="cell.y + 8"
          :width="CELL - 16"
          :height="CELL - 16"
          fill="#f8fafc"
          stroke="#475569"
          stroke-width="2"
          stroke-dasharray="8 6"
        />
        <text
          :x="cell.x + CELL / 2"
          :y="cell.y + CELL / 2 + 16"
          text-anchor="middle"
          font-size="48"
          font-weight="700"
          fill="#475569"
          aria-hidden="true"
        >?</text>
      </g>
    </g>
  </svg>
</template>

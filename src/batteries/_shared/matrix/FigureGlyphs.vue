<script setup lang="ts">
/** Draws one matrix figure into a 100×100 area of an enclosing <svg>. */
import { computed } from 'vue'
import type { MatrixFigure } from './generator'
import { figureGlyphs } from './geometry'

const props = defineProps<{ figure: MatrixFigure; patternId: string; x?: number; y?: number }>()
const glyphs = computed(() => figureGlyphs(props.figure))
const fill = computed(() =>
  props.figure.fill === 'solid' ? '#1e293b' : props.figure.fill === 'striped' ? `url(#${props.patternId})` : '#ffffff',
)
</script>

<template>
  <g :transform="`translate(${x ?? 0} ${y ?? 0})`" :data-figure="`${figure.count} ${figure.size} ${figure.fill} ${figure.shape} ${figure.rotation}`">
    <template v-for="(g, i) in glyphs" :key="i">
      <circle v-if="g.kind === 'circle'" :cx="g.cx" :cy="g.cy" :r="g.r" :fill="fill" stroke="#1e293b" stroke-width="3" />
      <polygon v-else :points="g.points" :fill="fill" stroke="#1e293b" stroke-width="3" stroke-linejoin="round" />
    </template>
  </g>
</template>

<script setup lang="ts">
/** A single figure as an accessible image (used for the answer options). */
import { useId } from 'vue'
import FigureGlyphs from './FigureGlyphs.vue'
import HatchPattern from './HatchPattern.vue'
import type { MatrixFigure } from './generator'

defineProps<{ figure: MatrixFigure; label: string }>()
const patternId = `hatch-${useId()}`
</script>

<template>
  <svg viewBox="-4 -4 108 108" class="h-20 w-20 sm:h-28 sm:w-28" role="img" :aria-label="label">
    <defs><HatchPattern :id="patternId" /></defs>
    <FigureGlyphs :figure="figure" :pattern-id="patternId" />
  </svg>
</template>

<script setup lang="ts">
/** Isometric drawing of one cube view (three faces with oriented glyphs). */
import { computed } from 'vue'
import { GLYPHS, drawView, type CubeView } from './cube'

const props = defineProps<{ view: CubeView; label: string; size?: number }>()
const faces = computed(() => drawView(props.view))
const grey = (shade: number) => {
  const v = Math.round(200 + 55 * shade)
  return `rgb(${v - 8},${v - 4},${v})`
}
</script>

<template>
  <svg
    role="img"
    :aria-label="label"
    viewBox="-1.95 -2.15 3.9 4.3"
    :width="size ?? 120"
    :height="(size ?? 120) * (4.3 / 3.9)"
    :style="{ width: `${(size ?? 120) / 16}rem`, height: `${((size ?? 120) * (4.3 / 3.9)) / 16}rem` }"
    data-testid="cube"
    :data-view="JSON.stringify(view)"
  >
    <g v-for="(f, i) in faces" :key="i">
      <polygon :points="f.points" :fill="grey(f.shade)" stroke="#0f172a" stroke-width="0.06" stroke-linejoin="round" />
      <g :transform="f.transform">
        <path v-if="GLYPHS[f.glyph]!.fill" :d="GLYPHS[f.glyph]!.fill" fill="#0f172a" />
        <path
          v-if="GLYPHS[f.glyph]!.stroke"
          :d="GLYPHS[f.glyph]!.stroke"
          fill="none"
          stroke="#0f172a"
          stroke-width="0.24"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
    </g>
  </svg>
</template>

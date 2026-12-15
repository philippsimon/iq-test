<script setup lang="ts">
/** Renders one shared symbol. Pass `label` for an accessible image, omit it for a decorative one. */
import { computed } from 'vue'
import { getSymbol } from './symbols'

const props = withDefaults(defineProps<{ id: string; label?: string; size?: number }>(), { size: 40 })
const symbol = computed(() => getSymbol(props.id))
</script>

<template>
  <svg
    viewBox="0 0 40 40"
    :width="size"
    :height="size"
    :style="{ width: `${size / 16}rem`, height: `${size / 16}rem` }"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
    :data-symbol="id"
    class="shrink-0 text-slate-900"
  >
    <g stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">
      <component
        :is="shape.tag"
        v-for="(shape, i) in symbol.shapes"
        :key="i"
        v-bind="shape.attrs"
        :fill="shape.filled ? 'currentColor' : 'none'"
      />
    </g>
  </svg>
</template>

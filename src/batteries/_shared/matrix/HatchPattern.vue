<script setup lang="ts">
/** Diagonal hatching used for the "striped" fill (a texture, not a colour). */
defineProps<{ id: string }>()
</script>

<template>
  <pattern :id="id" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)">
    <rect width="7" height="7" fill="#ffffff" />
    <line x1="0" y1="0" x2="0" y2="7" stroke="#1e293b" stroke-width="3" />
  </pattern>
</template>

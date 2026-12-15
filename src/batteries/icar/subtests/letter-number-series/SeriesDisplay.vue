<script setup lang="ts">
/** Renders the visible terms of a series followed by a "?" box. */
defineProps<{ terms: string[] }>()
const base = 'subtests.icar.letter-number-series'
</script>

<template>
  <p class="mb-3 font-medium text-slate-700">{{ $t(`${base}.prompt`) }}</p>
  <ol
    class="flex flex-wrap items-center gap-2 font-mono text-2xl font-semibold sm:gap-3 sm:text-3xl"
    data-testid="series"
    :aria-label="$t(`${base}.series`, { terms: [...terms, '?'].join(', ') })"
  >
    <li
      v-for="(term, i) in terms"
      :key="i"
      class="flex min-w-14 justify-center rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900"
    >
      {{ term }}
    </li>
    <li
      class="flex min-w-14 justify-center rounded-md border-2 border-dashed border-brand-600 bg-brand-50 px-3 py-2 text-brand-700"
      data-testid="series-missing"
      :aria-label="$t(`${base}.missing`)"
    >
      ?
    </li>
  </ol>
</template>

<script setup lang="ts">
import DisclaimerNote from '../components/DisclaimerNote.vue'
import { batteries, subtestsOf } from '../batteries/registry'
</script>

<template>
  <section class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">{{ $t('home.heading') }}</h1>
      <p class="mt-2 max-w-2xl text-slate-600">{{ $t('home.intro') }}</p>
    </div>
    <DisclaimerNote />
    <ul class="grid gap-6 md:grid-cols-2" :aria-label="$t('home.heading')">
      <li
        v-for="b in batteries"
        :key="b.id"
        :data-testid="`battery-card-${b.id}`"
        class="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 class="text-xl font-semibold">{{ $t(`batteries.${b.id}.name`) }}</h2>
        <p class="text-sm font-medium text-brand-700">{{ $t(`batteries.${b.id}.subtitle`) }}</p>
        <p class="mt-3 text-sm text-slate-700">{{ $t(`batteries.${b.id}.description`) }}</p>
        <div class="mt-4 rounded-md bg-slate-50 p-3 text-sm">
          <p class="font-medium text-slate-900">{{ $t('home.audience') }}</p>
          <p class="text-slate-700">{{ $t(`batteries.${b.id}.audience`) }}</p>
        </div>
        <p class="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
          <span class="rounded-full bg-brand-50 px-2 py-1">
            {{
              b.ageRange[1] >= 99
                ? $t('home.agePlus', { from: b.ageRange[0] })
                : $t('home.ageRange', { from: b.ageRange[0], to: b.ageRange[1] })
            }}
          </span>
          <span class="rounded-full bg-brand-50 px-2 py-1">
            {{ $t('home.subtestCount', { n: subtestsOf(b.id).length }, subtestsOf(b.id).length) }}
          </span>
        </p>
        <div class="mt-6 flex flex-1 items-end">
          <RouterLink
            :to="`/battery/${b.id}`"
            class="inline-flex rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            :aria-label="$t('home.open', { name: $t(`batteries.${b.id}.name`) })"
          >
            {{ $t('battery.start') }} →
          </RouterLink>
        </div>
      </li>
    </ul>
  </section>
</template>

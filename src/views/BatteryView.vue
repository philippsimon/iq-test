<script setup lang="ts">
import { computed } from 'vue'
import DisclaimerNote from '../components/DisclaimerNote.vue'
import { getBattery, subtestsOf } from '../batteries/registry'
import { useResults } from '../composables/useResults'

const props = defineProps<{ batteryId: string }>()
const battery = computed(() => getBattery(props.batteryId))
const subtests = computed(() => subtestsOf(props.batteryId))
const { resultOf } = useResults()
</script>

<template>
  <section v-if="battery" class="space-y-6">
    <RouterLink to="/" class="text-sm text-brand-700 hover:underline">← {{ $t('battery.back') }}</RouterLink>
    <div>
      <h1 class="text-3xl font-bold">{{ $t(`batteries.${battery.id}.name`) }}</h1>
      <p class="font-medium text-brand-700">{{ $t(`batteries.${battery.id}.subtitle`) }}</p>
      <p class="mt-2 max-w-2xl text-slate-700">{{ $t(`batteries.${battery.id}.description`) }}</p>
    </div>
    <DisclaimerNote />
    <div v-for="area in battery.indexAreas" :key="area" class="space-y-2" :data-testid="`area-${area}`">
      <h2 class="text-lg font-semibold">{{ $t(`indexAreas.${area}`) }}</h2>
      <ul v-if="subtests.some((s) => s.indexArea === area)" class="grid gap-3 sm:grid-cols-2">
        <li
          v-for="s in subtests.filter((x) => x.indexArea === area)"
          :key="s.id"
          :data-testid="`subtest-card-${s.id}`"
          class="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4"
        >
          <div>
            <h3 class="font-medium">{{ $t(`subtests.${battery.id}.${s.id}.name`) }}</h3>
            <p class="text-sm text-slate-600">{{ $t(`subtests.${battery.id}.${s.id}.short`) }}</p>
            <p class="mt-1 text-xs text-slate-500">
              {{ $t('battery.minutes', { n: s.estimatedMinutes }) }} ·
              <template v-if="resultOf(battery.id, s.id)">
                {{
                  $t('battery.completed', {
                    score: resultOf(battery.id, s.id)!.rawScore,
                    max: resultOf(battery.id, s.id)!.maxScore,
                  })
                }}
              </template>
              <template v-else>{{ $t('battery.notStarted') }}</template>
            </p>
          </div>
          <RouterLink
            :to="`/battery/${battery.id}/${s.id}`"
            class="shrink-0 rounded-md bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            {{ resultOf(battery.id, s.id) ? $t('battery.retake') : $t('battery.start') }}
          </RouterLink>
        </li>
      </ul>
      <p v-else class="text-sm text-slate-500">{{ $t('battery.noSubtests') }}</p>
    </div>
    <RouterLink
      :to="`/battery/${battery.id}/results`"
      class="inline-flex rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100"
    >
      {{ $t('battery.viewResults') }}
    </RouterLink>
  </section>
  <p v-else>{{ $t('notFound') }}</p>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import DisclaimerNote from '../components/DisclaimerNote.vue'
import UiButton from '../components/UiButton.vue'
import AbilityReport from '../components/report/AbilityReport.vue'
import { useChild } from '../composables/useChild'
import { getBattery, subtestsOf } from '../batteries/registry'
import { useResults } from '../composables/useResults'
import { percentCorrect, summarizeByIndex } from '../core/scoring'

const props = defineProps<{ batteryId: string }>()
const { t } = useI18n()
const battery = computed(() => getBattery(props.batteryId))
const subtests = computed(() => subtestsOf(props.batteryId))
const { results, resultOf, clear } = useResults()
const deleted = ref(false)
const childStore = useChild(props.batteryId)

const summary = computed(() =>
  battery.value ? summarizeByIndex(subtests.value, results.value, battery.value.indexAreas) : [],
)
const hasAny = computed(() => summary.value.some((s) => s.completed > 0))
const doneCount = computed(() => subtests.value.filter((s) => resultOf(props.batteryId, s.id)).length)
// Scores stay hidden until every subtest is finished, so children are not
// discouraged in between; an adult can still reveal them early.
const revealed = ref(false)
const locked = computed(() => hasAny.value && doneCount.value < subtests.value.length && !revealed.value)

function onDelete() {
  if (window.confirm(t('results.confirmDelete'))) {
    clear(props.batteryId)
    childStore.clear()
    deleted.value = true
  }
}
</script>

<template>
  <section v-if="battery" class="space-y-6">
    <RouterLink :to="`/battery/${battery.id}`" class="text-sm text-brand-700 hover:underline">
      ← {{ $t('subtest.back') }}
    </RouterLink>
    <h1 class="text-3xl font-bold">{{ $t('results.heading') }} – {{ $t(`batteries.${battery.id}.name`) }}</h1>
    <DisclaimerNote />
    <p v-if="deleted" role="status" class="text-sm text-green-700">{{ $t('results.deleted') }}</p>
    <p v-if="!hasAny" data-testid="results-empty" class="text-slate-600">{{ $t('results.empty') }}</p>
    <div v-else-if="locked" data-testid="results-locked" class="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <p class="text-lg font-medium">{{ $t('results.progress', { done: doneCount, total: subtests.length }) }}</p>
      <p class="text-slate-700">{{ $t('results.lockedHint') }}</p>
      <div class="flex flex-wrap gap-3">
        <UiButton variant="secondary" @click="revealed = true">{{ $t('results.showNow') }}</UiButton>
        <UiButton variant="danger" @click="onDelete">{{ $t('results.delete') }}</UiButton>
      </div>
    </div>
    <template v-else>
      <h2 class="text-xl font-semibold">{{ $t('results.byIndex') }}</h2>
      <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="s in summary"
          :key="s.indexArea"
          :data-testid="`index-${s.indexArea}`"
          class="rounded-lg border border-slate-200 bg-white p-4"
        >
          <p class="font-medium">{{ $t(`indexAreas.${s.indexArea}`) }}</p>
          <p class="text-2xl font-bold text-brand-700">
            {{ s.meanPercent === null ? '–' : `${s.meanPercent} %` }}
          </p>
          <div
            class="mt-2 h-2 rounded bg-slate-100"
            role="progressbar"
            :aria-valuenow="s.meanPercent ?? 0"
            aria-valuemin="0"
            aria-valuemax="100"
            :aria-label="$t(`indexAreas.${s.indexArea}`)"
          >
            <div class="h-2 rounded bg-brand-600" :style="{ width: `${s.meanPercent ?? 0}%` }" />
          </div>
          <p class="mt-1 text-xs text-slate-500">{{ $t('results.completedOf', { done: s.completed, total: s.total }) }}</p>
        </li>
      </ul>
      <h2 class="text-xl font-semibold">{{ $t('results.bySubtest') }}</h2>
      <table class="w-full border-collapse overflow-hidden rounded-lg bg-white text-sm">
        <thead class="bg-slate-100 text-left">
          <tr>
            <th class="p-2">{{ $t('results.subtest') }}</th>
            <th class="p-2">{{ $t('results.raw') }}</th>
            <th class="p-2">{{ $t('results.percent') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in subtests" :key="s.id" class="border-t border-slate-100">
            <td class="p-2">{{ $t(`subtests.${battery.id}.${s.id}.name`) }}</td>
            <template v-if="resultOf(battery.id, s.id)">
              <td class="p-2">{{ resultOf(battery.id, s.id)!.rawScore }} / {{ resultOf(battery.id, s.id)!.maxScore }}</td>
              <td class="p-2">{{ percentCorrect(resultOf(battery.id, s.id)!) }} %</td>
            </template>
            <td v-else colspan="2" class="p-2 text-slate-400">{{ $t('results.notTaken') }}</td>
          </tr>
        </tbody>
      </table>
      <AbilityReport :battery-id="battery.id" />
      <UiButton variant="danger" @click="onDelete">{{ $t('results.delete') }}</UiButton>
    </template>
  </section>
  <p v-else>{{ $t('notFound') }}</p>
</template>

<script setup lang="ts">
/**
 * Shared flow for every subtest: instructions → practice → scored items → done.
 * Subtests render their items in the `practice` and `test` slots and call the
 * slot functions when finished. See docs/subtest-guide.md.
 */
import { onBeforeUnmount, ref, watch } from 'vue'
import { useDisplaySettings } from '../../composables/useDisplaySettings'
import type { SubtestResult } from '../../core/types'
import UiButton from '../UiButton.vue'

const props = withDefaults(
  defineProps<{ batteryId: string; subtestId: string; hasPractice?: boolean }>(),
  { hasPractice: true },
)
const emit = defineEmits<{ complete: [result: SubtestResult] }>()

type Phase = 'intro' | 'practice' | 'ready' | 'test' | 'done'
const phase = ref<Phase>('intro')
const startedAt = ref(0)
const score = ref({ raw: 0, max: 0 })
const base = `subtests.${props.batteryId}.${props.subtestId}`

// Distraction-free mode while the visitor works on items (see app-shell spec).
const { setFocusMode } = useDisplaySettings()
watch(phase, (p) => setFocusMode(p === 'practice' || p === 'ready' || p === 'test'), { immediate: true })
onBeforeUnmount(() => setFocusMode(false))

function startPractice() {
  phase.value = props.hasPractice ? 'practice' : 'ready'
}
function practiceDone() {
  phase.value = 'ready'
}
function startTest() {
  startedAt.value = performance.now()
  phase.value = 'test'
}
function finish(rawScore: number, maxScore: number) {
  score.value = { raw: rawScore, max: maxScore }
  phase.value = 'done'
  emit('complete', {
    batteryId: props.batteryId,
    subtestId: props.subtestId,
    rawScore,
    maxScore,
    durationMs: Math.round(performance.now() - startedAt.value),
    completedAt: new Date().toISOString(),
  })
}
</script>

<template>
  <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm" :data-phase="phase" data-testid="subtest-frame">
    <h1 class="text-2xl font-bold">{{ $t(`${base}.name`) }}</h1>

    <div v-if="phase === 'intro'" class="mt-4 space-y-4">
      <h2 class="font-semibold">{{ $t('subtest.instructions') }}</h2>
      <p class="max-w-2xl whitespace-pre-line text-lg text-slate-700" data-testid="instructions">
        {{ $t(`${base}.instructions`) }}
      </p>
      <UiButton @click="startPractice">
        {{ hasPractice ? $t('subtest.startPractice') : $t('subtest.startScored') }}
      </UiButton>
    </div>

    <div v-else-if="phase === 'practice'" class="mt-4 space-y-4">
      <p class="text-sm font-medium text-brand-700">{{ $t('subtest.practice') }} · {{ $t('subtest.practiceHint') }}</p>
      <slot name="practice" :done="practiceDone" />
    </div>

    <div v-else-if="phase === 'ready'" class="mt-4 space-y-4">
      <p class="max-w-2xl whitespace-pre-line text-lg text-slate-700">{{ $t(`${base}.instructions`) }}</p>
      <UiButton data-testid="start-scored" @click="startTest">{{ $t('subtest.startScored') }}</UiButton>
    </div>

    <div v-else-if="phase === 'test'" class="mt-4">
      <slot name="test" :finish="finish" />
    </div>

    <div v-else class="mt-4 space-y-4" data-testid="subtest-done">
      <p class="text-lg">{{ $t('subtest.finished') }}</p>
      <p class="text-2xl font-bold text-brand-700" data-testid="subtest-score">
        {{ $t('subtest.yourScore', { score: score.raw, max: score.max }) }}
      </p>
      <div class="flex gap-3">
        <RouterLink :to="`/battery/${batteryId}`" class="rounded-md border border-slate-300 px-4 py-2 text-sm">
          {{ $t('subtest.toOverview') }}
        </RouterLink>
        <RouterLink
          :to="`/battery/${batteryId}/results`"
          class="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white"
        >
          {{ $t('subtest.toResults') }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>

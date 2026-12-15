<script setup lang="ts">
/**
 * Digit memory (WMI): three parts – forward, backward, sequencing. The
 * SubtestFrame practice phase holds the forward example; the test phase runs
 * the forward trials and then, for backward and sequencing, a part intro, one
 * practice trial with feedback and the scored trials.
 *
 * `?fast=1` in the URL shortens the presentation for e2e tests (FAST_TIMING).
 */
import { computed, ref } from 'vue'
import SubtestFrame from '../../../../components/subtest/SubtestFrame.vue'
import UiButton from '../../../../components/UiButton.vue'
import DigitSpanTrial from './DigitSpanTrial.vue'
import {
  FAST_TIMING,
  MAX_SCORE,
  PARTS,
  TIMING,
  generateItems,
  generatePractice,
  isFastMode,
  partDiscontinued,
} from './generator'

const props = defineProps<{ seed: number }>()
defineEmits(['complete'])

const base = 'subtests.wisc-v.digit-span'
const timing = isFastMode(location.hash) ? FAST_TIMING : TIMING
const practice = generatePractice(props.seed)
const items = generateItems(props.seed)

type Stage = 'intro' | 'practice' | 'trials'
const partIndex = ref(0)
// The first part's example runs in the SubtestFrame practice phase.
const stage = ref<Stage>('trials')
const trialIndex = ref(0)
const outcomes = ref<boolean[]>([])
const score = ref(0)

const part = computed(() => PARTS[partIndex.value]!.part)
const trial = computed(() => items[part.value][trialIndex.value]!)

function onTrial(correct: boolean, finish: (raw: number, max: number) => void) {
  outcomes.value.push(correct)
  if (correct) score.value++
  if (!partDiscontinued(outcomes.value) && trialIndex.value + 1 < items[part.value].length) {
    trialIndex.value++
    return
  }
  if (partIndex.value + 1 >= PARTS.length) {
    finish(score.value, MAX_SCORE)
    return
  }
  partIndex.value++
  stage.value = 'intro'
  trialIndex.value = 0
  outcomes.value = []
}
</script>

<template>
  <SubtestFrame battery-id="wisc-v" subtest-id="digit-span" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <div class="space-y-4">
        <div>
          <p class="text-sm text-slate-500">{{ $t(`${base}.partProgress`, { n: 1, total: PARTS.length }) }}</p>
          <h2 class="text-lg font-semibold">{{ $t(`${base}.parts.forward.title`) }}</h2>
          <p class="max-w-2xl whitespace-pre-line text-slate-700">{{ $t(`${base}.parts.forward.instructions`) }}</p>
        </div>
        <DigitSpanTrial :trial="practice.forward" :timing="timing" practice @done="done()" />
      </div>
    </template>

    <template #test="{ finish }">
      <div class="space-y-4" data-testid="digit-span" :data-part="part" :data-stage="stage" :data-score="score">
        <div>
          <p class="text-sm text-slate-500" data-testid="digit-span-part">
            {{ $t(`${base}.partProgress`, { n: partIndex + 1, total: PARTS.length }) }}
          </p>
          <h2 class="text-lg font-semibold">{{ $t(`${base}.parts.${part}.title`) }}</h2>
        </div>

        <div v-if="stage === 'intro'" class="space-y-4" data-testid="digit-span-part-intro">
          <p class="max-w-2xl whitespace-pre-line text-slate-700">{{ $t(`${base}.parts.${part}.instructions`) }}</p>
          <UiButton data-testid="digit-span-part-practice" @click="stage = 'practice'">
            {{ $t(`${base}.tryExample`) }}
          </UiButton>
        </div>

        <template v-else-if="stage === 'practice'">
          <p class="max-w-2xl whitespace-pre-line text-slate-700">{{ $t(`${base}.parts.${part}.instructions`) }}</p>
          <p class="text-sm font-medium text-brand-700">{{ $t('subtest.practice') }} · {{ $t('subtest.practiceHint') }}</p>
          <DigitSpanTrial
            :key="practice[part].id"
            :trial="practice[part]"
            :timing="timing"
            practice
            @done="stage = 'trials'"
          />
        </template>

        <DigitSpanTrial
          v-else
          :key="trial.id"
          :trial="trial"
          :timing="timing"
          :row="trialIndex + 1"
          @done="onTrial($event, finish)"
        />
      </div>
    </template>
  </SubtestFrame>
</template>

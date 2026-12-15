<script setup lang="ts">
/**
 * One digit-span trial: shows the digits one at a time, then collects the
 * answer from the on-screen keypad or the physical keyboard. In practice mode
 * it shows feedback (with the right answer) before emitting `done`.
 *
 * Accessibility limitation: the digits are shown visually only. They are not
 * put into an aria-live region, because a screen reader would present them
 * differently (spoken, at its own pace, possibly repeatable), which changes
 * the task. Screen-reader users are told when to watch and when to answer.
 *
 * Test hooks: data-stage (presenting | responding | feedback) and
 * data-expected (the answer key, never rendered as text).
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import UiButton from '../../../../components/UiButton.vue'
import { isCorrect, type DigitSpanTrial, type PresentationTiming } from './generator'

const props = defineProps<{ trial: DigitSpanTrial; timing: PresentationTiming; practice?: boolean; row?: number }>()
const emit = defineEmits<{ done: [correct: boolean] }>()

const base = 'subtests.wisc-v.digit-span'
const MAX_INPUT = 12
const KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const

type Stage = 'presenting' | 'responding' | 'feedback'
const stage = ref<Stage>('presenting')
const shown = ref<number | null>(null)
/** Increments for every shown digit so a repeated digit still re-renders as a new one. */
const shownIndex = ref(-1)
const response = ref<number[]>([])
const correct = ref(false)
const nextButton = ref<InstanceType<typeof UiButton> | null>(null)
const timers: ReturnType<typeof setTimeout>[] = []

const responding = computed(() => stage.value === 'responding')

function present() {
  const { leadInMs, digitMs, gapMs } = props.timing
  let t = leadInMs
  props.trial.digits.forEach((d, i) => {
    timers.push(setTimeout(() => ((shown.value = d), (shownIndex.value = i)), t))
    t += digitMs
    timers.push(setTimeout(() => (shown.value = null), t))
    t += gapMs
  })
  timers.push(setTimeout(() => (stage.value = 'responding'), t))
}

function press(d: number) {
  if (responding.value && response.value.length < MAX_INPUT) response.value.push(d)
}
function backspace() {
  if (responding.value) response.value.pop()
}
async function submit() {
  if (!responding.value || response.value.length === 0) return
  correct.value = isCorrect(props.trial, response.value)
  if (!props.practice) {
    emit('done', correct.value)
    return
  }
  stage.value = 'feedback'
  await nextTick()
  ;(nextButton.value?.$el as HTMLElement | undefined)?.focus()
}
function next() {
  if (stage.value === 'feedback') emit('done', correct.value)
}

function onKey(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  if (stage.value === 'responding') {
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault()
      press(Number(e.key))
    } else if (e.key === 'Backspace') {
      e.preventDefault()
      backspace()
    } else if (e.key === 'Enter') {
      // preventDefault also stops a focused button from being activated twice.
      e.preventDefault()
      if (!e.repeat) void submit()
    }
  } else if (stage.value === 'feedback' && e.key === 'Enter') {
    e.preventDefault()
    if (!e.repeat) next()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  present()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  timers.forEach(clearTimeout)
})
</script>

<template>
  <div
    class="space-y-4"
    data-testid="digit-span-trial"
    :data-trial-id="trial.id"
    :data-part="trial.part"
    :data-stage="stage"
    :data-expected="trial.answer.join('')"
  >
    <div class="mx-auto flex max-w-md items-baseline justify-between gap-4 text-sm text-slate-600">
      <p role="status" data-testid="digit-span-status">
        {{ stage === 'presenting' ? $t(`${base}.watch`) : $t(`${base}.yourTurn`) }}
      </p>
      <p v-if="row" class="shrink-0 text-slate-500" data-testid="digit-span-row">
        {{ $t(`${base}.trialProgress`, { n: row }) }}
      </p>
    </div>

    <div
      class="mx-auto flex h-44 max-w-md items-center justify-center rounded-xl border-2 border-slate-200 bg-slate-50 select-none"
      data-testid="digit-display"
      :data-showing="shown === null ? '' : 'digit'"
    >
      <span
        v-if="stage === 'presenting' && shown !== null"
        :key="`digit-${shownIndex}`"
        data-testid="shown-digit"
        class="text-8xl font-bold tabular-nums text-slate-900"
        >{{ shown }}</span
      >
      <!-- Explicit, distinct keys: Vue's automatic branch keys (0, 1, 2) would collide with
           a numeric digit key and reuse the dot element for the second digit (tiny digit bug). -->
      <span v-else-if="stage === 'presenting'" key="pause" class="size-3 rounded-full bg-slate-300" aria-hidden="true"></span>
      <span v-else key="done" class="text-sm text-slate-400" aria-hidden="true">· · ·</span>
    </div>

    <div class="mx-auto max-w-xs space-y-3">
      <div>
        <p id="digit-span-answer-label" class="text-sm font-medium text-slate-700">{{ $t(`${base}.answerLabel`) }}</p>
        <output
          class="mt-1 flex min-h-14 items-center justify-center gap-2 rounded-lg border-2 bg-white px-3 text-3xl font-semibold tabular-nums"
          :class="responding ? 'border-brand-600' : 'border-slate-200'"
          aria-labelledby="digit-span-answer-label"
          data-testid="digit-span-response"
          :data-value="response.join('')"
        >
          <template v-if="response.length">
            <span v-for="(d, i) in response" :key="i">{{ d }}</span>
          </template>
          <span v-else class="text-base font-normal text-slate-400">{{ $t(`${base}.noDigits`) }}</span>
        </output>
      </div>

      <div v-if="stage !== 'feedback'" class="grid grid-cols-3 gap-2" role="group" :aria-label="$t(`${base}.keypad`)">
        <button
          v-for="d in KEYS"
          :key="d"
          type="button"
          :data-testid="`key-${d}`"
          :disabled="!responding"
          class="h-14 rounded-lg border-2 border-slate-200 bg-white text-2xl font-semibold transition hover:border-brand-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200"
          @click="press(d)"
        >
          {{ d }}
        </button>
        <button
          type="button"
          data-testid="key-backspace"
          :disabled="!responding || response.length === 0"
          :aria-label="$t(`${base}.backspace`)"
          :title="$t(`${base}.backspace`)"
          class="h-14 rounded-lg border-2 border-slate-200 bg-white text-2xl transition hover:border-brand-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200"
          @click="backspace"
        >
          <span aria-hidden="true">⌫</span>
        </button>
        <button
          type="button"
          data-testid="key-0"
          :disabled="!responding"
          class="h-14 rounded-lg border-2 border-slate-200 bg-white text-2xl font-semibold transition hover:border-brand-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200"
          @click="press(0)"
        >
          0
        </button>
        <button
          type="button"
          data-testid="key-submit"
          :disabled="!responding || response.length === 0"
          class="h-14 rounded-lg bg-brand-600 text-base font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          @click="submit"
        >
          {{ $t(`${base}.submit`) }}
        </button>
      </div>
      <p v-if="stage !== 'feedback'" class="text-center text-xs text-slate-500">{{ $t(`${base}.keyboardHint`) }}</p>

      <div
        v-else
        class="space-y-3 rounded-lg border-2 p-4"
        :class="correct ? 'border-green-600 bg-green-50' : 'border-amber-600 bg-amber-50'"
        role="status"
        data-testid="digit-span-feedback"
        :data-correct="String(correct)"
      >
        <p class="font-medium" :class="correct ? 'text-green-800' : 'text-slate-800'">
          <span aria-hidden="true">{{ correct ? '✓' : '→' }}</span>
          {{
            correct
              ? $t(`${base}.practiceCorrect`)
              : $t(`${base}.practiceWrong`, { answer: trial.answer.join(' ') })
          }}
        </p>
        <UiButton ref="nextButton" data-testid="digit-span-next" @click="next">{{ $t(`${base}.next`) }}</UiButton>
      </div>
    </div>
  </div>
</template>

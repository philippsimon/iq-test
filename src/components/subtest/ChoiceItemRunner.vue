<script setup lang="ts" generic="Stem, Option">
/**
 * Runs a list of multiple-choice items. In practice mode it gives feedback
 * after each answer; in scored mode it advances silently and supports an
 * optional time limit and discontinue rule. Emits `done(rawScore, maxScore)`.
 *
 * Slots: `stem` ({ item }) renders the question, `option` ({ option, index })
 * renders one answer choice (inside an accessible <button>).
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { ChoiceItem } from '../../core/types'
import { shouldDiscontinue } from '../../core/scoring'
import UiButton from '../UiButton.vue'

const props = withDefaults(
  defineProps<{
    items: ChoiceItem<Stem, Option>[]
    practice?: boolean
    timeLimitSec?: number
    discontinueAfter?: number
    /** Tailwind grid columns class for the options. */
    columns?: string
  }>(),
  { practice: false, columns: 'grid-cols-2 sm:grid-cols-3' },
)
const emit = defineEmits<{ done: [rawScore: number, maxScore: number] }>()

const index = ref(0)
const answers = ref<boolean[]>([])
const selected = ref<number | null>(null)
const secondsLeft = ref(props.timeLimitSec ?? 0)
let timer: ReturnType<typeof setInterval> | undefined

const item = computed(() => props.items[index.value]!)
const showFeedback = computed(() => props.practice && selected.value !== null)

function finish() {
  if (timer) clearInterval(timer)
  emit('done', answers.value.filter(Boolean).length, props.items.length)
}

function advance() {
  selected.value = null
  if (index.value + 1 >= props.items.length || shouldDiscontinue(answers.value, props.discontinueAfter)) {
    finish()
  } else {
    index.value++
  }
}

function choose(i: number) {
  if (selected.value !== null) return
  selected.value = i
  answers.value.push(i === item.value.correctIndex)
  if (!props.practice) advance()
}

onMounted(() => {
  if (props.timeLimitSec) {
    timer = setInterval(() => {
      secondsLeft.value--
      if (secondsLeft.value <= 0) finish()
    }, 1000)
  }
})
onBeforeUnmount(() => timer && clearInterval(timer))
</script>

<template>
  <div class="space-y-4" data-testid="choice-runner" :data-item-id="item.id" :data-correct-index="item.correctIndex">
    <div class="flex justify-between text-sm text-slate-500">
      <span data-testid="item-counter">{{ $t('subtest.item', { n: index + 1, total: items.length }) }}</span>
      <span v-if="timeLimitSec" data-testid="time-left" aria-live="off">{{ $t('subtest.timeLeft', { s: secondsLeft }) }}</span>
    </div>
    <div data-testid="item-stem"><slot name="stem" :item="item" /></div>
    <div class="grid gap-3" :class="columns" role="group" :aria-label="$t('subtest.item', { n: index + 1, total: items.length })">
      <button
        v-for="(option, i) in item.options"
        :key="`${item.id}-${i}`"
        type="button"
        :data-testid="`option-${i}`"
        :disabled="selected !== null"
        class="relative flex min-h-14 items-center justify-center rounded-lg border-2 bg-white p-2 transition hover:border-brand-600"
        :class="{
          'border-slate-200': !showFeedback || (i !== item.correctIndex && i !== selected),
          'border-green-600 bg-green-50': showFeedback && i === item.correctIndex,
          'border-amber-600 bg-amber-50': showFeedback && i === selected && i !== item.correctIndex,
        }"
        @click="choose(i)"
      >
        <slot name="option" :option="option" :index="i" />
        <span
          v-if="showFeedback && i === item.correctIndex"
          class="absolute -top-2 -right-2 rounded-full bg-green-700 px-1.5 text-xs font-bold text-white"
          aria-hidden="true"
          data-testid="correct-mark"
        >✓</span>
      </button>
    </div>
    <div v-if="showFeedback" class="flex items-center gap-4" role="status" data-testid="feedback">
      <p :class="selected === item.correctIndex ? 'text-green-700' : 'text-slate-800'">
        {{ selected === item.correctIndex ? $t('subtest.correct') : $t('subtest.incorrect') }}
      </p>
      <UiButton data-testid="next" @click="advance">{{ $t('subtest.next') }}</UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Runs symbol-search items. Practice: feedback after each answer, untimed.
 * Scored: advances immediately and ends at the time limit or after the last
 * item. Keyboard: Y, J or S = yes, N = no (all languages). Emits `done(raw, max)`.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import UiButton from '../../../../components/UiButton.vue'
import SymbolGlyph from '../../../_shared/symbols/SymbolGlyph.vue'
import { useCountdown } from '../../../_shared/timing'
import { keyToAnswer, scoreSymbolSearch, type Answer, type SearchItem } from './generator'

const props = defineProps<{ items: SearchItem[]; practice?: boolean; timeLimitSec?: number }>()
const emit = defineEmits<{ done: [rawScore: number, maxScore: number] }>()

const { t } = useI18n()
const base = 'subtests.wisc-v.symbol-search'
const symbolName = (id: string) => t(`${base}.symbols.${id}`)

const index = ref(0)
const responses = ref<Answer[]>([])
const selected = ref<Answer | null>(null)
let finished = false

const item = computed(() => props.items[index.value]!)
const showFeedback = computed(() => props.practice && selected.value !== null)

function finish() {
  if (finished) return
  finished = true
  countdown?.stop()
  emit('done', scoreSymbolSearch(props.items, responses.value), props.items.length)
}

const countdown = props.timeLimitSec ? useCountdown(props.timeLimitSec, finish) : null

function advance() {
  selected.value = null
  if (index.value + 1 >= props.items.length) finish()
  else index.value++
}

function answer(a: Answer) {
  if (finished || selected.value !== null) return
  responses.value.push(a)
  if (props.practice) selected.value = a
  else advance()
}

function onKey(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return
  const a = keyToAnswer(event.key)
  if (!a || showFeedback.value) return
  event.preventDefault()
  answer(a)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

const buttons = computed(() =>
  (['yes', 'no'] as const).map((a) => ({
    answer: a,
    label: t(`${base}.${a}`),
    key: t(`${base}.${a}Key`),
  })),
)
</script>

<template>
  <div class="space-y-5" data-testid="symbol-search-runner" :data-item-id="item.id" :data-answer="item.answer">
    <div class="flex justify-between text-sm text-slate-500">
      <span data-testid="answered-count">{{ t(`${base}.done`, { n: responses.length }) }}</span>
      <span v-if="countdown" data-testid="time-left" aria-live="off">
        {{ t('subtest.timeLeft', { s: countdown.secondsLeft.value }) }}
      </span>
    </div>

    <div class="flex flex-wrap items-center gap-4 sm:gap-6">
      <section :aria-label="t(`${base}.targets`)" data-testid="targets">
        <h2 class="mb-1 text-sm font-semibold text-slate-600">{{ t(`${base}.targets`) }}</h2>
        <ul class="flex gap-2 rounded-lg border-2 border-slate-800 bg-slate-50 p-2">
          <li v-for="s in item.targets" :key="s" class="p-1">
            <SymbolGlyph :id="s" :size="48" :label="symbolName(s)" />
          </li>
        </ul>
      </section>
      <span class="hidden pt-6 text-2xl text-slate-400 sm:block" aria-hidden="true">|</span>
      <section :aria-label="t(`${base}.group`)" data-testid="group">
        <h2 class="mb-1 text-sm font-semibold text-slate-600">{{ t(`${base}.group`) }}</h2>
        <ul class="flex flex-wrap gap-2 rounded-lg border-2 border-dashed border-slate-300 p-2">
          <li v-for="(s, i) in item.group" :key="`${item.id}-${i}`" class="p-1">
            <SymbolGlyph :id="s" :size="48" :label="symbolName(s)" />
          </li>
        </ul>
      </section>
    </div>

    <p class="font-medium">{{ t(`${base}.question`) }}</p>
    <div class="flex gap-3" role="group" :aria-label="t(`${base}.question`)">
      <button
        v-for="b in buttons"
        :key="b.answer"
        type="button"
        :data-testid="`answer-${b.answer}`"
        :aria-keyshortcuts="b.answer === 'yes' ? 'Y J S' : 'N'"
        :aria-disabled="showFeedback ? 'true' : undefined"
        class="flex min-w-32 items-center justify-center gap-2 rounded-lg border-2 bg-white px-5 py-3 text-lg font-semibold transition hover:border-brand-600"
        :class="{
          'border-slate-300': !showFeedback || (b.answer !== item.answer && b.answer !== selected),
          'border-green-600 bg-green-50': showFeedback && b.answer === item.answer,
          'border-amber-600 bg-amber-50': showFeedback && b.answer === selected && b.answer !== item.answer,
        }"
        @click="answer(b.answer)"
      >
        <span v-if="showFeedback && b.answer === item.answer" aria-hidden="true">✓</span>
        {{ b.label }}
        <kbd class="rounded border border-slate-300 bg-slate-100 px-1.5 text-sm font-normal text-slate-600" aria-hidden="true">{{ b.key }}</kbd>
      </button>
    </div>

    <div v-if="showFeedback" class="flex flex-wrap items-center gap-4" role="status" data-testid="feedback">
      <p :class="selected === item.answer ? 'text-green-700' : 'text-slate-800'">
        {{ selected === item.answer ? t('subtest.correct') : t(`${base}.rightAnswer`, { answer: t(`${base}.${item.answer}`) }) }}
      </p>
      <UiButton data-testid="next" @click="advance">{{ t('subtest.next') }}</UiButton>
    </div>
  </div>
</template>

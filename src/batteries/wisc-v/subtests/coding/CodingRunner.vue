<script setup lang="ts">
/**
 * Runs coding items. Practice: feedback after each response, untimed.
 * Scored: advances immediately and ends at the time limit or after the last
 * item. Emits `done(rawScore, maxScore)`.
 */
import { computed, nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import UiButton from '../../../../components/UiButton.vue'
import SymbolGlyph from '../../../_shared/symbols/SymbolGlyph.vue'
import { useCountdown } from '../../../_shared/timing'
import { scoreCoding, type CodingItem } from './generator'

const props = defineProps<{
  keySymbols: string[]
  palette: string[]
  items: CodingItem[]
  practice?: boolean
  timeLimitSec?: number
}>()
const emit = defineEmits<{ done: [rawScore: number, maxScore: number] }>()

const { t } = useI18n()
const base = 'subtests.wisc-v.coding'
const symbolName = (id: string) => t(`${base}.symbols.${id}`)

const ROW = 10
const index = ref(0)
const responses = ref<string[]>([])
const selected = ref<string | null>(null)
let finished = false
const paletteEl = ref<HTMLElement | null>(null)

const item = computed(() => props.items[index.value]!)
const rowStart = computed(() => Math.floor(index.value / ROW) * ROW)
const rowItems = computed(() => props.items.slice(rowStart.value, rowStart.value + ROW))
const showFeedback = computed(() => props.practice && selected.value !== null)

function finish() {
  if (finished) return
  finished = true
  countdown?.stop()
  emit('done', scoreCoding(props.items, responses.value), props.items.length)
}

const countdown = props.timeLimitSec ? useCountdown(props.timeLimitSec, finish) : null

function advance() {
  const last = selected.value
  selected.value = null
  // After practice feedback, return keyboard focus to the palette.
  if (last) void nextTick(() => paletteEl.value?.querySelector<HTMLElement>(`[data-testid="palette-${last}"]`)?.focus())
  if (index.value + 1 >= props.items.length) finish()
  else index.value++
}

function choose(symbol: string) {
  if (finished || selected.value !== null) return
  responses.value.push(symbol)
  if (props.practice) selected.value = symbol
  else advance()
}

function moveFocus(event: KeyboardEvent) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
  if (!step || !paletteEl.value) return
  const buttons = Array.from(paletteEl.value.querySelectorAll('button'))
  const current = buttons.indexOf(document.activeElement as HTMLButtonElement)
  const next = buttons[(current + step + buttons.length) % buttons.length]
  if (next) {
    event.preventDefault()
    next.focus()
  }
}
</script>

<template>
  <div
    class="space-y-5"
    data-testid="coding-runner"
    :data-item-id="item.id"
    :data-correct-symbol="item.answer"
  >
    <div class="flex justify-between text-sm text-slate-500">
      <span data-testid="answered-count">{{ t(`${base}.done`, { n: responses.length }) }}</span>
      <span v-if="countdown" data-testid="time-left" aria-live="off">
        {{ t('subtest.timeLeft', { s: countdown.secondsLeft.value }) }}
      </span>
    </div>

    <section :aria-label="t(`${base}.key`)" data-testid="coding-key">
      <h2 class="mb-1 text-sm font-semibold text-slate-600">{{ t(`${base}.key`) }}</h2>
      <ul class="flex flex-wrap gap-1">
        <li
          v-for="(symbol, i) in keySymbols"
          :key="symbol"
          class="flex w-14 flex-col items-center rounded-md border-2 border-slate-300 bg-slate-50"
          :aria-label="t(`${base}.keyEntry`, { digit: i + 1, symbol: symbolName(symbol) })"
        >
          <span class="w-full border-b-2 border-slate-300 text-center text-lg font-bold" aria-hidden="true">{{ i + 1 }}</span>
          <span class="p-1"><SymbolGlyph :id="symbol" :size="36" /></span>
        </li>
      </ul>
    </section>

    <section :aria-label="t(`${base}.row`)">
      <ol class="flex flex-wrap gap-1" data-testid="coding-row">
        <li
          v-for="(cell, i) in rowItems"
          :key="cell.id"
          class="relative flex w-12 flex-col items-center rounded-md border-2 pb-5"
          :class="cell.id === item.id ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-600' : 'border-slate-200'"
          :aria-current="cell.id === item.id ? 'step' : undefined"
          :data-testid="cell.id === item.id ? 'coding-current' : undefined"
        >
          <span class="text-xl font-bold" :class="{ 'text-slate-400': rowStart + i < index }">{{ cell.digit }}</span>
          <span class="flex h-8 w-8 items-center justify-center border-t border-slate-300">
            <SymbolGlyph
              v-if="responses[rowStart + i]"
              :id="responses[rowStart + i]!"
              :size="26"
              :label="t(`${base}.answered`, { digit: cell.digit, symbol: symbolName(responses[rowStart + i]!) })"
            />
          </span>
          <span
            v-if="cell.id === item.id"
            class="absolute bottom-0 text-sm leading-5 font-bold text-brand-700"
            aria-hidden="true"
          >▲</span>
        </li>
      </ol>
      <p class="sr-only" aria-live="polite">{{ t(`${base}.currentDigit`, { digit: item.digit }) }}</p>
    </section>

    <div>
      <h2 class="mb-1 text-sm font-semibold text-slate-600">{{ t(`${base}.palette`) }}</h2>
      <div
        ref="paletteEl"
        role="group"
        :aria-label="t(`${base}.palette`)"
        class="flex flex-wrap gap-2"
        data-testid="coding-palette"
        @keydown="moveFocus"
      >
        <button
          v-for="symbol in palette"
          :key="symbol"
          type="button"
          :data-testid="`palette-${symbol}`"
          :aria-label="symbolName(symbol)"
          :aria-disabled="showFeedback ? 'true' : undefined"
          class="relative flex h-16 w-16 items-center justify-center rounded-lg border-2 bg-white transition hover:border-brand-600"
          :class="{
            'border-slate-300': !showFeedback || (symbol !== item.answer && symbol !== selected),
            'border-green-600 bg-green-50': showFeedback && symbol === item.answer,
            'border-amber-600 bg-amber-50': showFeedback && symbol === selected && symbol !== item.answer,
          }"
          @click="choose(symbol)"
        >
          <SymbolGlyph :id="symbol" :size="40" />
          <span
            v-if="showFeedback && symbol === item.answer"
            class="absolute -top-2 -right-2 rounded-full bg-green-700 px-1.5 text-xs font-bold text-white"
            :title="t(`${base}.rightAnswer`)"
            aria-hidden="true"
          >✓</span>
        </button>
      </div>
    </div>

    <div v-if="showFeedback" class="flex items-center gap-4" role="status" data-testid="feedback">
      <p :class="selected === item.answer ? 'text-green-700' : 'text-slate-800'">
        {{ selected === item.answer ? t('subtest.correct') : t('subtest.incorrect') }}
      </p>
      <UiButton data-testid="next" @click="advance">{{ t('subtest.next') }}</UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Runs visual puzzle items: select exactly three of six pieces with toggle
 * buttons, then confirm. Practice mode shows feedback and marks the correct
 * pieces; scored mode advances silently and applies the discontinue rule.
 * Emits `done(rawScore, maxScore)`. Styled like ChoiceItemRunner.
 */
import { computed, ref } from 'vue'
import { shouldDiscontinue } from '../../../../core/scoring'
import UiButton from '../../../../components/UiButton.vue'
import ShapeSvg from './ShapeSvg.vue'
import { PICK_COUNT, scoreSelection, type PuzzleItem } from './generator'

const props = withDefaults(defineProps<{ items: PuzzleItem[]; practice?: boolean; discontinueAfter?: number }>(), {
  practice: false,
})
const emit = defineEmits<{ done: [rawScore: number, maxScore: number] }>()
const t = 'subtests.wisc-v.visual-puzzles'

const index = ref(0)
const answers = ref<boolean[]>([])
const selected = ref<number[]>([])
const confirmed = ref(false)
const item = computed(() => props.items[index.value]!)
const lastCorrect = computed(() => answers.value[answers.value.length - 1] === true)

function toggle(i: number) {
  if (confirmed.value) return
  if (selected.value.includes(i)) selected.value = selected.value.filter((x) => x !== i)
  else if (selected.value.length < PICK_COUNT) selected.value = [...selected.value, i]
}

function advance() {
  selected.value = []
  confirmed.value = false
  if (index.value + 1 >= props.items.length || shouldDiscontinue(answers.value, props.discontinueAfter)) {
    emit('done', answers.value.filter(Boolean).length, props.items.length)
  } else {
    index.value++
  }
}

function confirm() {
  if (selected.value.length !== PICK_COUNT || confirmed.value) return
  answers.value.push(scoreSelection(item.value, selected.value) === 1)
  if (props.practice) confirmed.value = true
  else advance()
}

const isSolution = (i: number) => item.value.solution.includes(i)
</script>

<template>
  <div class="space-y-4" data-testid="puzzle-runner" :data-item-id="item.id" :data-solution="item.solution.join(',')">
    <div class="flex justify-between text-sm text-slate-500">
      <span data-testid="item-counter">{{ $t('subtest.item', { n: index + 1, total: items.length }) }}</span>
    </div>
    <div class="flex flex-col items-center gap-2" data-testid="item-stem">
      <ShapeSvg :shape="item.target" tone="target" :label="$t(`${t}.targetLabel`, { n: item.target.length })" />
      <p class="text-slate-700">{{ $t(`${t}.question`) }}</p>
    </div>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3" role="group" :aria-label="$t(`${t}.piecesGroup`)">
      <button
        v-for="(piece, i) in item.pieces"
        :key="`${item.id}-${i}`"
        type="button"
        :data-testid="`piece-${i}`"
        :aria-pressed="selected.includes(i)"
        :aria-label="$t(`${t}.pieceLabel`, { n: i + 1, cells: piece.length })"
        :disabled="confirmed || (!selected.includes(i) && selected.length >= 3)"
        class="relative flex min-h-36 flex-col items-center justify-center gap-1 rounded-lg border-2 bg-white p-3 pt-7 transition hover:border-brand-600 disabled:cursor-not-allowed"
        :class="{
          'border-slate-200': !selected.includes(i) && !(confirmed && isSolution(i)),
          'border-brand-600 bg-brand-50 ring-2 ring-brand-600': selected.includes(i) && !confirmed,
          'border-green-600 bg-green-50': confirmed && isSolution(i),
          'border-amber-400 bg-amber-50': confirmed && selected.includes(i) && !isSolution(i),
          'opacity-60': !confirmed && !selected.includes(i) && selected.length >= 3,
        }"
        @click="toggle(i)"
      >
        <span class="absolute top-1.5 left-2 text-sm font-semibold text-slate-600" aria-hidden="true">{{ i + 1 }}</span>
        <span
          v-if="selected.includes(i)"
          class="absolute top-1.5 right-2 rounded bg-brand-600 px-1.5 text-xs font-semibold text-white"
          aria-hidden="true"
        >✓ {{ $t(`${t}.selected`) }}</span>
        <ShapeSvg :shape="piece" :label="$t(`${t}.pieceLabel`, { n: i + 1, cells: piece.length })" aria-hidden="true" />
        <span v-if="confirmed && isSolution(i)" class="text-xs font-semibold text-green-800" data-testid="solution-mark">
          ✓ {{ $t(`${t}.solutionPiece`) }}
        </span>
      </button>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <p class="text-sm text-slate-600" aria-live="polite" data-testid="selected-count">
        {{ $t(`${t}.selectedCount`, { n: selected.length }) }}
      </p>
      <UiButton v-if="!confirmed" data-testid="confirm" :disabled="selected.length !== 3" @click="confirm">
        {{ $t(`${t}.confirm`) }}
      </UiButton>
    </div>
    <div v-if="confirmed" class="flex items-center gap-4" role="status" data-testid="feedback">
      <p :class="lastCorrect ? 'text-green-700' : 'text-slate-800'">
        {{ lastCorrect ? $t('subtest.correct') : $t('subtest.incorrect') }}
      </p>
      <UiButton data-testid="next" @click="advance">{{ $t('subtest.next') }}</UiButton>
    </div>
  </div>
</template>

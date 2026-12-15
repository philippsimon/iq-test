<script setup lang="ts">
import SubtestFrame from '../../../../components/subtest/SubtestFrame.vue'
import { timeLimitFromUrl } from '../../../_shared/timing'
import SymbolSearchRunner from './SymbolSearchRunner.vue'
import { generateSymbolSearch, TIME_LIMIT_SEC } from './generator'

const props = defineProps<{ seed: number }>()
defineEmits(['complete'])
const { practice, items } = generateSymbolSearch(props.seed)
// `?time=<s>` shortens the scored phase for UI tests (see _shared/timing.ts).
const timeLimit = timeLimitFromUrl(TIME_LIMIT_SEC)
</script>

<template>
  <SubtestFrame battery-id="wisc-v" subtest-id="symbol-search" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <SymbolSearchRunner :items="practice" practice @done="done" />
    </template>
    <template #test="{ finish }">
      <SymbolSearchRunner :items="items" :time-limit-sec="timeLimit" @done="finish" />
    </template>
  </SubtestFrame>
</template>

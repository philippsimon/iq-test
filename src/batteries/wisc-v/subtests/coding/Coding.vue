<script setup lang="ts">
import SubtestFrame from '../../../../components/subtest/SubtestFrame.vue'
import { timeLimitFromUrl } from '../../../_shared/timing'
import CodingRunner from './CodingRunner.vue'
import { generateCoding, TIME_LIMIT_SEC } from './generator'

const props = defineProps<{ seed: number }>()
defineEmits(['complete'])
const test = generateCoding(props.seed)
// `?time=<s>` shortens the scored phase for UI tests (see _shared/timing.ts).
const timeLimit = timeLimitFromUrl(TIME_LIMIT_SEC)
</script>

<template>
  <SubtestFrame battery-id="wisc-v" subtest-id="coding" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <CodingRunner :key-symbols="test.key" :palette="test.palette" :items="test.practice" practice @done="done" />
    </template>
    <template #test="{ finish }">
      <CodingRunner :key-symbols="test.key" :palette="test.palette" :items="test.items" :time-limit-sec="timeLimit" @done="finish" />
    </template>
  </SubtestFrame>
</template>

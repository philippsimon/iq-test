<script setup lang="ts">
import SubtestFrame from '../../../../components/subtest/SubtestFrame.vue'
import PuzzleRunner from './PuzzleRunner.vue'
import { generateItems, generatePractice } from './generator'

const props = defineProps<{ seed: number }>()
defineEmits(['complete'])
const practice = generatePractice(props.seed)
const items = generateItems(props.seed)
</script>

<template>
  <SubtestFrame battery-id="wisc-v" subtest-id="visual-puzzles" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <PuzzleRunner :items="practice" practice @done="done" />
    </template>
    <template #test="{ finish }">
      <PuzzleRunner :items="items" :discontinue-after="3" @done="finish" />
    </template>
  </SubtestFrame>
</template>

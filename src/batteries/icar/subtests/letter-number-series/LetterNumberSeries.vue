<script setup lang="ts">
import SubtestFrame from '../../../../components/subtest/SubtestFrame.vue'
import ChoiceItemRunner from '../../../../components/subtest/ChoiceItemRunner.vue'
import SeriesDisplay from './SeriesDisplay.vue'
import { generateItems, generatePractice } from './generator'

const props = defineProps<{ seed: number }>()
defineEmits(['complete'])

const practice = generatePractice(props.seed)
const items = generateItems(props.seed)
</script>

<template>
  <SubtestFrame battery-id="icar" subtest-id="letter-number-series" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <ChoiceItemRunner :items="practice" practice @done="done">
        <template #stem="{ item }"><SeriesDisplay :terms="item.stem.terms" /></template>
        <template #option="{ option }"><span class="font-mono text-2xl font-semibold">{{ option }}</span></template>
      </ChoiceItemRunner>
    </template>
    <template #test="{ finish }">
      <ChoiceItemRunner :items="items" @done="finish">
        <template #stem="{ item }"><SeriesDisplay :terms="item.stem.terms" /></template>
        <template #option="{ option }"><span class="font-mono text-2xl font-semibold">{{ option }}</span></template>
      </ChoiceItemRunner>
    </template>
  </SubtestFrame>
</template>

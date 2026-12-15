<script setup lang="ts">
import MatrixReasoningTest from '../../../_shared/matrix/MatrixReasoningTest.vue'
import type { SubtestResult } from '../../../../core/types'
import { DISCONTINUE_AFTER, generateItems, generatePractice } from './generator'

const props = defineProps<{ seed: number }>()
defineEmits<{ complete: [result: SubtestResult] }>()
const practice = generatePractice(props.seed)
const items = generateItems(props.seed)
</script>

<template>
  <MatrixReasoningTest
    battery-id="wisc-v"
    subtest-id="matrix-reasoning"
    :practice="practice"
    :items="items"
    :discontinue-after="DISCONTINUE_AFTER"
    columns="grid-cols-3 sm:grid-cols-5"
    @complete="$emit('complete', $event)"
  />
</template>

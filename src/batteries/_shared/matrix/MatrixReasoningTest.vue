<script setup lang="ts">
/**
 * Complete matrix-reasoning subtest UI, shared by both batteries. Texts come
 * from the subtest's own locale files: subtests.<battery>.<subtest>.{matrixLabel,optionLabel}.
 */
import { useI18n } from 'vue-i18n'
import SubtestFrame from '../../../components/subtest/SubtestFrame.vue'
import ChoiceItemRunner from '../../../components/subtest/ChoiceItemRunner.vue'
import MatrixBoard from './MatrixBoard.vue'
import MatrixFigure from './MatrixFigure.vue'
import type { MatrixItem } from './generator'
import type { SubtestResult } from '../../../core/types'

const props = defineProps<{
  batteryId: string
  subtestId: string
  practice: MatrixItem[]
  items: MatrixItem[]
  discontinueAfter?: number
  columns: string
}>()
defineEmits<{ complete: [result: SubtestResult] }>()
const { t } = useI18n()
const base = `subtests.${props.batteryId}.${props.subtestId}`
const matrixLabel = (item: MatrixItem) => t(`${base}.matrixLabel`, { size: item.stem.size })
const optionLabel = (index: number) => t(`${base}.optionLabel`, { n: index + 1 })
</script>

<template>
  <SubtestFrame :battery-id="batteryId" :subtest-id="subtestId" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <ChoiceItemRunner :items="practice" practice :columns="columns" @done="done">
        <template #stem="{ item }"><MatrixBoard :stem="item.stem" :label="matrixLabel(item)" /></template>
        <template #option="{ option, index }"><MatrixFigure :figure="option" :label="optionLabel(index)" /></template>
      </ChoiceItemRunner>
    </template>
    <template #test="{ finish }">
      <ChoiceItemRunner :items="items" :discontinue-after="discontinueAfter" :columns="columns" @done="finish">
        <template #stem="{ item }"><MatrixBoard :stem="item.stem" :label="matrixLabel(item)" /></template>
        <template #option="{ option, index }"><MatrixFigure :figure="option" :label="optionLabel(index)" /></template>
      </ChoiceItemRunner>
    </template>
  </SubtestFrame>
</template>

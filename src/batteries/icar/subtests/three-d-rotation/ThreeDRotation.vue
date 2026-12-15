<script setup lang="ts">
import SubtestFrame from '../../../../components/subtest/SubtestFrame.vue'
import ChoiceItemRunner from '../../../../components/subtest/ChoiceItemRunner.vue'
import CubeSvg from './CubeSvg.vue'
import { generateItems, generatePractice } from './generator'

const props = defineProps<{ seed: number }>()
defineEmits(['complete'])
const practice = generatePractice(props.seed)
const items = generateItems(props.seed)
const t = 'subtests.icar.three-d-rotation'
</script>

<template>
  <SubtestFrame battery-id="icar" subtest-id="three-d-rotation" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <ChoiceItemRunner :items="practice" practice @done="done">
        <template #stem="{ item }">
          <div class="flex flex-col items-center gap-2">
            <CubeSvg :view="item.stem" :label="$t(`${t}.targetLabel`)" :size="210" />
            <p class="text-slate-700">{{ $t(`${t}.question`) }}</p>
          </div>
        </template>
        <template #option="{ option, index }">
          <CubeSvg :view="option" :label="$t(`${t}.optionLabel`, { n: index + 1 })" :size="150" />
        </template>
      </ChoiceItemRunner>
    </template>
    <template #test="{ finish }">
      <ChoiceItemRunner :items="items" @done="finish">
        <template #stem="{ item }">
          <div class="flex flex-col items-center gap-2">
            <CubeSvg :view="item.stem" :label="$t(`${t}.targetLabel`)" :size="210" />
            <p class="text-slate-700">{{ $t(`${t}.question`) }}</p>
          </div>
        </template>
        <template #option="{ option, index }">
          <CubeSvg :view="option" :label="$t(`${t}.optionLabel`, { n: index + 1 })" :size="150" />
        </template>
      </ChoiceItemRunner>
    </template>
  </SubtestFrame>
</template>

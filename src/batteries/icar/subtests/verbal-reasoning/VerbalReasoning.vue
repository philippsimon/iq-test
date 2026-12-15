<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SubtestFrame from '../../../../components/subtest/SubtestFrame.vue'
import ChoiceItemRunner from '../../../../components/subtest/ChoiceItemRunner.vue'
import { generateItems, generatePractice } from './generator'

const props = defineProps<{ seed: number }>()
defineEmits(['complete'])

// The item bank is chosen once from the language active when the subtest
// opens; a later language switch does not change the items of this run.
const { locale } = useI18n()
const bankLocale = locale.value
const practice = generatePractice(props.seed, bankLocale)
const items = generateItems(props.seed, bankLocale)
</script>

<template>
  <SubtestFrame battery-id="icar" subtest-id="verbal-reasoning" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <ChoiceItemRunner :items="practice" practice columns="grid-cols-1 sm:grid-cols-2" @done="done">
        <template #stem="{ item }">
          <p class="max-w-2xl text-lg" :lang="bankLocale" data-testid="item-text">{{ item.stem.text }}</p>
          <p class="mt-2 text-sm text-slate-500">{{ $t('subtests.icar.verbal-reasoning.prompt') }}</p>
        </template>
        <template #option="{ option }">
          <span :lang="bankLocale">{{ option }}</span>
        </template>
      </ChoiceItemRunner>
    </template>
    <template #test="{ finish }">
      <ChoiceItemRunner :items="items" columns="grid-cols-1 sm:grid-cols-2" @done="finish">
        <template #stem="{ item }">
          <p class="max-w-2xl text-lg" :lang="bankLocale" data-testid="item-text">{{ item.stem.text }}</p>
          <p class="mt-2 text-sm text-slate-500">{{ $t('subtests.icar.verbal-reasoning.prompt') }}</p>
        </template>
        <template #option="{ option }">
          <span :lang="bankLocale">{{ option }}</span>
        </template>
      </ChoiceItemRunner>
    </template>
  </SubtestFrame>
</template>

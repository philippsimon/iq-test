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
  <SubtestFrame battery-id="wisc-v" subtest-id="similarities" @complete="$emit('complete', $event)">
    <template #practice="{ done }">
      <ChoiceItemRunner :items="practice" practice columns="grid-cols-1 sm:grid-cols-2" @done="done">
        <template #stem="{ item }">
          <p class="text-slate-700">{{ $t('subtests.wisc-v.similarities.prompt') }}</p>
          <p class="mt-3 text-center text-3xl font-bold" :lang="bankLocale" data-testid="word-pair">
            {{ item.stem.words[0] }} <span class="font-normal text-slate-400">–</span> {{ item.stem.words[1] }}
          </p>
        </template>
        <template #option="{ option }">
          <span class="text-left" :lang="bankLocale">{{ option }}</span>
        </template>
      </ChoiceItemRunner>
    </template>
    <template #test="{ finish }">
      <ChoiceItemRunner :items="items" :discontinue-after="3" columns="grid-cols-1 sm:grid-cols-2" @done="finish">
        <template #stem="{ item }">
          <p class="text-slate-700">{{ $t('subtests.wisc-v.similarities.prompt') }}</p>
          <p class="mt-3 text-center text-3xl font-bold" :lang="bankLocale" data-testid="word-pair">
            {{ item.stem.words[0] }} <span class="font-normal text-slate-400">–</span> {{ item.stem.words[1] }}
          </p>
        </template>
        <template #option="{ option }">
          <span class="text-left" :lang="bankLocale">{{ option }}</span>
        </template>
      </ChoiceItemRunner>
    </template>
  </SubtestFrame>
</template>

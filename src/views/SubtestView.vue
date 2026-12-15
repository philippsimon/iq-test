<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue'
import { getSubtest } from '../batteries/registry'
import { useDisplaySettings } from '../composables/useDisplaySettings'
import { useResults } from '../composables/useResults'
import { newSeed } from '../core/rng'
import type { SubtestResult } from '../core/types'

const props = defineProps<{ batteryId: string; subtestId: string }>()
const definition = computed(() => getSubtest(props.batteryId, props.subtestId))
const component = computed(() => (definition.value ? defineAsyncComponent(definition.value.component as never) : null))
const { save } = useResults()
const { focusMode } = useDisplaySettings()

// ?seed=123 makes items reproducible for tests and screenshots.
const urlSeed = Number(new URLSearchParams(location.hash.split('?')[1] ?? '').get('seed'))
const seed = ref(Number.isFinite(urlSeed) && urlSeed > 0 ? urlSeed : newSeed())

function onComplete(result: SubtestResult) {
  save(result)
}
</script>

<template>
  <section v-if="definition && component" class="space-y-4">
    <RouterLink v-if="!focusMode" :to="`/battery/${batteryId}`" class="text-sm text-brand-700 hover:underline">
      ← {{ $t('subtest.back') }}
    </RouterLink>
    <component :is="component" :seed="seed" @complete="onComplete" />
  </section>
  <p v-else>{{ $t('subtest.notFound') }}</p>
</template>

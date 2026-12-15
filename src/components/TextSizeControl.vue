<script setup lang="ts">
import { TEXT_SIZES } from '../core/display'
import { useDisplaySettings } from '../composables/useDisplaySettings'

const { textSize, setTextSize } = useDisplaySettings()
const glyphClass = { normal: 'text-sm', large: 'text-base', xlarge: 'text-xl' } as const
</script>

<template>
  <div role="group" :aria-label="$t('display.textSize')" class="flex items-center gap-1" data-testid="text-size">
    <span class="mr-1 text-sm text-slate-700" aria-hidden="true">{{ $t('display.textSize') }}</span>
    <button
      v-for="size in TEXT_SIZES"
      :key="size"
      type="button"
      :aria-pressed="textSize === size"
      :aria-label="$t(`display.sizes.${size}`)"
      :title="$t(`display.sizes.${size}`)"
      :data-testid="`text-size-${size}`"
      class="flex h-9 w-9 items-center justify-center rounded-md border-2 font-semibold leading-none"
      :class="[
        glyphClass[size],
        textSize === size
          ? 'border-brand-600 bg-brand-600 text-white underline underline-offset-2'
          : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100',
      ]"
      @click="setTextSize(size)"
    >
      A
    </button>
  </div>
</template>

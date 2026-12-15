<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { setLocale, SUPPORTED_LOCALES, type Locale } from '../i18n'

const { locale } = useI18n()

function onChange(event: Event) {
  setLocale((event.target as HTMLSelectElement).value as Locale)
}
</script>

<template>
  <label class="flex items-center gap-2 text-slate-700">
    <span class="sr-only">{{ $t('nav.language') }}</span>
    <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </svg>
    <select
      data-testid="language-switcher"
      :value="locale"
      class="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm"
      @change="onChange"
    >
      <option v-for="l in SUPPORTED_LOCALES" :key="l" :value="l" :lang="l">{{ $t(`languages.${l}`) }}</option>
    </select>
  </label>
</template>

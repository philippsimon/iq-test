<script setup lang="ts">
import LanguageSwitcher from './LanguageSwitcher.vue'
import TextSizeControl from './TextSizeControl.vue'

const baseUrl = import.meta.env.BASE_URL
</script>

<template>
  <header class="border-b border-slate-200 bg-white">
    <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
      <RouterLink to="/" class="flex items-center gap-2 text-lg font-semibold text-slate-900">
        <img :src="`${baseUrl}favicon.svg`" alt="" class="h-7 w-7" />
        {{ $t('app.title') }}
      </RouterLink>
      <nav :aria-label="$t('app.title')" class="flex flex-wrap items-center gap-4 text-sm">
        <RouterLink to="/" class="text-slate-700 hover:text-brand-700" active-class="font-semibold text-brand-700">
          {{ $t('nav.home') }}
        </RouterLink>
        <RouterLink to="/about" class="text-slate-700 hover:text-brand-700" active-class="font-semibold text-brand-700">
          {{ $t('nav.about') }}
        </RouterLink>
        <LanguageSwitcher />
        <TextSizeControl />
      </nav>
    </div>
  </header>
</template>

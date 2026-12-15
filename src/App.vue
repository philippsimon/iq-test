<script setup lang="ts">
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import FocusBar from './components/FocusBar.vue'
import { useDisplaySettings } from './composables/useDisplaySettings'

const { focusMode } = useDisplaySettings()
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
    @click.prevent="($refs.main as HTMLElement | undefined)?.focus()"
    >{{ $t('app.skipToContent') }}</a
  >
  <div class="flex min-h-screen flex-col">
    <FocusBar v-if="focusMode" />
    <AppHeader v-else />
    <main id="main" ref="main" tabindex="-1" class="mx-auto w-full max-w-5xl flex-1 px-4 outline-none" :class="focusMode ? 'py-3' : 'py-8'">
      <RouterView />
    </main>
    <AppFooter v-if="!focusMode" />
  </div>
</template>

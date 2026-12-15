<script setup lang="ts">
/**
 * Slim top bar shown instead of the site header while a test runs
 * (distraction-free mode). Everything except the task sits behind one menu.
 */
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LanguageSwitcher from './LanguageSwitcher.vue'
import TextSizeControl from './TextSizeControl.vue'

const route = useRoute()
const open = ref(false)
const button = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()
const root = ref<HTMLElement>()

async function toggle() {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    panel.value?.querySelector<HTMLElement>('button, a')?.focus()
  }
}
function close(returnFocus = true) {
  if (!open.value) return
  open.value = false
  if (returnFocus) button.value?.focus()
}
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}
function onFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (open.value && next && root.value && !root.value.contains(next)) close(false)
}
function onPointer(event: PointerEvent) {
  if (open.value && root.value && !root.value.contains(event.target as Node)) close(false)
}
watch(() => route.fullPath, () => close(false))
onMounted(() => document.addEventListener('pointerdown', onPointer))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointer))
</script>

<template>
  <header class="bg-white" data-testid="focus-bar">
    <div ref="root" class="relative mx-auto flex max-w-5xl justify-end px-4 pt-3" @keydown="onKey" @focusout="onFocusOut">
      <button
        ref="button"
        type="button"
        class="flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
        :aria-label="$t('focus.menu')"
        :aria-expanded="open"
        aria-controls="focus-menu"
        data-testid="focus-menu-button"
        @click="toggle"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path v-if="open" d="M6 6l12 12M18 6L6 18" />
          <path v-else d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      <div
        v-show="open"
        id="focus-menu"
        ref="panel"
        class="absolute right-4 top-full z-40 mt-2 w-72 max-w-[calc(100vw-2rem)] space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-lg"
        data-testid="focus-menu"
      >
        <TextSizeControl />
        <LanguageSwitcher />
        <div class="space-y-1 border-t border-slate-200 pt-3">
          <RouterLink
            :to="`/battery/${route.params.batteryId}`"
            class="inline-flex rounded-md border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
          >
            {{ $t('focus.leave') }}
          </RouterLink>
          <p class="text-xs text-slate-600">{{ $t('focus.leaveHint') }}</p>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'primary' | 'secondary' | 'danger'; type?: 'button' | 'submit' }>(), {
  variant: 'primary',
  type: 'button',
})
</script>

<template>
  <button
    :type="type"
    class="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50"
    :class="{
      'bg-brand-600 text-white hover:bg-brand-700': variant === 'primary',
      'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100': variant === 'secondary',
      'border border-red-300 bg-white text-red-700 hover:bg-red-50': variant === 'danger',
    }"
  >
    <slot />
  </button>
</template>

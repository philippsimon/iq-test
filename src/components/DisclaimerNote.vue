<template>
  <aside
    data-testid="disclaimer"
    role="note"
    class="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
  >
    <p class="font-semibold">{{ $t('disclaimer.title') }}</p>
    <p class="mt-1">{{ $t('disclaimer.text') }}</p>
  </aside>
</template>

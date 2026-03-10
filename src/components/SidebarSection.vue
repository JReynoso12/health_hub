<template>
  <div class="space-y-1">
    <p
      v-if="!collapsed"
      class="px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted"
    >
      {{ title }}
    </p>
    <div
      v-else
      class="mb-2 flex justify-center"
    >
      <div class="h-px w-8 bg-slate-200 dark:bg-slate-700"></div>
    </div>
    <div class="space-y-0.5">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  collapsed: boolean;
}>();
</script>

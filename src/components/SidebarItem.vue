<template>
  <button
    class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] text-left transition"
    :class="active
      ? 'bg-white text-primary shadow-sm border border-primary/10 dark:bg-slate-900 dark:border-primary/30'
      : 'text-slate-600 hover:bg-white hover:text-primary dark:text-slate-300 dark:hover:bg-slate-900'"
    @click="$emit('click')"
  >
    <span
      class="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/80 text-primary shadow-sm dark:bg-slate-900/80"
    >
      <Icon :name="icon" class="h-4 w-4" />
    </span>
    <span>{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
import Icon from './Icon.vue';

defineProps<{
  label: string;
  icon: string;
  active?: boolean;
}>();

defineEmits<{
  (e: 'click'): void;
}>();
</script>

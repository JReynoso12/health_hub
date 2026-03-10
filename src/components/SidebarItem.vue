<template>
  <button
    class="group flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all"
    :class="active
      ? 'bg-primary text-white shadow-sm'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
    "
    @click="$emit('click')"
  >
    <span
      class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors"
      :class="active
        ? 'bg-white/20'
        : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-slate-700'
      "
    >
      <Icon :name="icon" class="h-4 w-4" />
    </span>
    <span
      v-if="!collapsed"
      class="truncate transition-opacity"
      :class="{ 'opacity-0': collapsed }"
    >
      {{ label }}
    </span>
    
    <!-- Tooltip for collapsed state -->
    <div
      v-if="collapsed"
      class="absolute left-full ml-2 hidden rounded-md bg-slate-800 px-2 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:block group-hover:opacity-100 dark:bg-slate-700"
    >
      {{ label }}
    </div>
  </button>
</template>

<script setup lang="ts">
import Icon from './Icon.vue';

defineProps<{
  label: string;
  icon: string;
  active?: boolean;
  collapsed?: boolean;
}>();

defineEmits<{
  (e: 'click'): void;
}>();
</script>

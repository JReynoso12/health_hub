<template>
  <div
    class="card group relative flex flex-col justify-between overflow-hidden p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
  >
    <!-- Background gradient on hover -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 opacity-0 transition-opacity group-hover:opacity-100"></div>

    <div class="relative flex items-center justify-between gap-3">
      <div class="flex-1">
        <p class="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-text-muted">
          {{ label }}
        </p>
        <p class="flex items-baseline gap-1">
          <span
            class="font-heading text-2xl font-semibold text-slate-900 transition-colors group-hover:text-primary dark:text-slate-50"
          >
            {{ animatedValue }}
          </span>
          <span v-if="unit" class="text-xs text-text-muted">{{ unit }}</span>
        </p>
      </div>
      <div
        class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-hover:shadow-md"
      >
        <slot name="icon" />
      </div>
    </div>

    <div class="relative mt-3 flex items-center justify-between text-xs">
      <p class="flex items-center gap-1.5 text-text-muted">
        <span
          class="inline-flex h-5 items-center rounded-full px-2 text-[11px] font-medium"
          :class="getTrendClass(trend)"
        >
          <svg
            v-if="isPositiveTrend"
            xmlns="http://www.w3.org/2000/svg"
            class="mr-0.5 h-3 w-3"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path fill-rule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="mr-0.5 h-3 w-3"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path fill-rule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clip-rule="evenodd" />
          </svg>
          {{ formatTrend(trend) }}
        </span>
        <span class="text-[11px]">{{ helper }}</span>
      </p>
      <p class="text-[11px] text-text-muted">
        {{ sublabel }}
      </p>
    </div>

    <!-- Mini sparkline visualization -->
    <div class="absolute bottom-0 left-0 right-0 h-1 bg-slate-100 dark:bg-slate-800">
      <div
        class="h-full bg-primary/30 transition-all duration-500"
        :style="{ width: sparklineWidth + '%' }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const props = defineProps<{
  label: string;
  value: string | number;
  unit?: string;
  trend: string | number;
  helper: string;
  sublabel: string;
}>();

const animatedValue = ref(props.value);

// Animate value changes
watch(() => props.value, (newVal, oldVal) => {
  if (typeof newVal === 'number' && typeof oldVal === 'number') {
    const duration = 500;
    const start = oldVal;
    const end = newVal;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      animatedValue.value = Math.round((start + (end - start) * easeProgress) * 10) / 10;

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  } else {
    animatedValue.value = newVal;
  }
}, { immediate: true });

const isPositiveTrend = computed(() => {
  const trendNum = parseFloat(String(props.trend));
  // For mood and energy, positive is good
  // For stress, negative trend is good (stress going down)
  if (props.label.toLowerCase().includes('stress')) {
    return trendNum < 0;
  }
  return trendNum > 0;
});

const getTrendClass = (trend: string | number) => {
  const trendNum = parseFloat(String(trend));

  // For stress, negative trend is good
  if (props.label.toLowerCase().includes('stress')) {
    if (trendNum < 0) return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
    if (trendNum > 0) return 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400';
    return 'bg-slate-100 text-slate-600 dark:bg-slate-800';
  }

  // For mood, energy, sleep - positive trend is good
  if (trendNum > 0) return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
  if (trendNum < 0) return 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400';
  return 'bg-slate-100 text-slate-600 dark:bg-slate-800';
};

const formatTrend = (trend: string | number) => {
  const num = parseFloat(String(trend));
  if (num > 0) return `+${num}`;
  return String(num);
};

// Generate a pseudo-random sparkline width based on the value
const sparklineWidth = computed(() => {
  const val = parseFloat(String(props.value).split(' ')[0]);
  if (isNaN(val)) return 50;
  return Math.min(Math.max(val * 10, 20), 90);
});
</script>

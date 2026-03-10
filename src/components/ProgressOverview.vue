<template>
  <div class="card h-full p-5">
    <div class="mb-4 flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          Progress overview
        </p>
        <p class="mt-1 text-sm text-slate-700 dark:text-slate-100">
          Your monthly wellness journey
        </p>
      </div>
      <select
        v-model="timeRange"
        class="rounded-lg border border-slate-200/80 bg-slate-50/80 px-2 py-1 text-xs text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        <option value="month">This month</option>
        <option value="quarter">This quarter</option>
        <option value="year">This year</option>
      </select>
    </div>

    <div class="space-y-4 text-sm">
      <div v-for="metric in metrics" :key="metric.label">
        <div class="mb-1.5 flex items-center justify-between text-xs">
          <div class="flex items-center gap-2">
            <p class="font-medium text-slate-700 dark:text-slate-100">
              {{ metric.label }}
            </p>
            <button
              @click="showInfo(metric.label)"
              class="text-slate-400 hover:text-slate-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>
          <div class="flex items-center gap-2">
            <p class="font-semibold text-slate-900 dark:text-slate-50">
              {{ metric.value }}%
            </p>
            <span class="text-[10px] text-text-muted">/ {{ metric.target }}%</span>
          </div>
        </div>

        <!-- Progress bar -->
        <div class="relative h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <!-- Target marker -->
          <div
            class="absolute top-0 bottom-0 w-0.5 bg-slate-300 dark:bg-slate-600"
            :style="{ left: metric.target + '%' }"
          ></div>
          <!-- Actual progress -->
          <div
            class="h-full rounded-full transition-all duration-700 ease-out"
            :class="getProgressColor(metric.value, metric.target)"
            :style="{ width: metric.value + '%' }"
          ></div>
        </div>

        <p class="mt-1.5 text-[11px] text-text-muted">
          {{ metric.helper }}
        </p>

        <!-- Mini trend indicator -->
        <div v-if="metric.trend" class="mt-1 flex items-center gap-1 text-[10px]">
          <span
            class="flex items-center gap-0.5"
            :class="metric.trend > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'"
          >
            <svg v-if="metric.trend > 0" xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l2.293-2.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
            {{ Math.abs(metric.trend) }}% from last {{ timeRange }}
          </span>
        </div>
      </div>
    </div>

    <!-- Achievement card -->
    <div class="mt-5 rounded-xl bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-3 dark:from-primary/20 dark:via-secondary/10">
      <div class="flex items-start gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm dark:bg-slate-800">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="flex-1">
          <p class="font-medium text-slate-800 dark:text-slate-100">
            Gentle achievement
          </p>
          <p class="mt-0.5 text-[11px] leading-relaxed text-text-muted">
            You've completed <span class="font-semibold text-primary">{{ overallProgress }}%</span> of your
            {{ timeRange === 'month' ? 'monthly' : timeRange === 'quarter' ? 'quarterly' : 'yearly' }} mental health plan.
            Progress, not perfection.
          </p>
          <div class="mt-2 flex items-center gap-2">
            <button class="text-[11px] text-primary hover:underline">
              View detailed report
            </button>
            <span class="text-slate-300">|</span>
            <button class="text-[11px] text-primary hover:underline">
              Set new goals
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Badges -->
    <div class="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
      <p class="mb-2 text-[11px] font-medium text-slate-700 dark:text-slate-200">Recent badges</p>
      <div class="flex gap-2">
        <div
          v-for="badge in earnedBadges"
          :key="badge.id"
          class="flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 dark:bg-amber-900/30"
          :title="badge.description"
        >
          <span class="text-sm">{{ badge.icon }}</span>
          <span class="text-[10px] font-medium text-amber-800 dark:text-amber-300">{{ badge.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface Metric {
  label: string;
  value: number;
  target: number;
  helper: string;
  trend?: number;
}

interface Badge {
  id: number;
  name: string;
  icon: string;
  description: string;
}

const props = defineProps<{
  metrics: Metric[];
}>();

const timeRange = ref('month');

const overallProgress = computed(() => {
  if (props.metrics.length === 0) return 0;
  const sum = props.metrics.reduce((acc, m) => acc + m.value, 0);
  return Math.round(sum / props.metrics.length);
});

const earnedBadges = ref<Badge[]>([
  { id: 1, name: '7-Day Streak', icon: '🔥', description: 'Meditated for 7 consecutive days' },
  { id: 2, name: 'Mood Tracker', icon: '📊', description: 'Logged mood for 30 days' },
  { id: 3, name: 'Journal Keeper', icon: '✍️', description: 'Wrote 5 journal entries' },
]);

const getProgressColor = (value: number, target: number) => {
  if (value >= target) return 'bg-gradient-to-r from-emerald-400 to-emerald-500';
  if (value >= target * 0.7) return 'bg-gradient-to-r from-primary to-primary/80';
  if (value >= target * 0.5) return 'bg-gradient-to-r from-amber-400 to-amber-500';
  return 'bg-gradient-to-r from-rose-400 to-rose-500';
};

const showInfo = (label: string) => {
  const metric = props.metrics.find(m => m.label === label);
  if (metric) {
    alert(`${metric.label}: ${metric.helper}\n\nCurrent: ${metric.value}% | Target: ${metric.target}%`);
  }
};
</script>

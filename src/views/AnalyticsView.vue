<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Insights</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Mood Analytics
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Deep insights into your emotional patterns
      </p>
    </header>

    <!-- Overview Cards -->
    <section class="grid gap-4 md:grid-cols-4">
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Average Mood</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">7.2</p>
        <p class="text-xs text-emerald-600">↑ +0.5 from last month</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Mood Variance</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-emerald-500">Low</p>
        <p class="text-xs text-text-muted">Consistent emotions</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Best Day</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">Weekend</p>
        <p class="text-xs text-text-muted">Saturday avg: 8.3</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Correlations</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-slate-700 dark:text-slate-300">Sleep +</p>
        <p class="text-xs text-text-muted">Strong correlation</p>
      </div>
    </section>

    <!-- Detailed Chart -->
    <section class="card p-5">
      <div class="mb-4 flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mood Trends</p>
          <p class="text-sm text-slate-700 dark:text-slate-100">30-day mood history with insights</p>
        </div>
        <select class="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900">
          <option>Last 30 days</option>
          <option>Last 3 months</option>
          <option>Last 6 months</option>
        </select>
      </div>
      <MoodTrendChart :mood-data="moodHistory" />
    </section>

    <!-- Patterns -->
    <section class="grid gap-4 md:grid-cols-2">
      <div class="card p-4">
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mood by Day of Week</p>
        <div class="space-y-2">
          <div v-for="day in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']" :key="day" class="flex items-center gap-3">
            <span class="w-8 text-xs text-text-muted">{{ day }}</span>
            <div class="flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                class="h-4 rounded-full bg-primary"
                :style="{ width: [6.5, 6.8, 6.2, 6.5, 7.2, 8.3, 8.1][['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(day)] * 10 + '%' }"
              ></div>
            </div>
            <span class="w-6 text-xs">{{ [6.5, 6.8, 6.2, 6.5, 7.2, 8.3, 8.1][['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(day)] }}</span>
          </div>
        </div>
      </div>

      <div class="card p-4">
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mood Distribution</p>
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-sm text-slate-700 dark:text-slate-100">Excellent (9-10)</span>
            <span class="font-medium text-emerald-600">{{ Math.round(moodHistory.filter(h => h.value >= 9).length / moodHistory.length * 100) }}%</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-slate-700 dark:text-slate-100">Good (7-8)</span>
            <span class="font-medium text-primary">{{ Math.round(moodHistory.filter(h => h.value >= 7 && h.value < 9).length / moodHistory.length * 100) }}%</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-slate-700 dark:text-slate-100">Fair (5-6)</span>
            <span class="font-medium text-amber-500">{{ Math.round(moodHistory.filter(h => h.value >= 5 && h.value < 7).length / moodHistory.length * 100) }}%</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-slate-700 dark:text-slate-100">Low (1-4)</span>
            <span class="font-medium text-rose-500">{{ Math.round(moodHistory.filter(h => h.value < 5).length / moodHistory.length * 100) }}%</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import MoodTrendChart from '../components/MoodTrendChart.vue';

defineProps<{
  moodHistory: any[];
  metrics: any[];
}>();
</script>

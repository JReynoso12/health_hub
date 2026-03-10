<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mental Health Tools</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Mood Tracker
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Track your emotional well-being over time
      </p>
    </header>

    <!-- Mood Overview Cards -->
    <section class="grid gap-4 md:grid-cols-4">
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Current Mood</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ currentMood }}/10</p>
        <p class="mt-1 text-xs text-text-muted">{{ getMoodLabel(currentMood) }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">7-Day Average</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-emerald-500">{{ weeklyAverage }}</p>
        <p class="mt-1 text-xs text-text-muted">out of 10</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Best Day</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ bestDay }}</p>
        <p class="mt-1 text-xs text-text-muted">this month</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Total Entries</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-slate-700 dark:text-slate-300">{{ moodHistory.length }}</p>
        <p class="mt-1 text-xs text-text-muted">days tracked</p>
      </div>
    </section>

    <!-- Detailed Chart -->
    <section class="card p-5">
      <div class="mb-4 flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mood History</p>
          <p class="mt-1 text-sm text-slate-700 dark:text-slate-100">Your emotional journey over time</p>
        </div>
        <button
          @click="$emit('logMood')"
          class="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-primary/90"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" />
          </svg>
          Log mood
        </button>
      </div>
      <MoodTrendChart :mood-data="moodHistory" />
    </section>

    <!-- Mood Entries List -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mood Entries</p>
      <div class="space-y-3">
        <div
          v-for="entry in [...moodHistory].reverse().slice(0, 10)"
          :key="entry.date"
          class="flex items-center gap-4 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
        >
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-heading font-semibold"
            :class="getMoodColor(entry.value)"
          >
            {{ entry.value }}
          </div>
          <div class="flex-1">
            <p class="text-sm font-medium text-slate-800 dark:text-slate-100">{{ formatDate(entry.date) }}</p>
            <p v-if="entry.note" class="text-xs text-text-muted">{{ entry.note }}</p>
          </div>
          <span class="text-xs text-text-muted">{{ entry.value >= 7 ? '😊' : entry.value >= 5 ? '😐' : '😔' }}</span>
        </div>
      </div>
    </section>

    <!-- Mood Insights -->
    <section class="grid gap-4 md:grid-cols-3">
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="font-medium text-slate-800 dark:text-slate-100">Good Days</p>
        <p class="mt-1 text-xs text-text-muted">{{ goodDays }} days with mood 7 or higher</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="font-medium text-slate-800 dark:text-slate-100">Challenging Days</p>
        <p class="mt-1 text-xs text-text-muted">{{ challengingDays }} days with mood below 5</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="font-medium text-slate-800 dark:text-slate-100">Trend</p>
        <p class="mt-1 text-xs text-text-muted">{{ trendDirection }} over last 7 days</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import MoodTrendChart from '../components/MoodTrendChart.vue';

const props = defineProps<{
  moodHistory: any[];
  currentMood: number;
}>();

defineEmits<{
  (e: 'logMood'): void;
}>();

const weeklyAverage = computed(() => {
  const last7 = props.moodHistory.slice(-7);
  const avg = last7.reduce((sum, e) => sum + e.value, 0) / last7.length;
  return avg.toFixed(1);
});

const bestDay = computed(() => {
  const max = Math.max(...props.moodHistory.map(e => e.value));
  return max + '/10';
});

const goodDays = computed(() => props.moodHistory.filter(e => e.value >= 7).length);
const challengingDays = computed(() => props.moodHistory.filter(e => e.value < 5).length);

const trendDirection = computed(() => {
  const last7 = props.moodHistory.slice(-7);
  const first = last7[0]?.value || 0;
  const last = last7[last7.length - 1]?.value || 0;
  if (last > first) return 'Improving 📈';
  if (last < first) return 'Declining 📉';
  return 'Stable ➡️';
});

const getMoodLabel = (value: number) => {
  if (value >= 8) return 'Great';
  if (value >= 6) return 'Good';
  if (value >= 4) return 'Okay';
  return 'Low';
};

const getMoodColor = (value: number) => {
  if (value >= 8) return 'bg-emerald-500 text-white';
  if (value >= 6) return 'bg-primary text-white';
  if (value >= 4) return 'bg-amber-400 text-white';
  return 'bg-rose-400 text-white';
};

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
};
</script>

<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Insights</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Progress Reports
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Track your wellness journey over time
      </p>
    </header>

    <!-- Report Types -->
    <section class="grid gap-4 md:grid-cols-3">
      <div class="card p-4">
        <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="font-medium text-slate-800 dark:text-slate-100">Weekly Report</p>
        <p class="text-xs text-text-muted">Last 7 days summary</p>
        <button class="mt-3 text-xs text-primary hover:underline">Download PDF</button>
      </div>
      <div class="card p-4">
        <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="font-medium text-slate-800 dark:text-slate-100">Monthly Report</p>
        <p class="text-xs text-text-muted">Comprehensive monthly analysis</p>
        <button class="mt-3 text-xs text-primary hover:underline">Download PDF</button>
      </div>
      <div class="card p-4">
        <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
          </svg>
        </div>
        <p class="font-medium text-slate-800 dark:text-slate-100">Therapy Summary</p>
        <p class="text-xs text-text-muted">Session progress report</p>
        <button class="mt-3 text-xs text-primary hover:underline">Download PDF</button>
      </div>
    </section>

    <!-- Achievements -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Your Achievements</p>
      <div class="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        <div
          v-for="achievement in achievements"
          :key="achievement.id"
          class="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
        >
          <span class="text-2xl">{{ achievement.icon }}</span>
          <div>
            <p class="text-sm font-medium text-slate-800 dark:text-slate-100">{{ achievement.name }}</p>
            <p class="text-xs text-text-muted">{{ achievement.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Progress Metrics -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Wellness Metrics Over Time</p>
      <ProgressOverview :metrics="metrics" />
    </section>
  </div>
</template>

<script setup lang="ts">
import ProgressOverview from '../components/ProgressOverview.vue';

defineProps<{
  metrics: any[];
  achievements: any[];
}>();
</script>

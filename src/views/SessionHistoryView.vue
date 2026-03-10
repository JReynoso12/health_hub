<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Therapy</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Session History
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Review your past therapy sessions and notes
      </p>
    </header>

    <!-- Session Stats -->
    <section class="grid gap-4 md:grid-cols-4">
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Total Sessions</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ sessions.length }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">This Year</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-emerald-500">{{ sessions.length }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Total Hours</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ totalHours }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Avg Rating</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-amber-500">{{ averageRating }} ★</p>
      </div>
    </section>

    <!-- Session List -->
    <section class="card p-5">
      <div class="mb-4 flex items-center justify-between">
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Past Sessions</p>
        <select class="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900">
          <option>All time</option>
          <option>Last 3 months</option>
          <option>Last 6 months</option>
        </select>
      </div>

      <div class="space-y-4">
        <div
          v-for="session in sessions"
          :key="session.id"
          class="rounded-xl border border-slate-100 p-4 dark:border-slate-800"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1">
              <div class="flex items-center gap-2">
                <p class="font-medium text-slate-800 dark:text-slate-100">{{ session.therapist }}</p>
                <span class="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">{{ session.type }}</span>
              </div>
              <div class="mt-1 flex items-center gap-3 text-xs text-text-muted">
                <span>{{ session.date }}</span>
                <span>·</span>
                <span>{{ session.time }}</span>
                <span>·</span>
                <span>{{ session.duration }}</span>
              </div>
              <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{{ session.notes }}</p>
            </div>
            <div class="flex items-center gap-1">
              <span v-for="i in session.rating" :key="i" class="text-amber-400">★</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  sessions: any[];
}>();

const totalHours = computed(() => {
  return Math.round(props.sessions.length * 50 / 60 * 10) / 10;
});

const averageRating = computed(() => {
  const avg = props.sessions.reduce((sum, s) => sum + s.rating, 0) / props.sessions.length;
  return avg.toFixed(1);
});
</script>

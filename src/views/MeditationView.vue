<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mental Health Tools</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Meditation
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Find peace through guided mindfulness practice
      </p>
    </header>

    <!-- Meditation Stats -->
    <section class="grid gap-4 md:grid-cols-4">
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Current Streak</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ meditationStreak.days }}</p>
        <p class="text-xs text-text-muted">days</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Total Minutes</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-emerald-500">{{ meditationStreak.totalMinutes }}</p>
        <p class="text-xs text-text-muted">all time</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Sessions</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ Math.floor(meditationStreak.totalMinutes / 10) }}</p>
        <p class="text-xs text-text-muted">completed</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Last Session</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-slate-700 dark:text-slate-300">{{ meditationStreak.lastSession }}</p>
      </div>
    </section>

    <!-- Quick Start -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Quick Start</p>
      <div class="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        <button
          v-for="duration in [5, 10, 15, 20]"
          :key="duration"
          @click="$emit('startSession')"
          class="flex flex-col items-center gap-2 rounded-xl border-2 border-slate-100 p-4 transition hover:border-primary hover:bg-primary/5 dark:border-slate-800"
        >
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
            </svg>
          </div>
          <span class="font-heading text-lg font-semibold">{{ duration }} min</span>
          <span class="text-xs text-text-muted">Mindfulness</span>
        </button>
      </div>
    </section>

    <!-- Meditation Types -->
    <section class="grid gap-4 md:grid-cols-2">
      <div class="card p-4">
        <div class="flex items-start gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zM7 13a5 5 0 019.99 0H7z" clip-rule="evenodd" />
            </svg>
          </div>
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Breathing Exercise</p>
            <p class="text-xs text-text-muted">4-7-8 breathing technique for relaxation</p>
          </div>
        </div>
      </div>
      <div class="card p-4">
        <div class="flex items-start gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
            </svg>
          </div>
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Loving Kindness</p>
            <p class="text-xs text-text-muted">Cultivate compassion for self and others</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  meditationStreak: {
    days: number;
    totalMinutes: number;
    lastSession: string;
  };
}>();

defineEmits<{
  (e: 'startSession'): void;
}>();
</script>

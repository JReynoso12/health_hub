<template>
  <div class="space-y-5">
    <header class="flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mental Health Tools</p>
        <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Journal
        </h1>
        <p class="mt-0.5 text-xs text-text-muted">
          Your personal space for reflection and growth
        </p>
      </div>
      <button
        @click="$emit('newEntry')"
        class="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" />
        </svg>
        New Entry
      </button>
    </header>

    <!-- Journal Stats -->
    <section class="grid gap-4 md:grid-cols-4">
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Total Entries</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ entries.length }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">This Month</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-emerald-500">{{ thisMonthEntries }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Current Streak</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">3 days</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Word Count</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-slate-700 dark:text-slate-300">{{ totalWords }}</p>
      </div>
    </section>

    <!-- All Journal Entries -->
    <section class="card p-5">
      <div class="mb-4 flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">All Journal Entries</p>
          <p class="mt-1 text-sm text-slate-700 dark:text-slate-100">{{ entries.length }} entries total</p>
        </div>
        <div class="flex items-center gap-2">
          <select class="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900">
            <option>All entries</option>
            <option>This month</option>
            <option>Last month</option>
          </select>
        </div>
      </div>

      <div class="space-y-4">
        <article
          v-for="entry in entries"
          :key="entry.id"
          class="group rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1">
              <div class="flex items-center gap-2">
                <span class="text-xs font-medium text-text-muted">{{ entry.date }}</span>
                <span
                  v-if="entry.moodTag"
                  class="rounded-full px-2 py-0.5 text-[10px]"
                  :class="getMoodTagClass(entry.moodTag)"
                >
                  {{ entry.moodTag }}
                </span>
              </div>
              <p class="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-100">
                {{ entry.content }}
              </p>
            </div>
            <div class="flex gap-1 opacity-0 transition group-hover:opacity-100">
              <button class="rounded-full p-1.5 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </button>
              <button
                @click="$emit('deleteEntry', entry.id)"
                class="rounded-full p-1.5 text-slate-400 hover:bg-rose-100 hover:text-rose-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  entries: any[];
}>();

defineEmits<{
  (e: 'newEntry'): void;
  (e: 'deleteEntry', id: number): void;
}>();

const thisMonthEntries = computed(() => props.entries.length); // Simplified
const totalWords = computed(() => props.entries.reduce((sum, e) => sum + e.content.split(' ').length, 0));

const getMoodTagClass = (tag: string) => {
  const classes: Record<string, string> = {
    'Grateful': 'bg-emerald-100 text-emerald-700',
    'Hopeful': 'bg-primary/10 text-primary',
    'Calm': 'bg-secondary/20 text-teal-700',
    'Anxious': 'bg-amber-100 text-amber-700',
    'Stressed': 'bg-rose-100 text-rose-700',
  };
  return classes[tag] || 'bg-slate-100 text-slate-700';
};
</script>

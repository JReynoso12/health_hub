<template>
  <div class="card h-full p-5">
    <div class="mb-3 flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          Activity timeline
        </p>
        <p class="mt-1 text-sm text-slate-700 dark:text-slate-100">
          Your recent wellness journey
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select
          v-model="filterType"
          class="rounded-lg border border-slate-200/80 bg-slate-50/80 px-2 py-1 text-xs text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="all">All activities</option>
          <option value="mood">Mood</option>
          <option value="journal">Journal</option>
          <option value="meditation">Meditation</option>
          <option value="therapy">Therapy</option>
        </select>
      </div>
    </div>

    <div class="max-h-[320px] overflow-y-auto pr-1">
      <ol class="relative mt-2 space-y-4 border-l border-slate-200 pl-4 text-sm dark:border-slate-700">
        <li
          v-for="item in filteredActivities"
          :key="item.id"
          class="group"
        >
          <div
            class="absolute -left-[9px] mt-1 h-4 w-4 rounded-full border-2 border-white shadow-sm dark:border-slate-950"
            :class="getActivityColor(item.type)"
          ></div>
          <div class="rounded-lg p-2 transition hover:bg-slate-50 dark:hover:bg-slate-900/50">
            <div class="flex items-start justify-between gap-3">
              <div class="flex-1">
                <p class="font-medium text-slate-800 dark:text-slate-100">
                  {{ item.title }}
                </p>
                <p class="mt-0.5 text-xs text-text-muted">
                  {{ item.description }}
                </p>
              </div>
              <span class="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-text-muted dark:bg-slate-800">
                {{ item.time }}
              </span>
            </div>

            <!-- Action buttons based on type -->
            <div class="mt-2 flex items-center gap-2">
              <button
                v-if="item.type === 'journal'"
                class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-primary transition hover:bg-primary/10"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                </svg>
                View entry
              </button>
              <button
                v-if="item.type === 'mood'"
                class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-primary transition hover:bg-primary/10"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                See trend
              </button>
              <button
                v-if="item.type === 'therapy'"
                class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-primary transition hover:bg-primary/10"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd" />
                </svg>
                Session notes
              </button>
            </div>
          </div>
        </li>
      </ol>
    </div>

    <!-- Empty state -->
    <div v-if="filteredActivities.length === 0" class="py-8 text-center">
      <div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p class="text-sm text-text-muted">No activities found for this filter.</p>
    </div>

    <!-- Load more -->
    <div v-if="filteredActivities.length > 0" class="mt-3 text-center">
      <button class="text-xs text-primary hover:underline">
        Load more history
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface Activity {
  id: number;
  title: string;
  description: string;
  time: string;
  type: 'mood' | 'journal' | 'meditation' | 'therapy' | 'goal' | 'other';
}

const props = defineProps<{
  activities: Activity[];
}>();

const filterType = ref('all');

const filteredActivities = computed(() => {
  if (filterType.value === 'all') return props.activities;
  return props.activities.filter(a => a.type === filterType.value);
});

const getActivityColor = (type: string) => {
  const colors: Record<string, string> = {
    mood: 'bg-primary',
    journal: 'bg-secondary',
    meditation: 'bg-emerald-400',
    therapy: 'bg-purple-400',
    goal: 'bg-amber-400',
    other: 'bg-slate-400',
  };
  return colors[type] || 'bg-slate-400';
};
</script>

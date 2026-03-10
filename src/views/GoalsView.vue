<template>
  <div class="space-y-5">
    <header class="flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Self Development</p>
        <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Goal Setting
        </h1>
        <p class="mt-0.5 text-xs text-text-muted">
          Set and track meaningful goals for your wellbeing
        </p>
      </div>
      <button
        @click="$emit('addGoal')"
        class="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" />
        </svg>
        Add Goal
      </button>
    </header>

    <!-- Goals Stats -->
    <section class="grid gap-4 md:grid-cols-3">
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Active Goals</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ goals.length }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Completed</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-emerald-500">{{ completedGoals }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-text-muted">Overall Progress</p>
        <p class="mt-1 font-heading text-3xl font-semibold text-primary">{{ overallProgress }}%</p>
      </div>
    </section>

    <!-- Goals List -->
    <section class="space-y-3">
      <div
        v-for="goal in goals"
        :key="goal.id"
        class="card p-4"
      >
        <div class="flex items-center justify-between">
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <p class="font-medium text-slate-800 dark:text-slate-100">{{ goal.title }}</p>
              <span v-if="goal.current === goal.target" class="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700">Completed!</span>
            </div>
            <p class="text-xs text-text-muted">Target: {{ goal.target }} {{ goal.unit }} · Deadline: {{ goal.deadline }}</p>
          </div>
          <div class="text-right">
            <p class="font-heading text-xl font-semibold text-slate-900 dark:text-slate-50">{{ Math.round((goal.current / goal.target) * 100) }}%</p>
          </div>
        </div>

        <!-- Progress Bar -->
        <div class="mt-3">
          <div class="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              class="h-full rounded-full bg-primary transition-all"
              :style="{ width: (goal.current / goal.target) * 100 + '%' }"
            ></div>
          </div>
        </div>

        <!-- Actions -->
        <div class="mt-3 flex items-center justify-between">
          <span class="text-xs text-text-muted">{{ goal.current }} / {{ goal.target }} {{ goal.unit }}</span>
          <div class="flex gap-2">
            <button
              v-if="goal.current < goal.target"
              @click="$emit('updateGoal', goal.id, 1)"
              class="rounded-lg bg-primary px-3 py-1 text-xs text-white transition hover:bg-primary/90"
            >
              +1
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  goals: any[];
}>();

defineEmits<{
  (e: 'addGoal'): void;
  (e: 'updateGoal', id: number, increment: number): void;
}>();

const completedGoals = computed(() => props.goals.filter(g => g.current >= g.target).length);
const overallProgress = computed(() => {
  const total = props.goals.reduce((sum, g) => sum + (g.current / g.target), 0);
  return Math.round((total / props.goals.length) * 100);
});
</script>

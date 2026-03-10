<template>
  <div class="space-y-5">
    <header class="flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Self Development</p>
        <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Habit Tracker
        </h1>
        <p class="mt-0.5 text-xs text-text-muted">
          Build positive habits one day at a time
        </p>
      </div>
      <button
        @click="$emit('addHabit')"
        class="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" />
        </svg>
        Add Habit
      </button>
    </header>

    <!-- Habits Grid -->
    <section class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="habit in habits"
        :key="habit.id"
        class="card p-4"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-full"
              :class="habit.completed ? `bg-${habit.color}-100 text-${habit.color}-600` : 'bg-slate-100 text-slate-400'"
            >
              <svg v-if="habit.completed" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              <span v-else class="h-5 w-5"></span>
            </div>
            <div>
              <p class="font-medium text-slate-800 dark:text-slate-100">{{ habit.name }}</p>
              <p class="text-xs text-text-muted">{{ habit.streak }} day streak</p>
            </div>
          </div>
          <button
            @click="toggleHabit(habit.id)"
            class="h-6 w-6 rounded-full border-2 transition"
            :class="habit.completed ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300 hover:border-primary'"
          >
            <svg v-if="habit.completed" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>

        <!-- Mini calendar -->
        <div class="mt-3 flex gap-1">
          <div
            v-for="i in 7"
            :key="i"
            class="h-6 flex-1 rounded-md"
            :class="i <= habit.streak ? `bg-${habit.color}-400` : 'bg-slate-100'"
          ></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  habits: any[];
}>();

defineEmits<{
  (e: 'addHabit'): void;
}>();

const toggleHabit = (id: number) => {
  const habit = props.habits.find(h => h.id === id);
  if (habit) {
    habit.completed = !habit.completed;
    if (habit.completed) {
      habit.streak += 1;
    } else {
      habit.streak = Math.max(0, habit.streak - 1);
    }
  }
};
</script>

<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Mental Health Tools</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Breathing Exercises
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Regulate your nervous system through controlled breathing
      </p>
    </header>

    <!-- Breathing Exercise Selector -->
    <section class="grid gap-4 md:grid-cols-3">
      <button
        v-for="exercise in breathingExercises"
        :key="exercise.id"
        @click="activeExercise = exercise"
        class="card p-4 text-left transition hover:shadow-lg"
        :class="{ 'ring-2 ring-primary': activeExercise?.id === exercise.id }"
      >
        <div class="mb-3 flex h-12 w-12 items-center justify-center rounded-full" :class="exercise.bgColor">
          <span class="text-2xl">{{ exercise.icon }}</span>
        </div>
        <p class="font-medium text-slate-800 dark:text-slate-100">{{ exercise.name }}</p>
        <p class="mt-1 text-xs text-text-muted">{{ exercise.description }}</p>
        <div class="mt-3 flex items-center gap-2 text-xs text-primary">
          <span>{{ exercise.pattern }}</span>
          <span>·</span>
          <span>{{ exercise.duration }} min</span>
        </div>
      </button>
    </section>

    <!-- Active Breathing Guide -->
    <section v-if="activeExercise" class="card p-6 text-center">
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">{{ activeExercise.name }}</p>
      <h2 class="mt-2 font-heading text-xl font-semibold text-slate-900 dark:text-slate-100">
        {{ isBreathing ? 'Breathing...' : 'Ready to start?' }}
      </h2>

      <!-- Animated Breathing Circle -->
      <div class="my-8 flex justify-center">
        <div
          class="flex h-48 w-48 items-center justify-center rounded-full bg-primary/10 transition-all duration-[4000ms]"
          :class="{ 'scale-125 bg-primary/20': breathPhase === 'inhale', 'scale-75': breathPhase === 'exhale' }"
        >
          <div class="text-center">
            <p class="font-heading text-4xl font-semibold text-primary">{{ breathPhase }}</p>
            <p class="text-sm text-text-muted">{{ breathCount }}s</p>
          </div>
        </div>
      </div>

      <div class="flex justify-center gap-3">
        <button
          v-if="!isBreathing"
          @click="startBreathing"
          class="rounded-full bg-primary px-6 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
        >
          Start Exercise
        </button>
        <button
          v-else
          @click="stopBreathing"
          class="rounded-full border border-slate-200 px-6 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
        >
          Stop
        </button>
      </div>
    </section>

    <!-- Benefits Section -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Benefits of Breathing Exercises</p>
      <div class="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <span class="text-sm text-slate-700 dark:text-slate-100">Reduces stress</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <span class="text-sm text-slate-700 dark:text-slate-100">Lowers heart rate</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <span class="text-sm text-slate-700 dark:text-slate-100">Improves focus</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <span class="text-sm text-slate-700 dark:text-slate-100">Better sleep</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const breathingExercises = [
  {
    id: 1,
    name: '4-7-8 Relaxing Breath',
    description: 'Inhale for 4, hold for 7, exhale for 8. Perfect for anxiety relief.',
    pattern: '4-7-8',
    duration: 3,
    icon: '🌬️',
    bgColor: 'bg-sky-100',
  },
  {
    id: 2,
    name: 'Box Breathing',
    description: 'Equal counts for inhale, hold, exhale, and hold. Great for focus.',
    pattern: '4-4-4-4',
    duration: 5,
    icon: '📦',
    bgColor: 'bg-purple-100',
  },
  {
    id: 3,
    name: 'Coherent Breathing',
    description: 'Breathe at 5 breaths per minute. Balances the nervous system.',
    pattern: '5-5',
    duration: 10,
    icon: '⚖️',
    bgColor: 'bg-emerald-100',
  },
];

const activeExercise = ref(breathingExercises[0]);
const isBreathing = ref(false);
const breathPhase = ref('inhale');
const breathCount = ref(4);

let breathingInterval: number | null = null;

const startBreathing = () => {
  isBreathing.value = true;
  breathPhase.value = 'inhale';
  breathCount.value = 4;

  // Simple breathing cycle simulation
  let phase = 0; // 0: inhale, 1: hold, 2: exhale
  breathingInterval = window.setInterval(() => {
    phase = (phase + 1) % 3;
    if (phase === 0) {
      breathPhase.value = 'inhale';
      breathCount.value = 4;
    } else if (phase === 1) {
      breathPhase.value = 'hold';
      breathCount.value = 7;
    } else {
      breathPhase.value = 'exhale';
      breathCount.value = 8;
    }
  }, 4000);
};

const stopBreathing = () => {
  isBreathing.value = false;
  if (breathingInterval) {
    clearInterval(breathingInterval);
    breathingInterval = null;
  }
};
</script>

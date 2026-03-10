<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Dashboard</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Daily Check-in
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Take a moment to check in with yourself
      </p>
    </header>

    <!-- Check-in Progress -->
    <div class="card p-5">
      <div class="mb-6 flex items-center justify-between">
        <div class="flex gap-2">
          <div
            v-for="step in 3"
            :key="step"
            class="h-2 w-12 rounded-full"
            :class="currentStep >= step ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'"
          ></div>
        </div>
        <span class="text-xs text-text-muted">Step {{ currentStep }} of 3</span>
      </div>

      <!-- Step 1: Mood -->
      <div v-if="currentStep === 1">
        <p class="mb-4 text-center text-lg font-medium text-slate-800 dark:text-slate-100">How are you feeling right now?</p>
        <div class="mb-6 flex justify-center gap-4">
          <button
            v-for="mood in moods"
            :key="mood.value"
            @click="selectedMood = mood.value"
            class="flex flex-col items-center gap-2 rounded-xl p-4 transition"
            :class="selectedMood === mood.value ? 'bg-primary/10 ring-2 ring-primary' : 'hover:bg-slate-50 dark:hover:bg-slate-800'"
          >
            <span class="text-3xl">{{ mood.emoji }}</span>
            <span class="text-xs font-medium">{{ mood.label }}</span>
          </button>
        </div>
      </div>

      <!-- Step 2: Energy -->
      <div v-else-if="currentStep === 2">
        <p class="mb-4 text-center text-lg font-medium text-slate-800 dark:text-slate-100">How is your energy level?</p>
        <div class="mb-6 flex justify-center gap-4">
          <button
            v-for="energy in energies"
            :key="energy.value"
            @click="selectedEnergy = energy.value"
            class="flex flex-col items-center gap-2 rounded-xl p-4 transition"
            :class="selectedEnergy === energy.value ? 'bg-primary/10 ring-2 ring-primary' : 'hover:bg-slate-50 dark:hover:bg-slate-800'"
          >
            <span class="text-3xl">{{ energy.emoji }}</span>
            <span class="text-xs font-medium">{{ energy.label }}</span>
          </button>
        </div>
      </div>

      <!-- Step 3: Note -->
      <div v-else>
        <p class="mb-4 text-center text-lg font-medium text-slate-800 dark:text-slate-100">Anything on your mind? (Optional)</p>
        <textarea
          v-model="checkinNote"
          rows="4"
          class="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-slate-900"
          placeholder="How has your day been? What's contributing to how you feel?"
        ></textarea>
      </div>

      <!-- Navigation -->
      <div class="mt-6 flex justify-between">
        <button
          v-if="currentStep > 1"
          @click="currentStep--"
          class="rounded-full border border-slate-200 px-6 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
        >
          Back
        </button>
        <button v-else class="invisible"></button>

        <button
          v-if="currentStep < 3"
          @click="currentStep++"
          class="rounded-full bg-primary px-6 py-2 text-sm font-medium text-white transition hover:bg-primary/90"
          :disabled="currentStep === 1 && !selectedMood || currentStep === 2 && !selectedEnergy"
          :class="{ 'opacity-50 cursor-not-allowed': currentStep === 1 && !selectedMood || currentStep === 2 && !selectedEnergy }"
        >
          Continue
        </button>
        <button
          v-else
          @click="completeCheckin"
          class="rounded-full bg-primary px-6 py-2 text-sm font-medium text-white transition hover:bg-primary/90"
        >
          Complete Check-in
        </button>
      </div>
    </div>

    <!-- Tips -->
    <section class="grid gap-4 md:grid-cols-2">
      <div class="card p-4">
        <div class="flex items-start gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Why check in daily?</p>
            <p class="text-xs text-text-muted">Daily check-ins help you track patterns and improve self-awareness.</p>
          </div>
        </div>
      </div>
      <div class="card p-4">
        <div class="flex items-start gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Your streak</p>
            <p class="text-xs text-text-muted">You've checked in 5 days in a row! Keep it up.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const currentStep = ref(1);
const selectedMood = ref<number | null>(null);
const selectedEnergy = ref<number | null>(null);
const checkinNote = ref('');

const moods = [
  { value: 1, emoji: '😢', label: 'Very Low' },
  { value: 3, emoji: '😔', label: 'Low' },
  { value: 5, emoji: '😐', label: 'Okay' },
  { value: 7, emoji: '🙂', label: 'Good' },
  { value: 9, emoji: '😊', label: 'Great' },
];

const energies = [
  { value: 1, emoji: '😴', label: 'Exhausted' },
  { value: 3, emoji: '😪', label: 'Tired' },
  { value: 5, emoji: '😐', label: 'Neutral' },
  { value: 7, emoji: '⚡', label: 'Energetic' },
  { value: 9, emoji: '🔥', label: 'Very Energetic' },
];

const emit = defineEmits<{
  (e: 'completeCheckin', data: any): void;
}>();

const completeCheckin = () => {
  emit('completeCheckin', {
    mood: selectedMood.value,
    energy: selectedEnergy.value,
    note: checkinNote.value,
  });
  // Reset
  currentStep.value = 1;
  selectedMood.value = null;
  selectedEnergy.value = null;
  checkinNote.value = '';
};
</script>

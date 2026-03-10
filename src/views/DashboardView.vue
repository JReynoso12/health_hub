<template>
  <div class="space-y-5">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          Dashboard
        </p>
        <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Welcome back, Alex
        </h1>
        <p class="mt-0.5 text-xs text-text-muted">
          {{ currentDate }}
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 text-xs">
        <button
          class="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md"
          @click="$emit('openMoodModal')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM7 8.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm8 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM6.5 12a.75.75 0 0 0 0 1.5 3.5 3.5 0 0 0 7 0A.75.75 0 0 0 13 12H6.5z" />
          </svg>
          Log mood
        </button>
        <button
          class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          @click="$emit('openJournalModal')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M4.75 3A1.75 1.75 0 0 0 3 4.75v10.5C3 16.99 4.01 18 5.25 18H15a1 1 0 0 0 1-1V4.75A1.75 1.75 0 0 0 14.25 3H4.75zM6 6.25A.75.75 0 0 1 6.75 5.5h4.5a.75.75 0 0 1 0 1.5h-4.5A.75.75 0 0 1 6 6.25zM6.75 8.5a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5h-2.5z" />
          </svg>
          Journal
        </button>
        <button
          class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          @click="$emit('openBookingModal')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6 2a.75.75 0 0 1 .75.75V4h6.5V2.75a.75.75 0 0 1 1.5 0V4H16A2 2 0 0 1 18 6v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h.25V2.75A.75.75 0 0 1 6 2z" />
          </svg>
          Book session
        </button>
      </div>
    </header>

    <!-- Stats Row -->
    <section class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Mood today"
        :value="`${currentMood} / 10`"
        :trend="moodTrend > 0 ? `+${moodTrend}` : moodTrend"
        unit=""
        :helper="moodTrend > 0 ? 'Brighter than yesterday.' : 'Steady and gentle.'"
        :sublabel="moodLabel"
      >
        <template #icon>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM7 8.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm8 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM6.5 12a.75.75 0 0 0 0 1.5 3.5 3.5 0 0 0 7 0A.75.75 0 0 0 13 12H6.5z" />
          </svg>
        </template>
      </StatCard>
      <StatCard
        label="Stress level"
        :value="`${currentStress} / 10`"
        :trend="stressTrend < 0 ? `${stressTrend}` : `+${stressTrend}`"
        unit=""
        :helper="stressTrend < 0 ? 'Lower than yesterday. Lovely.' : 'Stay mindful.'"
        sublabel="Calm nervous system"
      >
        <template #icon>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M6 12c1.5-2 3.5-3 6-3s4.5 1 6 3" stroke-width="1.8" stroke-linecap="round" />
            <path d="M4 16h16" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </template>
      </StatCard>
      <StatCard
        label="Sleep last night"
        :value="lastNightSleep"
        unit="hrs"
        :trend="sleepTrend > 0 ? `+${sleepTrend}` : sleepTrend.toString()"
        :helper="sleepTrend > 0 ? 'Restorative rest.' : 'Aim for more tonight.'"
        sublabel="Sleep hygiene improving"
      >
        <template #icon>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M6 4c0 6 4 10 10 10-1.5 3-4 5-7 5A8 8 0 0 1 6 4z" stroke-width="1.8" />
          </svg>
        </template>
      </StatCard>
      <StatCard
        label="Energy level"
        :value="`${currentEnergy} / 10`"
        :trend="energyTrend > 0 ? `+${energyTrend}` : energyTrend"
        unit=""
        :helper="energyTrend > 0 ? 'Balanced and sustainable.' : 'Rest when needed.'"
        sublabel="You're pacing yourself well"
      >
        <template #icon>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M13 2L5 14h6l-1 8 8-12h-6z" stroke-width="1.8" stroke-linejoin="round" />
          </svg>
        </template>
      </StatCard>
    </section>

    <!-- Mood Chart + Journal -->
    <section class="grid gap-4 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <MoodTrendChart :mood-data="moodHistory" />
      </div>
      <div>
        <JournalCard :entries="journalEntries" @saved="$emit('journalSaved', $event)" />
      </div>
    </section>

    <!-- Self Care Widgets -->
    <SelfCareWidgets
      :upcoming-session="upcomingSession"
      :meditation-streak="meditationStreak"
      :self-care-reminders="selfCareReminders"
      @start-meditation="$emit('openMeditationModal')"
      @set-reminder="$emit('setReminder')"
    />

    <!-- Activity Timeline + Progress -->
    <section class="grid gap-4 lg:grid-cols-5">
      <div class="lg:col-span-3">
        <ActivityTimeline :activities="recentActivities" />
      </div>
      <div class="lg:col-span-2">
        <ProgressOverview :metrics="progressMetrics" />
      </div>
    </section>

    <!-- Journal Entries List -->
    <section v-if="journalEntries.length > 0" class="card p-5">
      <div class="mb-4 flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Recent Journal Entries</p>
          <p class="mt-1 text-sm text-slate-700 dark:text-slate-100">Your recent reflections</p>
        </div>
        <button
          @click="$emit('showAllEntries')"
          class="text-xs text-primary hover:underline"
        >
          {{ showAllEntries ? 'Show less' : 'View all' }}
        </button>
      </div>
      <div class="space-y-3">
        <div
          v-for="entry in displayedEntries"
          :key="entry.id"
          class="rounded-xl border border-slate-100 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-900/50"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex-1">
              <p class="text-sm text-slate-700 dark:text-slate-100 line-clamp-2">{{ entry.content }}</p>
              <div class="mt-2 flex items-center gap-2">
                <span class="text-[11px] text-text-muted">{{ entry.date }}</span>
                <span
                  v-if="entry.moodTag"
                  class="rounded-full px-2 py-0.5 text-[10px]"
                  :class="getMoodTagClass(entry.moodTag)"
                >
                  {{ entry.moodTag }}
                </span>
              </div>
            </div>
            <button
              @click="$emit('deleteEntry', entry.id)"
              class="rounded-full p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Meditation Section -->
    <section v-if="meditationActive" class="card p-5">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Meditation Session</p>
          <p class="mt-1 text-sm text-slate-700 dark:text-slate-100">
            Take a moment to breathe and center yourself
          </p>
        </div>
        <div class="flex items-center gap-4">
          <div class="text-center">
            <p class="font-heading text-3xl font-semibold text-primary">{{ Math.ceil(meditationTime) }}</p>
            <p class="text-[11px] text-text-muted">minutes</p>
          </div>
          <div class="flex gap-2">
            <button
              @click="isMeditationPaused ? $emit('resumeMeditation') : $emit('pauseMeditation')"
              class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-sm transition hover:bg-primary/90"
            >
              <svg v-if="isMeditationPaused" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9.555 7.168A1 1 0 0 0 8 8v4a1 1 0 0 0 1.555.832l3-2a1 1 0 0 0 0-1.664l-3-2z" clip-rule="evenodd" />
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM7 8a1 1 0 0 1 2 0v4a1 1 0 1 1-2 0V8zm5-1a1 1 0 0 0-1 1v4a1 1 0 1 0 2 0V8a1 1 0 0 0-1-1z" clip-rule="evenodd" />
              </svg>
            </button>
            <button
              @click="$emit('stopMeditation')"
              class="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600 transition hover:bg-rose-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM8 7a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1H8z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import StatCard from '../components/StatCard.vue';
import MoodTrendChart from '../components/MoodTrendChart.vue';
import JournalCard from '../components/JournalCard.vue';
import SelfCareWidgets from '../components/SelfCareWidgets.vue';
import ActivityTimeline from '../components/ActivityTimeline.vue';
import ProgressOverview from '../components/ProgressOverview.vue';

const props = defineProps<{
  currentDate: string;
  currentMood: number;
  moodTrend: number;
  moodLabel: string;
  currentStress: number;
  stressTrend: number;
  lastNightSleep: number;
  sleepTrend: number;
  currentEnergy: number;
  energyTrend: number;
  moodHistory: any[];
  journalEntries: any[];
  upcomingSession: any;
  meditationStreak: any;
  selfCareReminders: any[];
  recentActivities: any[];
  progressMetrics: any[];
  showAllEntries: boolean;
  displayedEntries: any[];
  meditationActive: boolean;
  meditationTime: number;
  isMeditationPaused: boolean;
}>();

defineEmits<{
  (e: 'openMoodModal'): void;
  (e: 'openJournalModal'): void;
  (e: 'openBookingModal'): void;
  (e: 'openMeditationModal'): void;
  (e: 'journalSaved', value: string): void;
  (e: 'setReminder'): void;
  (e: 'deleteEntry', id: number): void;
  (e: 'showAllEntries'): void;
  (e: 'pauseMeditation'): void;
  (e: 'resumeMeditation'): void;
  (e: 'stopMeditation'): void;
}>();

const getMoodTagClass = (tag: string) => {
  const classes: Record<string, string> = {
    'Grateful': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
    'Hopeful': 'bg-primary/10 text-primary dark:bg-primary/20',
    'Calm': 'bg-secondary/20 text-teal-700 dark:bg-secondary/30 dark:text-teal-300',
    'Content': 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    'Anxious': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    'Stressed': 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
    'Tired': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    'Excited': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
  };
  return classes[tag] || 'bg-slate-100 text-slate-700';
};
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

<template>
  <div class="grid gap-4 md:grid-cols-3">
    <!-- Self-care Reminder Card -->
    <div class="card group relative overflow-hidden p-4">
      <div class="absolute -right-8 -top-10 h-24 w-24 rounded-full bg-secondary/25 blur-3xl"></div>
      <div class="relative">
        <div class="mb-3 flex items-center justify-between">
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
            Self-care reminder
          </p>
          <span class="rounded-full bg-secondary/20 px-2 py-0.5 text-[10px] text-teal-700 dark:text-teal-300">
            {{ pendingReminders }} pending
          </span>
        </div>

        <div class="space-y-2">
          <div
            v-for="reminder in reminders.slice(0, 2)"
            :key="reminder.id"
            class="flex items-start gap-2 rounded-lg p-2"
            :class="reminder.completed ? 'bg-emerald-50/50 dark:bg-emerald-900/10' : 'bg-slate-50 dark:bg-slate-900/50'"
          >
            <button
              @click="toggleReminder(reminder.id)"
              class="mt-0.5 flex h-4 w-4 items-center justify-center rounded border transition"
              :class="reminder.completed ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 hover:border-primary dark:border-slate-600'"
            >
              <svg v-if="reminder.completed" xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10a.75.75 0 0 1-1.127.05l-4-4.5a.75.75 0 1 1 1.12-1L8.08 13.1l7.43-9.278a.75.75 0 0 1 1.052-.143z" clip-rule="evenodd" />
              </svg>
            </button>
            <p
              class="flex-1 text-xs leading-relaxed"
              :class="reminder.completed ? 'text-emerald-700 line-through dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'"
            >
              {{ reminder.text }}
            </p>
          </div>
        </div>

        <div class="mt-3 flex items-center justify-between">
          <button
            @click="showAllReminders = !showAllReminders"
            class="text-[11px] text-primary hover:underline"
          >
            {{ showAllReminders ? 'Show less' : 'View all' }}
          </button>
          <button
            @click="$emit('setReminder')"
            class="inline-flex items-center gap-1 rounded-full bg-secondary/80 px-3 py-1.5 text-[11px] font-medium text-emerald-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-secondary dark:bg-secondary/90"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5z" />
            </svg>
            Add new
          </button>
        </div>

        <!-- Expanded reminders -->
        <div v-if="showAllReminders" class="mt-2 space-y-2 border-t border-slate-100 pt-2 dark:border-slate-800">
          <div
            v-for="reminder in reminders.slice(2)"
            :key="reminder.id"
            class="flex items-start gap-2 rounded-lg p-2"
            :class="reminder.completed ? 'bg-emerald-50/50 dark:bg-emerald-900/10' : 'bg-slate-50 dark:bg-slate-900/50'"
          >
            <button
              @click="toggleReminder(reminder.id)"
              class="mt-0.5 flex h-4 w-4 items-center justify-center rounded border transition"
              :class="reminder.completed ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 hover:border-primary dark:border-slate-600'"
            >
              <svg v-if="reminder.completed" xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10a.75.75 0 0 1-1.127.05l-4-4.5a.75.75 0 1 1 1.12-1L8.08 13.1l7.43-9.278a.75.75 0 0 1 1.052-.143z" clip-rule="evenodd" />
              </svg>
            </button>
            <p
              class="flex-1 text-xs leading-relaxed"
              :class="reminder.completed ? 'text-emerald-700 line-through dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'"
            >
              {{ reminder.text }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Upcoming Session Card -->
    <div class="card p-4">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          Upcoming session
        </p>
        <span
          class="rounded-full px-2 py-0.5 text-[10px]"
          :class="isToday(upcomingSession.date) ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30' : 'bg-slate-100 text-text-muted'"
        >
          {{ isToday(upcomingSession.date) ? 'Today' : upcomingSession.date }}
        </span>
      </div>

      <div class="flex items-start gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0zm-6-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-2 4a5 5 0 0 0-4.546 2.916A5.986 5.986 0 0 0 10 16a5.986 5.986 0 0 0 4.546-2.084A5 5 0 0 0 10 11z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="flex-1">
          <p class="font-medium text-slate-800 dark:text-slate-100">
            With {{ upcomingSession.therapist }}
          </p>
          <p class="mt-0.5 text-xs text-text-muted">
            {{ upcomingSession.type }} · {{ upcomingSession.format }}
          </p>
          <p class="mt-1 flex items-center gap-1 text-xs text-amber-600 dark:text-amber-300">
            <span class="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            {{ upcomingSession.timeUntil }}
          </p>
        </div>
      </div>

      <div class="mt-3 flex gap-2">
        <button class="flex-1 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-primary/90">
          Join Session
        </button>
        <button class="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300">
          Reschedule
        </button>
      </div>
    </div>

    <!-- Meditation Streak Card -->
    <div class="card p-4">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          Meditation streak
        </p>
        <div class="flex items-center gap-1 text-emerald-600 dark:text-emerald-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
          </svg>
          <span class="text-[11px] font-medium">Calm streak</span>
        </div>
      </div>

      <div class="flex items-end justify-between gap-2">
        <div>
          <div class="flex items-baseline gap-1">
            <span class="font-heading text-4xl font-semibold text-slate-900 dark:text-slate-50">
              {{ meditationStreak.days }}
            </span>
            <span class="text-sm text-text-muted">days</span>
          </div>
          <p class="mt-1 text-xs text-text-muted">
            You've created a gentle, consistent habit.
          </p>
          <div class="mt-2 flex items-center gap-2 text-[11px] text-text-muted">
            <span>{{ meditationStreak.totalMinutes }} total minutes</span>
            <span>·</span>
            <span>{{ meditationStreak.lastSession }}</span>
          </div>
        </div>

        <div class="flex flex-col items-end gap-2">
          <div class="flex gap-0.5">
            <div
              v-for="i in 7"
              :key="i"
              class="h-6 w-2 rounded-full"
              :class="i <= meditationStreak.days ? 'bg-emerald-400' : 'bg-slate-200 dark:bg-slate-700'"
            ></div>
          </div>
          <button
            @click="$emit('startMeditation')"
            class="rounded-full bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-slate-50 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
          >
            Start session
          </button>
        </div>
      </div>

      <!-- Streak calendar mini -->
      <div class="mt-3 grid grid-cols-7 gap-1 border-t border-slate-100 pt-3 dark:border-slate-800">
        <div
          v-for="(day, i) in last7Days"
          :key="i"
          class="aspect-square rounded-md"
          :class="day.completed ? 'bg-emerald-400' : 'bg-slate-100 dark:bg-slate-800'"
          :title="day.date"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface Session {
  therapist: string;
  type: string;
  format: string;
  date: string;
  time: string;
  timeUntil: string;
}

interface Streak {
  days: number;
  totalMinutes: number;
  lastSession: string;
}

interface Reminder {
  id: number;
  text: string;
  type: string;
  completed: boolean;
}

const props = defineProps<{
  upcomingSession: Session;
  meditationStreak: Streak;
  selfCareReminders: Reminder[];
}>();

const emit = defineEmits<{
  (e: 'startMeditation'): void;
  (e: 'setReminder'): void;
}>();

const showAllReminders = ref(false);

const reminders = computed(() => props.selfCareReminders);
const pendingReminders = computed(() => reminders.value.filter(r => !r.completed).length);

const toggleReminder = (id: number) => {
  const reminder = reminders.value.find(r => r.id === id);
  if (reminder) {
    reminder.completed = !reminder.completed;
  }
};

const isToday = (dateStr: string) => dateStr.toLowerCase() === 'today';

// Generate last 7 days for the calendar view
const last7Days = computed(() => {
  const days = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    // Simulate that recent days have meditation completed
    const completed = i < props.meditationStreak.days || (i === 0 && props.meditationStreak.lastSession === 'Just now');
    days.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      completed: completed || i < 3, // Last 3 days always completed for visual
    });
  }
  return days;
});
</script>

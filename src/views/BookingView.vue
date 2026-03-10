<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Therapy</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Book Appointment
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Schedule your next therapy session
      </p>
    </header>

    <!-- Current Session Status -->
    <section v-if="upcomingSession" class="card p-5">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Upcoming Session</p>
          <p class="mt-1 font-medium text-slate-800 dark:text-slate-100">
            {{ upcomingSession.therapist }} · {{ upcomingSession.time }}
          </p>
          <p class="text-xs text-text-muted">{{ upcomingSession.type }}</p>
        </div>
        <button class="rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200">
          Reschedule
        </button>
      </div>
    </section>

    <!-- Quick Book -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Quick Book with Your Therapists</p>
      <div class="space-y-3">
        <div
          v-for="therapist in therapists"
          :key="therapist.id"
          class="flex items-center justify-between rounded-xl border border-slate-100 p-3 dark:border-slate-800"
        >
          <div class="flex items-center gap-3">
            <img :src="therapist.avatar" :alt="therapist.name" class="h-10 w-10 rounded-full" />
            <div>
              <p class="font-medium text-slate-800 dark:text-slate-100">{{ therapist.name }}</p>
              <p class="text-xs text-text-muted">{{ therapist.specialty }}</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xs text-primary">{{ therapist.nextAvailable }}</span>
            <button
              @click="$emit('book')"
              class="rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-primary/90"
            >
              Book
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Booking Tips -->
    <section class="grid gap-4 md:grid-cols-2">
      <div class="card p-4">
        <div class="flex items-start gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
            </svg>
          </div>
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">24-Hour Cancellation</p>
            <p class="text-xs text-text-muted">Cancel or reschedule up to 24 hours before your session at no charge.</p>
          </div>
        </div>
      </div>
      <div class="card p-4">
        <div class="flex items-start gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
          </div>
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Track Your Progress</p>
            <p class="text-xs text-text-muted">Regular sessions help build momentum in your mental health journey.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  therapists: any[];
  upcomingSession: any;
}>();

defineEmits<{
  (e: 'book'): void;
}>();
</script>

<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Account</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Profile
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Manage your personal information
      </p>
    </header>

    <!-- Profile Card -->
    <section class="card p-6">
      <div class="flex items-start gap-6">
        <img :src="user.avatar" :alt="user.name" class="h-24 w-24 rounded-full" />
        <div class="flex-1">
          <h2 class="font-heading text-xl font-semibold text-slate-900 dark:text-slate-50">{{ user.name }}</h2>
          <p class="text-primary">{{ user.title }}</p>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{{ user.bio }}</p>
          <div class="mt-3 flex items-center gap-4 text-xs text-text-muted">
            <span class="flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
              </svg>
              {{ user.location }}
            </span>
            <span class="flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
              </svg>
              Member since {{ user.memberSince }}
            </span>
          </div>
        </div>
        <button
          @click="$emit('edit')"
          class="rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
        >
          Edit Profile
        </button>
      </div>
    </section>

    <!-- Stats -->
    <section class="grid gap-4 md:grid-cols-4">
      <div class="card p-4 text-center">
        <p class="font-heading text-2xl font-semibold text-primary">{{ user.stats.sessionsCompleted }}</p>
        <p class="text-xs text-text-muted">Sessions Completed</p>
      </div>
      <div class="card p-4 text-center">
        <p class="font-heading text-2xl font-semibold text-emerald-500">{{ user.stats.journalEntries }}</p>
        <p class="text-xs text-text-muted">Journal Entries</p>
      </div>
      <div class="card p-4 text-center">
        <p class="font-heading text-2xl font-semibold text-primary">{{ user.stats.meditationMinutes }}</p>
        <p class="text-xs text-text-muted">Meditation Minutes</p>
      </div>
      <div class="card p-4 text-center">
        <p class="font-heading text-2xl font-semibold text-amber-500">{{ user.stats.streakDays }}</p>
        <p class="text-xs text-text-muted">Day Streak</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  user: any;
}>();

defineEmits<{
  (e: 'edit'): void;
}>();
</script>

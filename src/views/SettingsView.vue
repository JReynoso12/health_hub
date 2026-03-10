<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Account</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Settings
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Customize your app experience
      </p>
    </header>

    <!-- Notifications -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Notifications</p>
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Email Notifications</p>
            <p class="text-xs text-text-muted">Receive updates via email</p>
          </div>
          <button
            @click="settings.notifications.email = !settings.notifications.email"
            class="relative h-6 w-11 rounded-full transition"
            :class="settings.notifications.email ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'"
          >
            <span
              class="absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition"
              :class="settings.notifications.email ? 'translate-x-5' : 'translate-x-0'"
            ></span>
          </button>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Push Notifications</p>
            <p class="text-xs text-text-muted">Receive updates on your device</p>
          </div>
          <button
            @click="settings.notifications.push = !settings.notifications.push"
            class="relative h-6 w-11 rounded-full transition"
            :class="settings.notifications.push ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'"
          >
            <span
              class="absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition"
              :class="settings.notifications.push ? 'translate-x-5' : 'translate-x-0'"
            ></span>
          </button>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Therapy Reminders</p>
            <p class="text-xs text-text-muted">Session and homework reminders</p>
          </div>
          <button
            @click="settings.therapy.sessionReminders = !settings.therapy.sessionReminders"
            class="relative h-6 w-11 rounded-full transition"
            :class="settings.therapy.sessionReminders ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'"
          >
            <span
              class="absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition"
              :class="settings.therapy.sessionReminders ? 'translate-x-5' : 'translate-x-0'"
            ></span>
          </button>
        </div>
      </div>
    </section>

    <!-- Preferences -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Preferences</p>
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Language</p>
          </div>
          <select v-model="settings.preferences.language" class="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900">
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Timezone</p>
          </div>
          <select v-model="settings.preferences.timezone" class="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900">
            <option>Pacific Time (PT)</option>
            <option>Eastern Time (ET)</option>
            <option>Central European Time (CET)</option>
          </select>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  settings: any;
}>();

defineEmits<{
  (e: 'update', settings: any): void;
}>();
</script>

<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Account</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Privacy
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Control your data and privacy settings
      </p>
    </header>

    <!-- Privacy Settings -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Privacy Settings</p>
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Profile Visibility</p>
            <p class="text-xs text-text-muted">Who can see your profile</p>
          </div>
          <select v-model="privacySettings.profileVisibility" class="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900">
            <option value="public">Public</option>
            <option value="friends-only">Friends Only</option>
            <option value="private">Private</option>
          </select>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Share Progress</p>
            <p class="text-xs text-text-muted">Allow sharing progress with community</p>
          </div>
          <button
            @click="privacySettings.shareProgress = !privacySettings.shareProgress"
            class="relative h-6 w-11 rounded-full transition"
            :class="privacySettings.shareProgress ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'"
          >
            <span
              class="absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition"
              :class="privacySettings.shareProgress ? 'translate-x-5' : 'translate-x-0'"
            ></span>
          </button>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Anonymous Insights</p>
            <p class="text-xs text-text-muted">Contribute to anonymous research</p>
          </div>
          <button
            @click="privacySettings.anonymousInsights = !privacySettings.anonymousInsights"
            class="relative h-6 w-11 rounded-full transition"
            :class="privacySettings.anonymousInsights ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'"
          >
            <span
              class="absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition"
              :class="privacySettings.anonymousInsights ? 'translate-x-5' : 'translate-x-0'"
            ></span>
          </button>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800 dark:text-slate-100">Allow Research Use</p>
            <p class="text-xs text-text-muted">Share data for mental health research</p>
          </div>
          <button
            @click="privacySettings.allowResearch = !privacySettings.allowResearch"
            class="relative h-6 w-11 rounded-full transition"
            :class="privacySettings.allowResearch ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'"
          >
            <span
              class="absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition"
              :class="privacySettings.allowResearch ? 'translate-x-5' : 'translate-x-0'"
            ></span>
          </button>
        </div>
      </div>
    </section>

    <!-- Data Management -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Data Management</p>
      <div class="space-y-3">
        <button class="w-full rounded-lg border border-slate-200 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200">
          Download My Data
        </button>
        <button class="w-full rounded-lg border border-rose-200 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50">
          Delete Account
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  privacySettings: any;
}>();

defineEmits<{
  (e: 'update', settings: any): void;
}>();
</script>

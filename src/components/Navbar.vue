<template>
  <header
    class="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100/70 bg-white/80 px-6 py-3 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/80"
  >
    <div class="flex items-center gap-3">
      <div
        class="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-soft"
      >
        <span class="text-xl font-heading font-semibold">Ψ</span>
      </div>
      <div>
        <p class="font-heading text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Psych Mental Hub
        </p>
        <p class="text-xs text-text-muted">
          Gentle space for mental wellness
        </p>
      </div>
    </div>

    <div class="flex flex-1 items-center justify-end gap-4 pl-6">
      <div class="relative hidden max-w-md flex-1 items-center md:flex">
        <span
          class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"
            />
          </svg>
        </span>
        <input
          type="search"
          placeholder="Search tools, sessions, therapists..."
          class="w-full rounded-xl border border-slate-200/80 bg-slate-50/80 py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none ring-primary/10 transition focus:bg-white focus:ring dark:border-slate-800/80 dark:bg-slate-900/80 dark:text-slate-100"
        />
      </div>

      <button
        class="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/70 bg-white text-slate-500 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:text-slate-700 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Notifications"
      >
        <span class="relative inline-flex">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.8"
              d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 0 0-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9"
            />
          </svg>
          <span
            class="absolute -right-0.5 -top-0.5 inline-flex h-2.5 w-2.5 rounded-full border border-white bg-rose-400 dark:border-slate-900"
          ></span>
        </span>
      </button>

      <button
        @click="$emit('toggle-theme')"
        class="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/70 bg-slate-50 text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-900 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        aria-label="Toggle dark mode"
      >
        <svg
          v-if="isDark"
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            d="M17.293 13.293A8 8 0 0 1 6.707 2.707 6 6 0 1 0 17.293 13.293z"
          />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            d="M10 3a1 1 0 0 1 1 1v1.055a5.002 5.002 0 0 1 3.945 3.945H16a1 1 0 1 1 0 2h-1.055A5.002 5.002 0 0 1 11 14.945V16a1 1 0 1 1-2 0v-1.055A5.002 5.002 0 0 1 5.055 11H4a1 1 0 1 1 0-2h1.055A5.002 5.002 0 0 1 9 5.055V4a1 1 0 0 1 1-1z"
          />
        </svg>
      </button>

      <div class="relative">
        <button
          @click="open = !open"
          class="flex items-center gap-2 rounded-full border border-slate-200/70 bg-white px-2 py-1 text-sm shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
        >
          <img
            src="https://api.dicebear.com/9.x/thumbs/svg?seed=psych-user"
            alt="User avatar"
            class="h-8 w-8 rounded-full"
          />
          <div class="hidden text-left md:block">
            <p class="text-xs font-medium text-slate-900 dark:text-slate-50">
              Dr. Alex Rivers
            </p>
            <p class="text-[11px] text-text-muted">
              Clinical Psychologist
            </p>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="ml-0.5 h-3.5 w-3.5 text-slate-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.21 8.27a.75.75 0 0 1 .02-1.06z"
              clip-rule="evenodd"
            />
          </svg>
        </button>

        <div
          v-if="open"
          class="absolute right-0 mt-2 w-52 rounded-xl border border-slate-100 bg-white p-1.5 text-sm shadow-xl dark:border-slate-800 dark:bg-slate-900"
        >
          <button
            v-for="item in menuItems"
            :key="item"
            class="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span>{{ item }}</span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  isDark: boolean;
}>();

defineEmits<{
  (e: 'toggle-theme'): void;
}>();

const menuItems = ['Profile', 'Settings', 'Logout'];
const open = ref(false);
</script>


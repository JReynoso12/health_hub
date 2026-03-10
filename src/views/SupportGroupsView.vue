<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Community</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Support Groups
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Connect with others on similar mental health journeys
      </p>
    </header>

    <!-- Groups Grid -->
    <section class="grid gap-4 md:grid-cols-2">
      <div
        v-for="group in groups"
        :key="group.id"
        class="card p-5"
      >
        <div class="flex items-start justify-between">
          <div>
            <h3 class="font-medium text-slate-800 dark:text-slate-100">{{ group.name }}</h3>
            <div class="mt-1 flex items-center gap-2">
              <span class="flex h-2 w-2 rounded-full bg-emerald-400"></span>
              <span class="text-xs text-text-muted">{{ group.members }} members</span>
              <span class="text-xs text-text-muted">·</span>
              <span class="text-xs text-emerald-600">{{ group.active ? 'Active now' : '' }}</span>
            </div>
          </div>
          <button
            @click="$emit('join', group.id)"
            class="rounded-full px-4 py-1.5 text-xs font-medium transition"
            :class="group.joined ? 'border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700' : 'bg-primary text-white hover:bg-primary/90'"
          >
            {{ group.joined ? 'Leave' : 'Join' }}
          </button>
        </div>

        <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">{{ group.description }}</p>

        <div class="mt-4 flex items-center gap-2">
          <div class="flex -space-x-2">
            <div class="h-6 w-6 rounded-full bg-primary/20"></div>
            <div class="h-6 w-6 rounded-full bg-secondary/20"></div>
            <div class="h-6 w-6 rounded-full bg-accent/20"></div>
          </div>
          <span class="text-xs text-text-muted">+{{ Math.floor(group.members / 10) }} online now</span>
        </div>
      </div>
    </section>

    <!-- Create Group CTA -->
    <section class="card p-5 text-center">
      <div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" viewBox="0 0 20 20" fill="currentColor">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
        </svg>
      </div>
      <p class="font-medium text-slate-800 dark:text-slate-100">Have an idea for a new group?</p>
      <p class="mt-1 text-xs text-text-muted">Suggest a new support group topic for our community.</p>
      <button class="mt-3 rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700">
        Suggest a Group
      </button>
    </section>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  groups: any[];
}>();

defineEmits<{
  (e: 'join', groupId: number): void;
}>();
</script>

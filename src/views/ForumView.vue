<template>
  <div class="space-y-5">
    <header class="flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Community</p>
        <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Community Forum
        </h1>
        <p class="mt-0.5 text-xs text-text-muted">
          Share experiences and learn from the community
        </p>
      </div>
      <button
        @click="$emit('newTopic')"
        class="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" />
        </svg>
        New Topic
      </button>
    </header>

    <!-- Forum Topics -->
    <section class="space-y-3">
      <div
        v-for="topic in topics"
        :key="topic.id"
        class="card p-4"
      >
        <div class="flex items-start gap-4">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <span class="text-lg">💬</span>
          </div>
          <div class="flex-1">
            <h3 class="font-medium text-slate-800 transition hover:text-primary dark:text-slate-100">{{ topic.title }}</h3>
            <div class="mt-1 flex items-center gap-2 text-xs text-text-muted">
              <span>Posted by {{ topic.author }}</span>
              <span>·</span>
              <span>{{ topic.time }}</span>
            </div>
            <div class="mt-2 flex items-center gap-3">
              <span
                v-for="tag in topic.tags"
                :key="tag"
                class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600 dark:bg-slate-800"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          <div class="flex items-center gap-3 text-xs text-text-muted">
            <div class="flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd" />
              </svg>
              <span>{{ topic.replies }}</span>
            </div>
            <div class="flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
              </svg>
              <span>{{ topic.likes }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  topics: any[];
}>();

defineEmits<{
  (e: 'newTopic'): void;
}>();
</script>

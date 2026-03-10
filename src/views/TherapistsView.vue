<template>
  <div class="space-y-5">
    <header class="flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Therapy</p>
        <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Therapists Directory
        </h1>
        <p class="mt-0.5 text-xs text-text-muted">
          Find the right mental health professional for you
        </p>
      </div>
    </header>

    <!-- Search & Filter -->
    <section class="card p-4">
      <div class="flex gap-3">
        <div class="relative flex-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
          </svg>
          <input
            type="text"
            placeholder="Search by name or specialty..."
            class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary focus:bg-white dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <select class="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900">
          <option>All Specialties</option>
          <option>Anxiety</option>
          <option>Depression</option>
          <option>Trauma</option>
        </select>
      </div>
    </section>

    <!-- Therapists Grid -->
    <section class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <div
        v-for="therapist in therapists"
        :key="therapist.id"
        class="card p-5 transition hover:shadow-lg"
      >
        <div class="flex items-start gap-4">
          <img :src="therapist.avatar" :alt="therapist.name" class="h-16 w-16 rounded-full object-cover" />
          <div class="flex-1">
            <p class="font-medium text-slate-800 dark:text-slate-100">{{ therapist.name }}</p>
            <p class="text-xs text-primary">{{ therapist.specialty }}</p>
            <div class="mt-1 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span class="text-sm font-medium">{{ therapist.rating }}</span>
              <span class="text-xs text-text-muted">({{ therapist.reviews }} reviews)</span>
            </div>
          </div>
        </div>

        <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">{{ therapist.bio }}</p>

        <div class="mt-4 flex items-center justify-between">
          <div>
            <p class="text-xs text-text-muted">Next available</p>
            <p class="text-sm font-medium text-slate-800 dark:text-slate-100">{{ therapist.nextAvailable }}</p>
          </div>
          <button
            @click="$emit('book', therapist)"
            class="rounded-full bg-primary px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-primary/90"
          >
            Book Session
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  therapists: any[];
}>();

defineEmits<{
  (e: 'book', therapist: any): void;
}>();
</script>

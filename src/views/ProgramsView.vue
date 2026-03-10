<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Self Development</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Mental Programs
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Structured programs to support your mental health journey
      </p>
    </header>

    <!-- Programs Grid -->
    <section class="grid gap-4 md:grid-cols-2">
      <div
        v-for="program in programs"
        :key="program.id"
        class="card overflow-hidden"
      >
        <!-- Program Header -->
        <div
          class="h-24 bg-gradient-to-r p-4"
          :class="{
            'from-purple-500 to-indigo-500': program.image === 'anxiety',
            'from-teal-500 to-emerald-500': program.image === 'mindfulness',
            'from-sky-500 to-blue-500': program.image === 'sleep',
            'from-rose-500 to-pink-500': program.image === 'self-esteem'
          }"
        >
          <div class="flex items-center justify-between">
            <span class="rounded-full bg-white/20 px-2 py-0.5 text-[10px] text-white">{{ program.duration }}</span>
            <span v-if="program.enrolled" class="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-slate-900">Enrolled</span>
          </div>
        </div>

        <div class="p-4">
          <h3 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">{{ program.title }}</h3>
          <p class="mt-1 text-sm text-text-muted">{{ program.description }}</p>

          <!-- Progress Bar -->
          <div v-if="program.enrolled" class="mt-3">
            <div class="mb-1 flex justify-between text-xs">
              <span class="text-text-muted">Progress</span>
              <span class="font-medium text-primary">{{ program.progress }}%</span>
            </div>
            <div class="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
              <div class="h-full rounded-full bg-primary" :style="{ width: program.progress + '%' }"></div>
            </div>
          </div>

          <!-- Actions -->
          <div class="mt-4 flex gap-2">
            <button
              v-if="!program.enrolled"
              @click="$emit('enroll', program.id)"
              class="flex-1 rounded-lg bg-primary py-2 text-xs font-medium text-white transition hover:bg-primary/90"
            >
              Enroll Now
            </button>
            <button
              v-else
              class="flex-1 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
            >
              Continue
            </button>
            <button class="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-600 dark:border-slate-700">
              Details
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  programs: any[];
}>();

defineEmits<{
  (e: 'enroll', programId: number): void;
}>();
</script>

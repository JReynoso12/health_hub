<template>
  <div class="card flex h-full flex-col p-5">
    <div class="mb-3 flex items-center justify-between gap-2">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          Quick Journal
        </p>
        <p class="mt-1 text-sm text-slate-700 dark:text-slate-100">
          Capture how you're feeling in this moment.
        </p>
      </div>
      <span
        class="badge-soft bg-secondary/15 text-[11px] text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
      >
        {{ entries.length }} entries
      </span>
    </div>

    <textarea
      v-model="entry"
      rows="4"
      class="mt-2 w-full resize-none rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-sm text-slate-800 outline-none ring-primary/10 transition placeholder:text-slate-400 focus:bg-white focus:ring dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      placeholder="Write a few lines about your thoughts, emotions, or anything you'd like to unpack..."
      @keydown.ctrl.enter="save"
    />

    <div class="mt-2 flex flex-wrap gap-1">
      <button
        v-for="tag in quickTags"
        :key="tag"
        @click="toggleTag(tag)"
        class="rounded-full px-2 py-0.5 text-[10px] transition"
        :class="selectedTags.includes(tag) ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'"
      >
        {{ tag }}
      </button>
    </div>

    <div class="mt-3 flex items-center justify-between text-xs text-text-muted">
      <p>{{ entry.length }}/500 characters</p>
      <div class="flex items-center gap-2">
        <button
          v-if="entry.trim()"
          @click="entry = ''"
          class="rounded-full border border-slate-200/80 bg-white px-2.5 py-1 text-[11px] text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          Clear
        </button>
        <button
          @click="save"
          :disabled="!entry.trim()"
          class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-white shadow-sm transition"
          :class="entry.trim() ? 'bg-primary hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md' : 'bg-slate-300 cursor-not-allowed'"
        >
          <svg v-if="isSaving" class="h-3 w-3 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>{{ isSaving ? 'Saving...' : 'Save entry' }}</span>
        </button>
      </div>
    </div>

    <!-- Quick Stats -->
    <div class="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
      <div class="flex items-center justify-between text-[11px]">
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-1">
            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span class="text-text-muted">{{ positiveEntries }} positive</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="h-2 w-2 rounded-full bg-amber-400"></span>
            <span class="text-text-muted">{{ neutralEntries }} neutral</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="h-2 w-2 rounded-full bg-rose-400"></span>
            <span class="text-text-muted">{{ challengingEntries }} challenging</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface JournalEntry {
  id: number;
  content: string;
  date: string;
  moodTag?: string;
  timestamp: string;
}

const props = defineProps<{
  entries: JournalEntry[];
}>();

const emit = defineEmits<{
  (e: 'saved', value: string, tags: string[]): void;
}>();

const entry = ref('');
const selectedTags = ref<string[]>([]);
const isSaving = ref(false);

const quickTags = ['Grateful', 'Hopeful', 'Anxious', 'Calm', 'Stressed', 'Excited'];

const toggleTag = (tag: string) => {
  const index = selectedTags.value.indexOf(tag);
  if (index > -1) {
    selectedTags.value.splice(index, 1);
  } else {
    selectedTags.value.push(tag);
  }
};

const save = async () => {
  if (!entry.value.trim()) return;

  isSaving.value = true;

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));

  emit('saved', entry.value, [...selectedTags.value]);

  // Reset
  entry.value = '';
  selectedTags.value = [];
  isSaving.value = false;
};

// Entry analysis (simple keyword-based)
const positiveEntries = computed(() => {
  const positiveWords = ['grateful', 'happy', 'hopeful', 'excited', 'joy', 'love', 'wonderful', 'great', 'good', 'better', 'progress', 'breakthrough'];
  return props.entries.filter(e => positiveWords.some(word => e.content.toLowerCase().includes(word))).length;
});

const neutralEntries = computed(() => {
  return Math.max(0, props.entries.length - positiveEntries.value - challengingEntries.value);
});

const challengingEntries = computed(() => {
  const challengingWords = ['difficult', 'hard', 'struggle', 'pain', 'sad', 'angry', 'frustrated', 'stressed', 'anxious', 'worry', 'overwhelmed'];
  return props.entries.filter(e => challengingWords.some(word => e.content.toLowerCase().includes(word))).length;
});
</script>

<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="visible"
        class="fixed bottom-4 right-4 z-50 max-w-sm overflow-hidden rounded-2xl bg-slate-900 shadow-2xl dark:bg-slate-800"
        role="alert"
      >
        <!-- Progress bar -->
        <div class="h-1 w-full bg-slate-800 dark:bg-slate-700">
          <div
            class="h-full bg-primary transition-all duration-100 ease-linear"
            :style="{ width: progressWidth + '%' }"
          ></div>
        </div>

        <div class="p-4">
          <div class="flex items-start gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="flex-1">
              <p class="font-medium text-sm text-white">
                {{ title }}
              </p>
              <p class="mt-1 text-xs leading-relaxed text-slate-300">
                {{ message }}
              </p>
            </div>
            <button
              class="shrink-0 rounded-full p-1 text-slate-500 transition hover:bg-slate-800 hover:text-slate-300"
              @click="$emit('close')"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 0 1 1.414 0L10 8.586l4.293-4.293a1 1 0 1 1 1.414 1.414L11.414 10l4.293 4.293a1 1 0 0 1-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 0 1-1.414-1.414L8.586 10 4.293 5.707a1 1 0 0 1 0-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  visible: boolean;
  message: string;
  title?: string;
}>();

defineEmits<{
  (e: 'close'): void;
}>();

const DEFAULT_TITLE = 'Saved gently';
const title = computed(() => props.title || DEFAULT_TITLE);

import { computed } from 'vue';

const progressWidth = ref(100);
let progressInterval: number | null = null;

const startProgress = () => {
  progressWidth.value = 100;
  if (progressInterval) clearInterval(progressInterval);

  progressInterval = window.setInterval(() => {
    progressWidth.value -= 2; // Decrease over 5 seconds (100/2 = 50 intervals * 100ms = 5000ms)
    if (progressWidth.value <= 0) {
      if (progressInterval) clearInterval(progressInterval);
    }
  }, 100);
};

watch(() => props.visible, (newVal) => {
  if (newVal) {
    startProgress();
  } else {
    progressWidth.value = 100;
    if (progressInterval) clearInterval(progressInterval);
  }
});
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(100%) scale(0.9);
}
</style>

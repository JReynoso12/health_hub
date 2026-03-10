<template>
  <div class="card flex h-full flex-col p-5">
    <div class="mb-4 flex items-center justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          Weekly Mood Trend
        </p>
        <p class="mt-1 text-sm text-slate-700 dark:text-slate-100">
          How you've been feeling over the past {{ displayedData.length }} days
        </p>
      </div>
      <select
        v-model="range"
        class="rounded-lg border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-xs text-slate-700 outline-none ring-primary/10 transition focus:bg-white focus:ring dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        <option value="7">Last 7 days</option>
        <option value="14">Last 14 days</option>
        <option value="30">Last 30 days</option>
      </select>
    </div>

    <div class="relative mt-2 flex-1">
      <!-- Y-axis labels -->
      <div class="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-[10px] text-text-muted">
        <span>10</span>
        <span>7</span>
        <span>5</span>
        <span>3</span>
        <span>1</span>
      </div>

      <!-- Chart area -->
      <div class="ml-6 h-44">
        <svg viewBox="0 0 300 120" class="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#5B8DEF" stop-opacity="0.4" />
              <stop offset="100%" stop-color="#5B8DEF" stop-opacity="0.05" />
            </linearGradient>
          </defs>

          <!-- Grid lines -->
          <line x1="0" y1="10" x2="300" y2="10" stroke="#e2e8f0" stroke-width="0.5" stroke-dasharray="2" class="dark:stroke-slate-700" />
          <line x1="0" y1="37" x2="300" y2="37" stroke="#e2e8f0" stroke-width="0.5" stroke-dasharray="2" class="dark:stroke-slate-700" />
          <line x1="0" y1="64" x2="300" y2="64" stroke="#e2e8f0" stroke-width="0.5" stroke-dasharray="2" class="dark:stroke-slate-700" />
          <line x1="0" y1="91" x2="300" y2="91" stroke="#e2e8f0" stroke-width="0.5" stroke-dasharray="2" class="dark:stroke-slate-700" />

          <!-- Area fill -->
          <path
            v-if="areaPath"
            :d="areaPath"
            fill="url(#moodGradient)"
            stroke="none"
          />

          <!-- Line -->
          <path
            v-if="linePath"
            :d="linePath"
            fill="none"
            stroke="#5B8DEF"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <!-- Data points -->
          <g v-for="(point, index) in points" :key="index">
            <circle
              :cx="point.x"
              :cy="point.y"
              r="4"
              fill="white"
              stroke="#5B8DEF"
              stroke-width="2"
              class="dark:fill-slate-900"
            />
            <!-- Tooltip on hover -->
            <title>{{ point.label }}: {{ point.value }}/10{{ point.note ? ` - ${point.note}` : '' }}</title>
          </g>
        </svg>
      </div>

      <!-- X-axis labels -->
      <div class="ml-6 mt-2 flex justify-between text-[10px] text-text-muted">
        <span v-for="(label, i) in xAxisLabels" :key="i">{{ label }}</span>
      </div>

      <!-- Legend -->
      <div class="mt-3 flex items-center justify-between text-[11px] text-text-muted">
        <p>Mood scale from 1 (low) to 10 (bright)</p>
        <div class="flex items-center gap-2">
          <span class="inline-flex items-center gap-1">
            <span class="h-1.5 w-5 rounded-full bg-primary"></span> mood
          </span>
        </div>
      </div>
    </div>

    <!-- Stats summary -->
    <div class="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
      <div class="text-center">
        <p class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">{{ avgMood }}</p>
        <p class="text-[10px] text-text-muted">Average</p>
      </div>
      <div class="text-center">
        <p class="font-heading text-lg font-semibold text-emerald-600 dark:text-emerald-400">{{ highMood }}</p>
        <p class="text-[10px] text-text-muted">Highest</p>
      </div>
      <div class="text-center">
        <p class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">{{ displayedData.length }}</p>
        <p class="text-[10px] text-text-muted">Days tracked</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

interface MoodEntry {
  date: string;
  value: number;
  note?: string;
}

const props = defineProps<{
  moodData: MoodEntry[];
}>();

const range = ref('7');

const displayedData = computed(() => {
  const days = parseInt(range.value);
  return props.moodData.slice(-days);
});

const points = computed(() => {
  const data = displayedData.value;
  if (data.length === 0) return [];

  const width = 300;
  const height = 100;
  const padding = 20;
  const availableWidth = width - padding * 2;
  const availableHeight = height - 10;

  const stepX = data.length > 1 ? availableWidth / (data.length - 1) : 0;

  return data.map((entry, index) => {
    const x = padding + stepX * index;
    // Invert Y because SVG y=0 is at top
    const y = 10 + availableHeight - ((entry.value - 1) / 9) * availableHeight;
    return {
      x,
      y,
      value: entry.value,
      label: formatDate(entry.date),
      note: entry.note,
    };
  });
});

const linePath = computed(() => {
  if (points.value.length === 0) return '';
  return points.value
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');
});

const areaPath = computed(() => {
  if (points.value.length === 0) return '';
  const first = points.value[0];
  const last = points.value[points.value.length - 1];
  const bottomY = 110;
  return [
    `M ${first.x} ${bottomY}`,
    ...points.value.map((p) => `L ${p.x} ${p.y}`),
    `L ${last.x} ${bottomY}`,
    'Z',
  ].join(' ');
});

const xAxisLabels = computed(() => {
  const data = displayedData.value;
  if (data.length <= 7) {
    return data.map(d => formatDate(d.date, true));
  }
  // Show fewer labels for longer periods
  const step = Math.ceil(data.length / 5);
  return data.filter((_, i) => i % step === 0).map(d => formatDate(d.date, true));
});

const avgMood = computed(() => {
  if (displayedData.value.length === 0) return '0.0';
  const sum = displayedData.value.reduce((acc, d) => acc + d.value, 0);
  return (sum / displayedData.value.length).toFixed(1);
});

const highMood = computed(() => {
  if (displayedData.value.length === 0) return 0;
  return Math.max(...displayedData.value.map(d => d.value));
});

function formatDate(dateStr: string, short = false): string {
  const date = new Date(dateStr);
  if (short) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
</script>

<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Services</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Psychological Consultations
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Evidence-based talk therapy with licensed psychologists for emotional concerns
      </p>
    </header>

    <!-- Service Overview -->
    <section class="card p-5">
      <div class="flex items-start gap-4">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </div>
        <div class="flex-1">
          <h2 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">About This Service</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Our psychological consultations provide a safe, confidential space to explore your thoughts, feelings, and behaviors. 
            Using evidence-based therapeutic approaches including CBT, mindfulness-based therapy, and psychodynamic therapy, 
            our licensed psychologists help you develop coping strategies and achieve personal growth.
          </p>
        </div>
      </div>
    </section>

    <!-- Sample Therapists -->
    <section>
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Psychologists</p>
      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="psych in psychologists" :key="psych.id" class="card p-4">
          <div class="flex items-start gap-4">
            <img :src="psych.avatar" :alt="psych.name" class="h-16 w-16 rounded-full object-cover" />
            <div class="flex-1">
              <h3 class="font-medium text-slate-800 dark:text-slate-100">{{ psych.name }}</h3>
              <p class="text-xs text-primary">{{ psych.title }}</p>
              <p class="mt-1 text-xs text-text-muted">{{ psych.approach }}</p>
              <div class="mt-2 flex flex-wrap gap-1">
                <span v-for="spec in psych.specialties.slice(0, 2)" :key="spec" class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600 dark:bg-slate-800">
                  {{ spec }}
                </span>
              </div>
            </div>
          </div>
          <div class="mt-3 flex gap-2">
            <button class="flex-1 rounded-lg bg-primary py-2 text-xs font-medium text-white">Book Session</button>
            <button class="rounded-lg border border-slate-200 px-3 py-2 text-xs">View Profile</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Sample Therapy Approaches -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Therapy Approaches</p>
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div v-for="approach in approaches" :key="approach.name" class="rounded-xl border border-slate-100 p-3 dark:border-slate-800">
          <h4 class="font-medium text-slate-800 dark:text-slate-100">{{ approach.name }}</h4>
          <p class="mt-1 text-xs text-text-muted">{{ approach.description }}</p>
        </div>
      </div>
    </section>

    <!-- Sample Session Types -->
    <section class="grid gap-4 md:grid-cols-3">
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Individual Therapy</h3>
        <p class="text-xs text-text-muted">50-minute one-on-one sessions</p>
        <p class="mt-1 text-sm font-medium text-emerald-600">₱1,800</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Group Therapy</h3>
        <p class="text-xs text-text-muted">90-minute group sessions (6-8 people)</p>
        <p class="mt-1 text-sm font-medium text-primary">₱800</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Online Therapy</h3>
        <p class="text-xs text-text-muted">Video call sessions from home</p>
        <p class="mt-1 text-sm font-medium text-amber-600">₱1,500</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const psychologists = [
  {
    id: 1,
    name: 'Dr. Elena Reyes, RPsy',
    title: 'Clinical Psychologist',
    approach: 'Cognitive Behavioral Therapy (CBT)',
    specialties: ['Depression', 'Anxiety', 'Trauma', 'CBT'],
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=elena-reyes&gender=female',
  },
  {
    id: 2,
    name: 'Dr. Mark Dela Cruz, RPsy',
    title: 'Counseling Psychologist',
    approach: 'Mindfulness-Based Therapy',
    specialties: ['Stress Management', 'Life Transitions', 'Mindfulness'],
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=mark-dela-cruz&gender=male',
  },
  {
    id: 3,
    name: 'Dr. Sarah Lim, RPsy',
    title: 'Clinical Psychologist',
    approach: 'Psychodynamic Therapy',
    specialties: ['Relationship Issues', 'Self-Esteem', 'Grief'],
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=sarah-lim&gender=female',
  },
];

const approaches = [
  { name: 'CBT', description: 'Cognitive Behavioral Therapy - focuses on changing negative thought patterns' },
  { name: 'Mindfulness', description: 'Mindfulness-based approaches for stress and anxiety reduction' },
  { name: 'Psychodynamic', description: 'Explores unconscious processes and past experiences' },
  { name: 'Humanistic', description: 'Client-centered approach focusing on personal growth' },
];
</script>

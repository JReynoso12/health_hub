<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Services</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Early Intervention Program
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Targeted support for young children with developmental, behavioral, or learning concerns
      </p>
    </header>

    <!-- Program Overview -->
    <section class="card p-5">
      <div class="flex items-start gap-4">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="7" r="4" />
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <path d="M12 3v4" />
            <path d="M8 11h8" />
          </svg>
        </div>
        <div class="flex-1">
          <h2 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">About This Program</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Our Early Intervention Program provides comprehensive assessment and targeted therapeutic support 
            for children ages 0-7 showing developmental delays, behavioral concerns, or learning challenges. 
            We use play-based therapy, sensory integration, and parent coaching to support optimal development.
          </p>
        </div>
      </div>
    </section>

    <!-- Sample Specialists -->
    <section>
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Team</p>
      <div class="grid gap-4 md:grid-cols-3">
        <div v-for="specialist in specialists" :key="specialist.id" class="card p-4">
          <div class="flex items-center gap-3">
            <img :src="specialist.avatar" :alt="specialist.name" class="h-14 w-14 rounded-full" />
            <div>
              <h3 class="font-medium text-slate-800 dark:text-slate-100">{{ specialist.name }}</h3>
              <p class="text-xs text-amber-600">{{ specialist.title }}</p>
              <p class="text-xs text-text-muted">{{ specialist.credentials }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sample Areas of Support -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Areas of Support</p>
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="area in areas" :key="area" class="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 dark:bg-amber-900/10">
          <span class="flex h-2 w-2 rounded-full bg-amber-400"></span>
          <span class="text-sm text-slate-700 dark:text-slate-200">{{ area }}</span>
        </div>
      </div>
    </section>

    <!-- Sample Program Packages -->
    <section class="grid gap-4 md:grid-cols-3">
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Assessment Package</h3>
        <p class="text-xs text-text-muted">Comprehensive developmental evaluation</p>
        <ul class="mt-2 space-y-1 text-xs text-slate-600">
          <li>• Initial consultation</li>
          <li>• 3 assessment sessions</li>
          <li>• Detailed report</li>
          <li>• Parent feedback session</li>
        </ul>
        <p class="mt-2 text-sm font-medium text-amber-600">₱5,500</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">8-Session Package</h3>
        <p class="text-xs text-text-muted">Therapeutic intervention program</p>
        <ul class="mt-2 space-y-1 text-xs text-slate-600">
          <li>• 8 therapy sessions</li>
          <li>• Parent coaching</li>
          <li>• Home program guide</li>
          <li>• Progress reports</li>
        </ul>
        <p class="mt-2 text-sm font-medium text-emerald-600">₱12,000</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Parent Workshop</h3>
        <p class="text-xs text-text-muted">Group sessions for parents</p>
        <ul class="mt-2 space-y-1 text-xs text-slate-600">
          <li>• 4 workshop sessions</li>
          <li>• Parent support group</li>
          <li>• Take-home resources</li>
          <li>• Q&A with specialists</li>
        </ul>
        <p class="mt-2 text-sm font-medium text-primary">₱2,500</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const specialists = [
  {
    id: 1,
    name: 'Dr. Lisa Park, RPsy',
    title: 'Developmental Psychologist',
    credentials: 'MA, RPsy, Early Intervention Specialist',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=lisa-park&gender=female',
  },
  {
    id: 2,
    name: 'Ms. Karen Santos, OTRP',
    title: 'Occupational Therapist',
    credentials: 'BSOT, Sensory Integration Certified',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=karen-santos&gender=female',
  },
  {
    id: 3,
    name: 'Ms. Rachel Cruz, SP',
    title: 'Speech Pathologist',
    credentials: 'MA, Speech-Language Pathology',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=rachel-cruz&gender=female',
  },
];

const areas = [
  'Speech Delays', 'Language Development', 'Motor Skills',
  'Social Skills', 'Behavioral Concerns', 'Sensory Issues',
  'Autism Spectrum', 'ADHD', 'Learning Difficulties',
  'Emotional Regulation', 'Play Skills', 'School Readiness'
];
</script>

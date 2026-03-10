<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Services</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Bright Start Program
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Structured play-based program for toddlers focused on school readiness
      </p>
    </header>

    <!-- Program Overview -->
    <section class="card p-5">
      <div class="flex items-start gap-4">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="8" r="4" />
            <path d="M18 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <path d="M12 2v2" />
            <path d="M4.22 4.22l1.42 1.42" />
            <path d="M19.78 4.22l-1.42 1.42" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
          </svg>
        </div>
        <div class="flex-1">
          <h2 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">About This Program</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Bright Start is a structured play-based program designed for toddlers ages 2-4. Through fun, age-appropriate 
            activities, we help children develop essential skills including emotional regulation, social interaction, 
            communication, and early academic foundations. Our approach makes learning joyful and natural!
          </p>
        </div>
      </div>
    </section>

    <!-- Sample Program Schedule -->
    <section>
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Program Schedule</p>
      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="session in sessions" :key="session.id" class="card p-4">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="font-medium text-slate-800 dark:text-slate-100">{{ session.name }}</h3>
              <p class="mt-1 text-xs text-sky-600">Ages {{ session.ages }} · {{ session.schedule }}</p>
              <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{{ session.description }}</p>
            </div>
            <span class="rounded-full bg-sky-100 px-2 py-1 text-[10px] font-medium text-sky-700">
              {{ session.slots }} slots
            </span>
          </div>
          <div class="mt-3 flex flex-wrap gap-1">
            <span v-for="focus in session.focusAreas" :key="focus" class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600 dark:bg-slate-800">
              {{ focus }}
            </span>
          </div>
          <button class="mt-3 w-full rounded-lg bg-sky-500 py-2 text-xs font-medium text-white hover:bg-sky-600">Enroll Now</button>
        </div>
      </div>
    </section>

    <!-- Sample Skills Developed -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Skills We Develop</p>
      <div class="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        <div v-for="skill in skills" :key="skill.name" class="text-center">
          <div class="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full" :class="skill.bgColor">
            <span class="text-xl">{{ skill.emoji }}</span>
          </div>
          <h4 class="font-medium text-slate-800 dark:text-slate-100">{{ skill.name }}</h4>
          <p class="text-xs text-text-muted">{{ skill.description }}</p>
        </div>
      </div>
    </section>

    <!-- Sample Activities -->
    <section class="grid gap-4 md:grid-cols-3">
      <div class="card p-4">
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Circle Time</h3>
        <p class="text-xs text-text-muted">Songs, stories, and group interaction</p>
        <p class="mt-2 text-sm text-slate-600">Builds listening skills, attention span, and social connection through engaging group activities.</p>
      </div>
      <div class="card p-4">
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Learning Centers</h3>
        <p class="text-xs text-text-muted">Art, blocks, sensory play, and pretend</p>
        <p class="mt-2 text-sm text-slate-600">Children explore different learning areas to develop creativity, problem-solving, and fine motor skills.</p>
      </div>
      <div class="card p-4">
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Outdoor Play</h3>
        <p class="text-xs text-text-muted">Gross motor activities and nature exploration</p>
        <p class="mt-2 text-sm text-slate-600">Physical play develops coordination, strength, and appreciation for the natural world.</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const sessions = [
  {
    id: 1,
    name: 'Little Explorers',
    ages: '2-3 years',
    schedule: 'Tues & Thurs, 9:00-11:00 AM',
    description: 'Introduction to group activities, basic routines, and social play. Perfect first step for toddlers.',
    slots: 8,
    focusAreas: ['Social Skills', 'Routine', 'Motor Skills'],
  },
  {
    id: 2,
    name: 'Bright Stars',
    ages: '3-4 years',
    schedule: 'Mon, Wed, Fri, 9:00-11:30 AM',
    description: 'School readiness program with focus on independence, early literacy, and emotional regulation.',
    slots: 6,
    focusAreas: ['Literacy', 'Numbers', 'Independence', 'Emotions'],
  },
  {
    id: 3,
    name: 'Weekend Playgroup',
    ages: '2-4 years',
    schedule: 'Saturdays, 9:00-11:00 AM',
    description: 'Weekend option for working parents. Thematic play sessions with parent involvement.',
    slots: 10,
    focusAreas: ['Family Bonding', 'Creative Play', 'Social Skills'],
  },
  {
    id: 4,
    name: 'Summer Camp',
    ages: '3-5 years',
    schedule: 'April-May, Mon-Fri, 8:00-12:00 PM',
    description: '4-week intensive summer program preparing children for formal schooling.',
    slots: 12,
    focusAreas: ['School Readiness', 'Independence', 'Academic Skills'],
  },
];

const skills = [
  { name: 'Communication', description: 'Speaking & listening', emoji: '💬', bgColor: 'bg-blue-100' },
  { name: 'Emotional Regulation', description: 'Managing feelings', emoji: '💙', bgColor: 'bg-indigo-100' },
  { name: 'Social Skills', description: 'Making friends', emoji: '🤝', bgColor: 'bg-green-100' },
  { name: 'Early Learning', description: 'Letters & numbers', emoji: '📚', bgColor: 'bg-amber-100' },
];
</script>

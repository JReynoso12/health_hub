<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Services</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Pahulayan Support Group
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        FREE mental health support group for those seeking community and connection
      </p>
    </header>

    <!-- About Pahulayan -->
    <section class="card p-5 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
      <div class="flex items-start gap-4">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            <path d="M12 12l9 3-9 3-9-3 9-3z" />
          </svg>
        </div>
        <div class="flex-1">
          <div class="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 dark:bg-emerald-900/30">
            <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-xs font-medium text-emerald-700 dark:text-emerald-300">100% FREE</span>
          </div>
          <h2 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">What is Pahulayan?</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            "Pahulayan" (a Cebuano word meaning "resting place") is our free mental health support group created for 
            those who may not have the means to seek professional help or simply want a sense of community beyond their 
            immediate circle. It's a safe, judgment-free space to share, listen, and heal together.
          </p>
        </div>
      </div>
    </section>

    <!-- Upcoming Sessions -->
    <section>
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Upcoming Sessions</p>
      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="session in sessions" :key="session.id" class="card p-4">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="font-medium text-slate-800 dark:text-slate-100">{{ session.title }}</h3>
              <p class="mt-1 text-xs text-emerald-600">{{ session.date }} · {{ session.time }}</p>
              <p class="mt-1 text-xs text-text-muted">{{ session.location }}</p>
              <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{{ session.description }}</p>
            </div>
            <span class="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-medium text-emerald-700 dark:bg-emerald-900/30">
              {{ session.spots }} spots left
            </span>
          </div>
          <div class="mt-3 flex gap-2">
            <button class="flex-1 rounded-lg bg-emerald-500 py-2 text-xs font-medium text-white hover:bg-emerald-600">Register Free</button>
            <button class="rounded-lg border border-slate-200 px-3 py-2 text-xs">Add to Calendar</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Group Facilitators -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Facilitators</p>
      <div class="grid gap-4 md:grid-cols-3">
        <div v-for="facilitator in facilitators" :key="facilitator.id" class="flex items-center gap-3">
          <img :src="facilitator.avatar" :alt="facilitator.name" class="h-12 w-12 rounded-full" />
          <div>
            <h4 class="font-medium text-slate-800 dark:text-slate-100">{{ facilitator.name }}</h4>
            <p class="text-xs text-text-muted">{{ facilitator.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Community Voices</p>
      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="testimonial in testimonials" :key="testimonial.id" class="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
          <p class="text-sm italic text-slate-600 dark:text-slate-300">"{{ testimonial.quote }}"</p>
          <div class="mt-3 flex items-center gap-2">
            <span class="text-xs font-medium text-slate-700 dark:text-slate-200">{{ testimonial.name }}</span>
            <span class="text-xs text-text-muted">· {{ testimonial.duration }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const sessions = [
  {
    id: 1,
    title: 'Anxiety Support Circle',
    date: 'Every Tuesday',
    time: '6:00 PM - 7:30 PM',
    location: 'Gensan Psych - Group Room A',
    description: 'A safe space to share experiences with anxiety and learn coping strategies from peers.',
    spots: 5,
  },
  {
    id: 2,
    title: 'Depression Recovery Group',
    date: 'Every Thursday',
    time: '5:00 PM - 6:30 PM',
    location: 'Online via Zoom',
    description: 'Peer support for those navigating depression. You are not alone in this journey.',
    spots: 8,
  },
  {
    id: 3,
    title: 'Young Adults Support',
    date: 'Every Saturday',
    time: '2:00 PM - 3:30 PM',
    location: 'Gensan Psych - Community Space',
    description: 'For adults 18-30 dealing with life transitions, career stress, and identity.',
    spots: 6,
  },
  {
    id: 4,
    title: 'Grief & Loss Circle',
    date: '2nd & 4th Sunday',
    time: '3:00 PM - 4:30 PM',
    location: 'Gensan Psych - Serenity Room',
    description: 'A compassionate space for those who have lost loved ones to share and heal.',
    spots: 4,
  },
];

const facilitators = [
  { id: 1, name: 'Atty. Leah Santos', role: 'Peer Support Lead', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=leah-santos&gender=female' },
  { id: 2, name: 'Kuya Miguel Cruz', role: 'Community Facilitator', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=miguel-cruz&gender=male' },
  { id: 3, name: 'Ate Jenny Lim', role: 'Wellness Advocate', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=jenny-lim&gender=female' },
];

const testimonials = [
  { id: 1, quote: 'Pahulayan became my safe haven. For the first time, I felt truly understood without being judged.', name: 'Anonymous', duration: 'Member for 6 months' },
  { id: 2, quote: 'The facilitators are so warm and welcoming. I came for one session and ended up staying for a year.', name: 'Kuya R.', duration: 'Member for 1 year' },
];
</script>

<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Services</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Marriage & Family Counseling
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Support for couples and families navigating communication, conflict, and relationships
      </p>
    </header>

    <!-- Service Overview -->
    <section class="card p-5">
      <div class="flex items-start gap-4">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            <path d="M12 11l2 2 4-4" />
          </svg>
        </div>
        <div class="flex-1">
          <h2 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">About This Service</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Our marriage and family counseling services help couples and families build stronger relationships through 
            improved communication, conflict resolution, and mutual understanding. Our counselors are trained in systemic 
            family therapy and Gottman Method for couples.
          </p>
        </div>
      </div>
    </section>

    <!-- Sample Counselors -->
    <section>
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Counselors</p>
      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="counselor in counselors" :key="counselor.id" class="card p-4">
          <div class="flex items-start gap-4">
            <img :src="counselor.avatar" :alt="counselor.name" class="h-16 w-16 rounded-full object-cover" />
            <div class="flex-1">
              <h3 class="font-medium text-slate-800 dark:text-slate-100">{{ counselor.name }}</h3>
              <p class="text-xs text-rose-600">{{ counselor.title }}</p>
              <p class="mt-1 text-xs text-text-muted">{{ counselor.specialty }}</p>
            </div>
          </div>
          <div class="mt-3 flex gap-2">
            <button class="flex-1 rounded-lg bg-rose-500 py-2 text-xs font-medium text-white">Book Session</button>
            <button class="rounded-lg border border-slate-200 px-3 py-2 text-xs">View Profile</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Sample Issues Addressed -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Issues We Address</p>
      <div class="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        <div v-for="issue in issues" :key="issue" class="flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 dark:bg-rose-900/10">
          <span class="flex h-2 w-2 rounded-full bg-rose-400"></span>
          <span class="text-sm text-slate-700 dark:text-slate-200">{{ issue }}</span>
        </div>
      </div>
    </section>

    <!-- Sample Session Types -->
    <section class="grid gap-4 md:grid-cols-3">
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Couples Therapy</h3>
        <p class="text-xs text-text-muted">60-minute sessions for couples</p>
        <p class="mt-1 text-sm font-medium text-rose-600">₱2,200</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Family Therapy</h3>
        <p class="text-xs text-text-muted">90-minute family sessions</p>
        <p class="mt-1 text-sm font-medium text-primary">₱2,800</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Premarital Counseling</h3>
        <p class="text-xs text-text-muted">8-session preparation program</p>
        <p class="mt-1 text-sm font-medium text-amber-600">₱12,000</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const counselors = [
  {
    id: 1,
    name: 'Dr. Ana Garcia, RPsy',
    title: 'Marriage & Family Counselor',
    specialty: 'Gottman Method, Emotionally Focused Therapy',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=ana-garcia&gender=female',
  },
  {
    id: 2,
    name: 'Dr. James Tan, RPsy',
    title: 'Family Systems Therapist',
    specialty: 'Structural Family Therapy, Parent-Child Dynamics',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=james-tan&gender=male',
  },
];

const issues = [
  'Communication Problems', 'Infidelity Recovery', 'Conflict Resolution',
  'Parenting Challenges', 'Blended Family Issues', 'Intimacy Concerns',
  'Financial Stress', 'Life Transitions', 'Premarital Preparation',
  'Co-Parenting Support', 'Trust Issues', 'Emotional Distance'
];
</script>

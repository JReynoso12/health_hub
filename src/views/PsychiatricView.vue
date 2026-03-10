<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Services</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Psychiatric Consultations
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Medical evaluation, diagnosis, and medication management with licensed psychiatrists
      </p>
    </header>

    <!-- Service Overview -->
    <section class="card p-5">
      <div class="flex items-start gap-4">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M4.318 2.318a4.5 4.5 0 000 6.364L12 16.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 3.636 6.682 2.318a4.5 4.5 0 00-2.364 0z" />
          </svg>
        </div>
        <div class="flex-1">
          <h2 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">About This Service</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Our psychiatric consultations provide comprehensive mental health assessments and evidence-based treatment plans. 
            Our licensed psychiatrists specialize in diagnosing and treating various mental health conditions including 
            depression, anxiety disorders, bipolar disorder, ADHD, and more.
          </p>
        </div>
      </div>
    </section>

    <!-- Sample Psychiatrists -->
    <section>
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Psychiatrists</p>
      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="doctor in psychiatrists" :key="doctor.id" class="card p-4">
          <div class="flex items-start gap-4">
            <img :src="doctor.avatar" :alt="doctor.name" class="h-16 w-16 rounded-full object-cover" />
            <div class="flex-1">
              <h3 class="font-medium text-slate-800 dark:text-slate-100">{{ doctor.name }}</h3>
              <p class="text-xs text-primary">{{ doctor.title }}</p>
              <p class="mt-1 text-xs text-text-muted">{{ doctor.specialty }}</p>
              <div class="mt-2 flex items-center gap-1">
                <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" :class="i <= doctor.rating ? 'text-amber-400' : 'text-slate-300'" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span class="text-xs text-text-muted">({{ doctor.reviews }})</span>
              </div>
            </div>
          </div>
          <div class="mt-3 flex gap-2">
            <button class="flex-1 rounded-lg bg-primary py-2 text-xs font-medium text-white">Book Consultation</button>
            <button class="rounded-lg border border-slate-200 px-3 py-2 text-xs">View Profile</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Sample Conditions Treated -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Conditions We Treat</p>
      <div class="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        <div v-for="condition in conditions" :key="condition" class="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800">
          <span class="flex h-2 w-2 rounded-full bg-emerald-400"></span>
          <span class="text-sm text-slate-700 dark:text-slate-200">{{ condition }}</span>
        </div>
      </div>
    </section>

    <!-- Sample Services -->
    <section class="grid gap-4 md:grid-cols-3">
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Initial Assessment</h3>
        <p class="text-xs text-text-muted">60-minute comprehensive evaluation</p>
        <p class="mt-1 text-sm font-medium text-emerald-600">₱2,500</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Follow-up Session</h3>
        <p class="text-xs text-text-muted">30-minute medication review</p>
        <p class="mt-1 text-sm font-medium text-primary">₱1,500</p>
      </div>
      <div class="card p-4">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="font-medium text-slate-800 dark:text-slate-100">Emergency Consult</h3>
        <p class="text-xs text-text-muted">Same-day urgent appointment</p>
        <p class="mt-1 text-sm font-medium text-amber-600">₱3,000</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const psychiatrists = [
  {
    id: 1,
    name: 'Dr. Maria Santos, MD',
    title: 'Consultant Psychiatrist',
    specialty: 'Mood Disorders, Anxiety, PTSD',
    rating: 5,
    reviews: 156,
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=maria-santos&gender=female',
  },
  {
    id: 2,
    name: 'Dr. Robert Chen, MD',
    title: 'Senior Psychiatrist',
    specialty: 'ADHD, Bipolar Disorder, Schizophrenia',
    rating: 4,
    reviews: 89,
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=robert-chen&gender=male',
  },
];

const conditions = [
  'Depression', 'Anxiety Disorders', 'Bipolar Disorder', 
  'ADHD', 'PTSD', 'OCD', 'Schizophrenia', 
  'Sleep Disorders', 'Eating Disorders', 'Substance Abuse'
];
</script>

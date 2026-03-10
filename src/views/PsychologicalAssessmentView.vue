<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Our Services</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Psychological Assessment
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Comprehensive tests that provide deeper insight into strengths, challenges, and mental health
      </p>
    </header>

    <!-- Coming Soon Notice -->
    <div class="card p-4 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/10">
      <div class="flex items-start gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
          </svg>
        </div>
        <div>
          <h3 class="font-medium text-purple-900 dark:text-purple-300">Coming Soon in 2026</h3>
          <p class="text-sm text-purple-800 dark:text-purple-200">
            Our psychological assessment center is currently being set up with state-of-the-art testing equipment. 
            Pre-registration is now open for interested clients.
          </p>
        </div>
      </div>
    </div>

    <!-- Service Overview -->
    <section class="card p-5">
      <div class="flex items-start gap-4">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <line x1="10" y1="9" x2="8" y2="9" />
            <circle cx="16" cy="16" r="6" fill="currentColor" fill-opacity="0.2" />
            <path d="M16 13v6" />
            <path d="M13 16h6" />
          </svg>
        </div>
        <div class="flex-1">
          <h2 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">About This Service</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Our psychological assessment services will provide comprehensive, standardized testing to evaluate 
            cognitive abilities, emotional functioning, personality traits, and behavioral patterns. These assessments 
            provide valuable insights for diagnosis, treatment planning, educational accommodations, and career guidance.
          </p>
        </div>
      </div>
    </section>

    <!-- Sample Assessment Types -->
    <section>
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Assessment Types</p>
      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="assessment in assessments" :key="assessment.name" class="card p-4">
          <div class="flex items-start gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" :class="assessment.bgColor">
              <span class="text-lg">{{ assessment.icon }}</span>
            </div>
            <div>
              <h3 class="font-medium text-slate-800 dark:text-slate-100">{{ assessment.name }}</h3>
              <p class="text-xs text-text-muted">{{ assessment.duration }}</p>
              <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">{{ assessment.description }}</p>
              <p class="mt-2 text-xs font-medium" :class="assessment.priceColor">{{ assessment.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sample Assessment Process -->
    <section class="card p-5">
      <p class="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Assessment Process</p>
      <div class="relative">
        <div class="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700"></div>
        <div class="space-y-6">
          <div v-for="(step, index) in process" :key="index" class="relative flex gap-4">
            <div class="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-purple-600 text-xs font-bold">
              {{ index + 1 }}
            </div>
            <div>
              <h4 class="font-medium text-slate-800 dark:text-slate-100">{{ step.title }}</h4>
              <p class="text-sm text-slate-600 dark:text-slate-300">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pre-registration CTA -->
    <section class="card p-6 text-center">
      <h3 class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Get Notified When We Launch</h3>
      <p class="mt-2 text-sm text-text-muted">Be the first to know when our assessment center opens</p>
      <div class="mt-4 flex max-w-md mx-auto gap-2">
        <input
          type="email"
          placeholder="Enter your email"
          class="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-purple-500 dark:border-slate-700 dark:bg-slate-900"
        />
        <button class="rounded-xl bg-purple-500 px-4 py-2 text-sm font-medium text-white hover:bg-purple-600">Notify Me</button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const assessments = [
  {
    name: 'IQ & Cognitive Testing',
    duration: '2-3 hours',
    description: 'Comprehensive evaluation of intellectual abilities, memory, processing speed, and problem-solving skills.',
    price: 'Starting at ₱8,000',
    priceColor: 'text-purple-600',
    icon: '🧠',
    bgColor: 'bg-purple-100',
  },
  {
    name: 'Personality Assessment',
    duration: '1-2 hours',
    description: 'In-depth analysis of personality traits, emotional patterns, and behavioral tendencies.',
    price: 'Starting at ₱5,000',
    priceColor: 'text-blue-600',
    icon: '🎭',
    bgColor: 'bg-blue-100',
  },
  {
    name: 'Neuropsychological Testing',
    duration: '3-4 hours',
    description: 'Detailed assessment of brain function including attention, executive function, and learning abilities.',
    price: 'Starting at ₱12,000',
    priceColor: 'text-emerald-600',
    icon: '⚡',
    bgColor: 'bg-emerald-100',
  },
  {
    name: 'Educational Assessment',
    duration: '2-3 hours',
    description: 'Evaluation of learning strengths and challenges. Includes recommendations for school accommodations.',
    price: 'Starting at ₱7,500',
    priceColor: 'text-amber-600',
    icon: '📚',
    bgColor: 'bg-amber-100',
  },
  {
    name: 'Career Assessment',
    duration: '1.5 hours',
    description: 'Assessment of interests, aptitudes, and personality fit for career planning and guidance.',
    price: 'Starting at ₱4,500',
    priceColor: 'text-rose-600',
    icon: '💼',
    bgColor: 'bg-rose-100',
  },
  {
    name: 'Forensic Assessment',
    duration: '3-5 hours',
    description: 'Specialized evaluations for legal purposes including competency and risk assessments.',
    price: 'Starting at ₱15,000',
    priceColor: 'text-slate-600',
    icon: '⚖️',
    bgColor: 'bg-slate-100',
  },
];

const process = [
  { title: 'Initial Consultation', description: 'Meet with a psychologist to discuss your concerns and determine the appropriate assessment battery.' },
  { title: 'Testing Sessions', description: 'Complete the standardized tests in a comfortable, quiet environment with our trained administrators.' },
  { title: 'Scoring & Analysis', description: 'Your responses are scored and interpreted by licensed psychologists using normative data.' },
  { title: 'Feedback Session', description: 'Review your comprehensive report with recommendations and have all your questions answered.' },
];
</script>

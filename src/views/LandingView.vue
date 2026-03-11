<template>
  <div class="min-h-screen bg-background transition-colors duration-300" :class="{ 'dark bg-slate-950': isDark }">
    <!-- Navigation -->
    <nav class="fixed left-0 right-0 top-0 z-50 transition-all duration-300" :class="scrolled ? 'bg-white/80 shadow-soft backdrop-blur-md dark:bg-slate-900/80' : 'bg-transparent'">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <span class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Gensan Psych</span>
        </div>
        <div class="hidden items-center gap-8 md:flex">
          <a href="#features" class="text-sm text-text-muted transition hover:text-primary">Features</a>
          <a href="#services" class="text-sm text-text-muted transition hover:text-primary">Services</a>
          <a href="#testimonials" class="text-sm text-text-muted transition hover:text-primary">Stories</a>
          <button
            @click="$emit('navigate-login')"
            class="rounded-full bg-primary px-6 py-2 text-sm font-medium text-white shadow-glow transition hover:bg-primary/90 hover:shadow-lg"
          >
            Get Started
          </button>
        </div>
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="border-t border-slate-100 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 md:hidden">
        <a href="#features" class="block py-2 text-sm text-text-muted" @click="mobileMenuOpen = false">Features</a>
        <a href="#services" class="block py-2 text-sm text-text-muted" @click="mobileMenuOpen = false">Services</a>
        <a href="#testimonials" class="block py-2 text-sm text-text-muted" @click="mobileMenuOpen = false">Stories</a>
        <button
          @click="$emit('navigate-login')"
          class="mt-4 w-full rounded-full bg-primary px-6 py-2 text-sm font-medium text-white"
        >
          Get Started
        </button>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32 dark:bg-slate-950">
      <!-- Background Decorations -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl dark:bg-primary/5"></div>
        <div class="absolute top-40 -left-20 h-72 w-72 rounded-full bg-secondary/10 blur-3xl dark:bg-secondary/5"></div>
        <div class="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl dark:bg-accent/5"></div>
      </div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-2">
          <div class="text-center lg:text-left">
            <div class="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-medium text-primary">
              <span class="flex h-2 w-2 animate-pulse rounded-full bg-primary"></span>
              Mental Wellness, Reimagined
            </div>
            <h1 class="mb-6 font-heading text-4xl font-bold leading-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-6xl">
              Your Journey to
              <span class="relative">
                <span class="relative z-10 text-primary">Better Mental</span>
                <span class="absolute bottom-1 left-0 h-3 w-full bg-accent/30"></span>
              </span>
              Health Starts Here
            </h1>
            <p class="mb-8 text-lg text-text-muted">
              Connect with compassionate professionals, track your mood, practice mindfulness, and join a supportive community — all in one beautiful place.
            </p>
            <div class="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <button
                @click="$emit('navigate-login')"
                class="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-white shadow-glow transition hover:bg-primary/90 hover:shadow-lg"
              >
                Begin Your Journey
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transition group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
              </button>
              <a href="#features" class="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-base font-medium text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Explore Features
              </a>
            </div>
            <div class="mt-8 flex items-center justify-center gap-6 text-sm text-text-muted lg:justify-start">
              <div class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-success" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span>Free to Start</span>
              </div>
              <div class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-success" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span>Licensed Professionals</span>
              </div>
            </div>
          </div>
          <div class="relative">
            <div class="relative rounded-3xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 p-2">
              <div class="rounded-2xl bg-white p-6 shadow-soft dark:bg-slate-800">
                <!-- Mock Dashboard Preview -->
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <div class="h-10 w-10 rounded-full bg-primary/10"></div>
                      <div>
                        <div class="h-3 w-24 rounded bg-slate-200 dark:bg-slate-700"></div>
                        <div class="mt-1 h-2 w-16 rounded bg-slate-100 dark:bg-slate-600"></div>
                      </div>
                    </div>
                    <div class="rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">Online</div>
                  </div>
                  <div class="grid grid-cols-3 gap-3">
                    <div class="rounded-xl bg-primary/5 p-3 text-center dark:bg-primary/10">
                      <div class="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
                        </svg>
                      </div>
                      <p class="text-xs font-medium text-slate-700 dark:text-slate-200">Mood</p>
                      <p class="text-lg font-bold text-primary">7/10</p>
                    </div>
                    <div class="rounded-xl bg-secondary/5 p-3 text-center dark:bg-secondary/10">
                      <div class="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                        </svg>
                      </div>
                      <p class="text-xs font-medium text-slate-700 dark:text-slate-200">Streak</p>
                      <p class="text-lg font-bold text-secondary">7 Days</p>
                    </div>
                    <div class="rounded-xl bg-accent/5 p-3 text-center dark:bg-accent/10">
                      <div class="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                        </svg>
                      </div>
                      <p class="text-xs font-medium text-slate-700 dark:text-slate-200">Journal</p>
                      <p class="text-lg font-bold text-accent">12</p>
                    </div>
                  </div>
                  <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
                    <p class="mb-2 text-xs font-medium text-slate-600 dark:text-slate-300">Upcoming Session</p>
                    <div class="flex items-center gap-3">
                      <div class="h-8 w-8 rounded-full bg-primary/20"></div>
                      <div class="flex-1">
                        <p class="text-sm font-medium text-slate-800 dark:text-slate-200">Dr. Elena Moore</p>
                        <p class="text-xs text-text-muted">Today, 4:00 PM</p>
                      </div>
                      <span class="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">Video</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Floating Elements -->
            <div class="absolute -right-4 top-8 animate-bounce rounded-xl bg-white p-3 shadow-lg dark:bg-slate-800">
              <div class="flex items-center gap-2">
                <span class="text-2xl">😊</span>
                <span class="text-xs font-medium text-slate-700 dark:text-slate-200">Mood logged!</span>
              </div>
            </div>
            <div class="absolute -left-4 bottom-12 animate-pulse rounded-xl bg-white p-3 shadow-lg dark:bg-slate-800">
              <div class="flex items-center gap-2">
                <span class="flex h-2 w-2 rounded-full bg-success"></span>
                <span class="text-xs font-medium text-slate-700 dark:text-slate-200">Session confirmed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="border-y border-slate-100 bg-white py-12 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div class="text-center">
            <p class="font-heading text-3xl font-bold text-primary">500+</p>
            <p class="mt-1 text-sm text-text-muted">Active Users</p>
          </div>
          <div class="text-center">
            <p class="font-heading text-3xl font-bold text-secondary">50+</p>
            <p class="mt-1 text-sm text-text-muted">Expert Therapists</p>
          </div>
          <div class="text-center">
            <p class="font-heading text-3xl font-bold text-accent">10k+</p>
            <p class="mt-1 text-sm text-text-muted">Sessions Held</p>
          </div>
          <div class="text-center">
            <p class="font-heading text-3xl font-bold text-success">98%</p>
            <p class="mt-1 text-sm text-text-muted">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20 lg:py-32 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-16 text-center">
          <p class="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Features</p>
          <h2 class="mb-4 font-heading text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
            Everything You Need for
            <span class="text-primary">Mental Wellness</span>
          </h2>
          <p class="mx-auto max-w-2xl text-text-muted">
            A comprehensive suite of tools designed to support your mental health journey, from professional therapy to self-care practices.
          </p>
        </div>
        <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <!-- Mood Tracking -->
          <div class="group rounded-2xl bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-800">
            <div class="mb-4 inline-flex rounded-xl bg-primary/10 p-3 transition group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
            </div>
            <h3 class="mb-2 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Mood Tracking</h3>
            <p class="text-sm text-text-muted">Log your daily mood and identify patterns over time with beautiful visualizations.</p>
          </div>

          <!-- Private Journal -->
          <div class="group rounded-2xl bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-800">
            <div class="mb-4 inline-flex rounded-xl bg-accent/10 p-3 transition group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
              </svg>
            </div>
            <h3 class="mb-2 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Private Journal</h3>
            <p class="text-sm text-text-muted">Express yourself freely in a secure, private space for your thoughts and reflections.</p>
          </div>

          <!-- Guided Meditation -->
          <div class="group rounded-2xl bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-800">
            <div class="mb-4 inline-flex rounded-xl bg-secondary/10 p-3 transition group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
              </svg>
            </div>
            <h3 class="mb-2 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Guided Meditation</h3>
            <p class="text-sm text-text-muted">Access a variety of mindfulness exercises to reduce stress and improve focus.</p>
          </div>

          <!-- Community Support -->
          <div class="group rounded-2xl bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-800">
            <div class="mb-4 inline-flex rounded-xl bg-emerald-100 p-3 transition group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3 class="mb-2 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Community Support</h3>
            <p class="text-sm text-text-muted">Connect with others in a safe, moderated space for peer support and understanding.</p>
          </div>

          <!-- Progress Insights -->
          <div class="group rounded-2xl bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-800">
            <div class="mb-4 inline-flex rounded-xl bg-blue-100 p-3 transition group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 3v18h18"></path>
                <path d="m19 9-5 5-4-4-3 3"></path>
              </svg>
            </div>
            <h3 class="mb-2 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Progress Insights</h3>
            <p class="text-sm text-text-muted">Track your wellness journey with detailed analytics and personalized reports.</p>
          </div>

          <!-- Secure & Private -->
          <div class="group rounded-2xl bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-800">
            <div class="mb-4 inline-flex rounded-xl bg-purple-100 p-3 transition group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3 class="mb-2 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Secure & Private</h3>
            <p class="text-sm text-text-muted">Your data is encrypted and protected. Your privacy is our top priority.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="bg-white py-20 dark:bg-slate-900 lg:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-16 text-center">
          <p class="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Our Services</p>
          <h2 class="mb-4 font-heading text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
            Professional Mental Health
            <span class="text-primary">Services</span>
          </h2>
          <p class="mx-auto max-w-2xl text-text-muted">
            Access a wide range of evidence-based therapeutic services tailored to your unique needs.
          </p>
        </div>
        <div class="grid gap-6 lg:grid-cols-2">
          <!-- Psychiatric Consultations -->
          <div class="flex gap-4 rounded-2xl bg-background p-6 dark:bg-slate-800/50">
            <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2V9a2 2 0 0 0-2-2V5a3 3 0 0 1 3.4-2.6"></path>
                <path d="M9 8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z"></path>
                <path d="M18 12v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-5"></path>
              </svg>
            </div>
            <div>
              <h3 class="mb-1 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Psychiatric Consultations</h3>
              <p class="text-sm text-text-muted">Professional psychiatric evaluations and medication management for various mental health conditions.</p>
            </div>
          </div>

          <!-- Psychological Therapy -->
          <div class="flex gap-4 rounded-2xl bg-background p-6 dark:bg-slate-800/50">
            <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.5Z"></path>
                <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.5Z"></path>
              </svg>
            </div>
            <div>
              <h3 class="mb-1 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Psychological Therapy</h3>
              <p class="text-sm text-text-muted">Evidence-based psychotherapy including CBT, mindfulness, and trauma-informed care.</p>
            </div>
          </div>

          <!-- Family Counseling -->
          <div class="flex gap-4 rounded-2xl bg-background p-6 dark:bg-slate-800/50">
            <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </div>
            <div>
              <h3 class="mb-1 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Family Counseling</h3>
              <p class="text-sm text-text-muted">Marriage and family therapy to strengthen relationships and improve communication.</p>
            </div>
          </div>

          <!-- Pahulayan Support -->
          <div class="flex gap-4 rounded-2xl bg-background p-6 dark:bg-slate-800/50">
            <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div>
              <h3 class="mb-1 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Pahulayan Support</h3>
              <p class="text-sm text-text-muted">Community-based support groups for shared healing and peer connection.</p>
            </div>
          </div>

          <!-- Early Intervention -->
          <div class="flex gap-4 rounded-2xl bg-background p-6 dark:bg-slate-800/50">
            <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2"></path>
                <path d="M12 20v2"></path>
                <path d="m4.93 4.93 1.41 1.41"></path>
                <path d="m17.66 17.66 1.41 1.41"></path>
                <path d="M2 12h2"></path>
                <path d="M20 12h2"></path>
                <path d="m6.34 17.66-1.41 1.41"></path>
                <path d="m19.07 4.93-1.41 1.41"></path>
              </svg>
            </div>
            <div>
              <h3 class="mb-1 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Early Intervention</h3>
              <p class="text-sm text-text-muted">Specialized programs for early detection and support of mental health concerns.</p>
            </div>
          </div>

          <!-- Psychological Assessment -->
          <div class="flex gap-4 rounded-2xl bg-background p-6 dark:bg-slate-800/50">
            <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect>
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <path d="M12 11h4"></path>
                <path d="M12 16h4"></path>
                <path d="M8 11h.01"></path>
                <path d="M8 16h.01"></path>
              </svg>
            </div>
            <div>
              <h3 class="mb-1 font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Psychological Assessment</h3>
              <p class="text-sm text-text-muted">Comprehensive psychological testing and evaluation services.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="py-20 lg:py-32 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-16 text-center">
          <p class="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Testimonials</p>
          <h2 class="mb-4 font-heading text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
            Stories of
            <span class="text-primary">Hope & Healing</span>
          </h2>
          <p class="mx-auto max-w-2xl text-text-muted">
            Hear from our community members who have transformed their mental health journey.
          </p>
        </div>
        <div class="grid gap-8 md:grid-cols-3">
          <div v-for="testimonial in testimonials" :key="testimonial.name" class="rounded-2xl bg-white p-6 shadow-soft dark:bg-slate-800">
            <div class="mb-4 flex text-accent">
              <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <p class="mb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">"{{ testimonial.quote }}"</p>
            <div class="flex items-center gap-3">
              <div class="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                {{ testimonial.name.charAt(0) }}
              </div>
              <div>
                <p class="font-medium text-slate-900 dark:text-slate-50">{{ testimonial.name }}</p>
                <p class="text-xs text-text-muted">{{ testimonial.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 lg:py-32 dark:bg-slate-950">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary px-6 py-16 text-center sm:px-12">
          <!-- Background Pattern -->
          <div class="absolute inset-0 opacity-10">
            <div class="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white blur-3xl"></div>
            <div class="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent blur-3xl"></div>
          </div>
          <div class="relative">
            <h2 class="mb-4 font-heading text-3xl font-bold text-white sm:text-4xl">
              Ready to Start Your Journey?
            </h2>
            <p class="mx-auto mb-8 max-w-xl text-lg text-white/80">
              Join thousands of others who have taken the first step toward better mental health. Your wellbeing matters.
            </p>
            <button
              @click="$emit('navigate-login')"
              class="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-medium text-primary shadow-lg transition hover:bg-white/90 hover:shadow-xl"
            >
              Get Started Today
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
            <p class="mt-4 text-sm text-white/60">No credit card required. Free basic features forever.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-slate-100 bg-white py-12 dark:border-slate-800 dark:bg-slate-900">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-8 md:grid-cols-4">
          <div class="md:col-span-2">
            <div class="mb-4 flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <span class="font-heading text-lg font-semibold text-slate-900 dark:text-slate-50">Gensan Psych</span>
            </div>
            <p class="mb-4 max-w-sm text-sm text-text-muted">
              Empowering mental wellness through accessible, professional care. Your journey to better mental health starts here.
            </p>
            <div class="flex gap-4">
              <a href="#" class="rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-primary hover:text-white dark:bg-slate-800 dark:text-slate-400">
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" class="rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-primary hover:text-white dark:bg-slate-800 dark:text-slate-400">
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" class="rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-primary hover:text-white dark:bg-slate-800 dark:text-slate-400">
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h4 class="mb-4 font-heading font-semibold text-slate-900 dark:text-slate-50">Quick Links</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="text-text-muted transition hover:text-primary">About Us</a></li>
              <li><a href="#services" class="text-text-muted transition hover:text-primary">Services</a></li>
              <li><a href="#" class="text-text-muted transition hover:text-primary">Our Team</a></li>
              <li><a href="#" class="text-text-muted transition hover:text-primary">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 class="mb-4 font-heading font-semibold text-slate-900 dark:text-slate-50">Contact</h4>
            <ul class="space-y-2 text-sm text-text-muted">
              <li>2/F PG Building, Honorio Ariola St</li>
              <li>Bula-Lagao Rd, General Santos City</li>
              <li>gensanpsych@gmail.com</li>
            </ul>
          </div>
        </div>
        <div class="mt-8 border-t border-slate-100 pt-8 text-center dark:border-slate-800">
          <p class="text-sm text-text-muted">
            © 2026 Gensan Psych Mental Health Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const emit = defineEmits<{
  (e: 'navigate-login'): void;
}>();

const scrolled = ref(false);
const mobileMenuOpen = ref(false);
const isDark = ref(false);

const handleScroll = () => {
  scrolled.value = window.scrollY > 50;
};

const checkDarkMode = () => {
  // Check localStorage first
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    isDark.value = savedTheme === 'dark';
  } else {
    // Check system preference
    isDark.value = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  checkDarkMode();

  // Listen for system theme changes
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      isDark.value = e.matches;
    }
  });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const testimonials = [
  {
    name: 'Maria Santos',
    role: 'Client for 6 months',
    quote: 'Gensan Psych has been a lifeline for me. The therapists are compassionate, and the app makes it so easy to track my progress and stay connected with my mental health.'
  },
  {
    name: 'Juan Dela Cruz',
    role: 'Client for 1 year',
    quote: 'The combination of professional therapy and self-care tools in one platform is exactly what I needed. My anxiety has improved tremendously.'
  },
  {
    name: 'Elena Garcia',
    role: 'Community Member',
    quote: 'The support groups here are unlike any other. I have found people who truly understand what I am going through. It is helped me feel less alone.'
  }
];
</script>

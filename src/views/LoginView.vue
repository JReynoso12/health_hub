<template>
  <div class="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 px-4 py-12 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="mb-8 text-center">
        <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <h1 class="font-heading text-2xl font-bold text-slate-900 dark:text-slate-50">
          Gensan Psych
        </h1>
        <p class="text-sm text-text-muted">Mental Health Hub</p>
      </div>

      <!-- Login Form -->
      <div class="rounded-2xl bg-white p-6 shadow-soft dark:bg-slate-900 dark:shadow-slate-900/50">
        <h2 class="mb-6 text-center font-heading text-xl font-semibold text-slate-900 dark:text-slate-50">
          Welcome Back
        </h2>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              required
            />
          </div>

          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
            <div class="relative">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                required
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clip-rule="evenodd" />
                  <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                </svg>
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between text-xs">
            <label class="flex items-center gap-2">
              <input type="checkbox" class="rounded border-slate-300" />
              <span class="text-slate-600 dark:text-slate-400">Remember me</span>
            </label>
            <a href="#" class="text-primary hover:underline">Forgot password?</a>
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full rounded-xl bg-primary py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90 disabled:opacity-50"
          >
            <span v-if="isLoading">Signing in...</span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-xs text-text-muted">
            Don't have an account?
            <a href="#" class="text-primary hover:underline">Create one</a>
          </p>
        </div>

        <!-- Demo Login -->
        <div class="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
          <p class="mb-3 text-center text-[11px] uppercase tracking-wider text-text-muted">Demo Accounts</p>
          <div class="grid grid-cols-2 gap-2">
            <button
              @click="demoLogin('client')"
              class="rounded-lg border border-slate-200 px-3 py-2 text-xs transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              👤 Client Login
            </button>
            <button
              @click="demoLogin('staff')"
              class="rounded-lg border border-slate-200 px-3 py-2 text-xs transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              👨‍⚕️ Staff Login
            </button>
          </div>
        </div>
      </div>

      <!-- Business Info -->
      <div class="mt-8 text-center">
        <p class="text-xs text-text-muted">Gensan Psych Mental Health Hub</p>
        <p class="text-[10px] text-text-muted">2/F PG Building, Honorio Ariola St, Bula-Lagao Rd</p>
        <p class="text-[10px] text-text-muted">General Santos City</p>
        <p class="mt-1 text-[10px] text-primary">gensanpsych@gmail.com</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const email = ref('');
const password = ref('');
const showPassword = ref(false);
const isLoading = ref(false);

const emit = defineEmits<{
  (e: 'login', user: any): void;
}>();

const handleLogin = async () => {
  isLoading.value = true;
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  emit('login', {
    id: 1,
    name: 'Dr. Alex Rivers',
    email: email.value,
    role: 'Client',
    avatar: 'https://api.dicebear.com/9.x/thumbs/svg?seed=psych-user',
  });
  
  isLoading.value = false;
};

const demoLogin = (type: 'client' | 'staff') => {
  const users = {
    client: {
      id: 1,
      name: 'Juan Dela Cruz',
      email: 'juan@example.com',
      role: 'Client',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=juan&gender=male',
    },
    staff: {
      id: 2,
      name: 'Dr. Maria Santos',
      email: 'dr.maria@gensanpsych.com',
      role: 'Psychologist',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=maria&gender=female',
    },
  };
  
  emit('login', users[type]);
};
</script>

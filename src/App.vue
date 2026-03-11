<template>
  <!-- LANDING PAGE -->
  <LandingView
    v-if="!isAuthenticated && !showLogin"
    @navigate-login="showLogin = true"
  />

  <!-- LOGIN VIEW -->
  <LoginView
    v-else-if="!isAuthenticated && showLogin"
    @login="handleLogin"
  />

  <!-- MAIN APP -->
  <div v-else :class="['min-h-screen', isDark ? 'dark bg-background-dark' : 'bg-background']">
    <div class="flex min-h-screen">
      <Sidebar
        :active-view="currentView"
        :is-open="sidebarOpen"
        :is-collapsed="sidebarCollapsed"
        :is-mobile="isMobile"
        @navigate="handleNavigation"
        @toggle="toggleSidebar"
        @toggle-collapse="toggleSidebarCollapse"
      />

      <div
        class="flex min-h-screen flex-1 flex-col transition-all duration-300"
        :class="sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'"
      >
        <Navbar
          :is-dark="isDark"
          :user-name="currentUser.name"
          :user-role="currentUser.role"
          :user-avatar="currentUser.avatar"
          @toggle-theme="toggleTheme"
          @logout="handleLogout"
          @navigate="handleNavigation"
          @toggle-sidebar="toggleSidebar"
        />

        <main class="flex-1 bg-slate-50/60 px-4 pb-8 pt-4 dark:bg-slate-950">
          <div class="mx-auto max-w-6xl space-y-5">

            <!-- DASHBOARD VIEW -->
            <template v-if="currentView === 'dashboard'">
              <DashboardView
                :current-date="currentDate"
                :current-mood="currentMood"
                :mood-trend="moodTrend"
                :mood-label="moodLabel"
                :current-stress="currentStress"
                :stress-trend="stressTrend"
                :last-night-sleep="lastNightSleep"
                :sleep-trend="sleepTrend"
                :current-energy="currentEnergy"
                :energy-trend="energyTrend"
                :mood-history="moodHistory"
                :journal-entries="journalEntries"
                :upcoming-session="upcomingSession"
                :meditation-streak="meditationStreak"
                :self-care-reminders="selfCareReminders"
                :recent-activities="recentActivities"
                :progress-metrics="progressMetrics"
                @open-mood-modal="openMoodModal = true"
                @open-journal-modal="openJournalModal = true"
                @open-booking-modal="openBookingModal = true"
                @open-meditation-modal="openMeditationModal = true"
                @journal-saved="onJournalSaved"
                @set-reminder="setSelfCareReminder"
                @delete-entry="deleteEntry"
                @show-all-entries="showAllEntries = !showAllEntries"
                :show-all-entries="showAllEntries"
                :displayed-entries="displayedEntries"
                :meditation-active="meditationActive"
                :meditation-time="meditationTime"
                :is-meditation-paused="isMeditationPaused"
                @pause-meditation="pauseMeditation"
                @resume-meditation="resumeMeditation"
                @stop-meditation="stopMeditation"
              />
            </template>

            <!-- MOOD TRACKER VIEW -->
            <template v-else-if="currentView === 'mood-tracker'">
              <MoodTrackerView
                :mood-history="moodHistory"
                :current-mood="currentMood"
                @log-mood="openMoodModal = true"
              />
            </template>

            <!-- JOURNAL VIEW -->
            <template v-else-if="currentView === 'journal'">
              <JournalView
                :entries="journalEntries"
                @new-entry="openJournalModal = true"
                @delete-entry="deleteEntry"
              />
            </template>

            <!-- MEDITATION VIEW -->
            <template v-else-if="currentView === 'meditation'">
              <MeditationView
                :meditation-streak="meditationStreak"
                @start-session="openMeditationModal = true"
              />
            </template>

            <!-- BREATHING VIEW -->
            <template v-else-if="currentView === 'breathing'">
              <BreathingView />
            </template>

            <!-- THERAPISTS DIRECTORY VIEW -->
            <template v-else-if="currentView === 'therapists'">
              <TherapistsView
                :therapists="availableTherapists"
                @book="handleTherapistBook"
              />
            </template>

            <!-- BOOK APPOINTMENT VIEW -->
            <template v-else-if="currentView === 'booking'">
              <BookingView
                :therapists="availableTherapists"
                :upcoming-session="upcomingSession"
                @book="openBookingModal = true"
              />
            </template>

            <!-- SESSION HISTORY VIEW -->
            <template v-else-if="currentView === 'history'">
              <SessionHistoryView
                :sessions="sessionHistory"
              />
            </template>

            <!-- HABIT TRACKER VIEW -->
            <template v-else-if="currentView === 'habits'">
              <HabitsView
                :habits="habitData"
                @add-habit="showAddHabitModal = true"
              />
            </template>

            <!-- MENTAL PROGRAMS VIEW -->
            <template v-else-if="currentView === 'programs'">
              <ProgramsView
                :programs="mentalPrograms"
                @enroll="enrollInProgram"
              />
            </template>

            <!-- GOAL SETTING VIEW -->
            <template v-else-if="currentView === 'goals'">
              <GoalsView
                :goals="userGoals"
                @add-goal="showAddGoalModal = true"
                @update-goal="updateGoal"
              />
            </template>

            <!-- SUPPORT GROUPS VIEW -->
            <template v-else-if="currentView === 'groups'">
              <SupportGroupsView
                :groups="supportGroups"
                @join="joinGroup"
              />
            </template>

            <!-- FORUM VIEW -->
            <template v-else-if="currentView === 'forum'">
              <ForumView
                :topics="forumTopics"
                @new-topic="showNewTopicModal = true"
              />
            </template>

            <!-- PEER CHAT VIEW -->
            <template v-else-if="currentView === 'chat'">
              <PeerChatView
                :contacts="chatContacts"
                :messages="chatMessages"
                @send-message="sendChatMessage"
              />
            </template>

            <!-- MOOD ANALYTICS VIEW -->
            <template v-else-if="currentView === 'analytics'">
              <AnalyticsView
                :mood-history="moodHistory"
                :metrics="progressMetrics"
              />
            </template>

            <!-- PROGRESS REPORTS VIEW -->
            <template v-else-if="currentView === 'reports'">
              <ReportsView
                :metrics="progressMetrics"
                :achievements="earnedBadges"
              />
            </template>

            <!-- PROFILE VIEW -->
            <template v-else-if="currentView === 'profile'">
              <ProfileView
                :user="userProfile"
                @edit="showEditProfileModal = true"
              />
            </template>

            <!-- SETTINGS VIEW -->
            <template v-else-if="currentView === 'settings'">
              <SettingsView
                :settings="userSettings"
                @update="updateSettings"
              />
            </template>

            <!-- PRIVACY VIEW -->
            <template v-else-if="currentView === 'privacy'">
              <PrivacyView
                :privacy-settings="privacySettings"
                @update="updatePrivacySettings"
              />
            </template>

            <!-- DAILY CHECK-IN VIEW -->
            <template v-else-if="currentView === 'checkin'">
              <DailyCheckinView
                @complete-checkin="completeDailyCheckin"
              />
            </template>

            <!-- SERVICE VIEWS -->
            <template v-else-if="currentView === 'psychiatric'">
              <PsychiatricView />
            </template>

            <template v-else-if="currentView === 'psychotherapy'">
              <PsychotherapyView />
            </template>

            <template v-else-if="currentView === 'family'">
              <FamilyCounselingView />
            </template>

            <template v-else-if="currentView === 'pahulayan'">
              <PahulayanView />
            </template>

            <template v-else-if="currentView === 'early-intervention'">
              <EarlyInterventionView />
            </template>

            <template v-else-if="currentView === 'bright-start'">
              <BrightStartView />
            </template>

            <template v-else-if="currentView === 'assessment'">
              <PsychologicalAssessmentView />
            </template>

            <!-- DEFAULT FALLBACK -->
            <template v-else>
              <div class="card p-8 text-center">
                <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-primary" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
                  </svg>
                </div>
                <h2 class="font-heading text-xl font-semibold text-slate-900 dark:text-slate-50">
                  {{ getViewTitle(currentView) }}
                </h2>
                <p class="mt-2 text-sm text-text-muted">
                  This feature is coming soon. We're working on making it perfect for you.
                </p>
                <button
                  @click="currentView = 'dashboard'"
                  class="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                  Back to Dashboard
                </button>
              </div>
            </template>

          </div>
        </main>
      </div>
    </div>

    <!-- All Modals -->
    <UiModal
      :open="openMoodModal"
      title="Log today's mood"
      @close="openMoodModal = false"
      @confirm="confirmMood"
    >
      <p class="text-sm text-slate-700 dark:text-slate-100">
        How are you feeling right now on a scale from 1 (very low) to 10 (bright & hopeful)?
      </p>
      <div class="mt-4">
        <div class="mb-2 flex justify-between text-xs text-text-muted">
          <span>Very Low</span>
          <span>Neutral</span>
          <span>Bright & Hopeful</span>
        </div>
        <input
          v-model.number="newMoodValue"
          type="range"
          min="1"
          max="10"
          step="1"
          class="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-primary"
        />
        <div class="mt-3 text-center">
          <span
            class="inline-flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold"
            :class="getMoodColorClass(newMoodValue)"
          >
            {{ newMoodValue }}
          </span>
          <p class="mt-1 text-sm text-text-muted">{{ getMoodLabel(newMoodValue) }}</p>
        </div>
      </div>
      <div class="mt-4">
        <p class="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Add a note (optional)</p>
        <textarea
          v-model="moodNote"
          rows="2"
          class="w-full resize-none rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 text-sm outline-none ring-primary/10 transition focus:bg-white focus:ring dark:border-slate-700 dark:bg-slate-900"
          placeholder="What's contributing to how you feel?"
        />
      </div>
    </UiModal>

    <UiModal
      :open="openJournalModal"
      title="New Journal Entry"
      @close="openJournalModal = false"
      @confirm="confirmJournalEntry"
    >
      <p class="mb-3 text-sm text-slate-700 dark:text-slate-100">
        Take a moment to reflect on your thoughts and feelings.
      </p>
      <textarea
        v-model="newJournalEntry"
        rows="6"
        class="w-full resize-none rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-sm outline-none ring-primary/10 transition focus:bg-white focus:ring dark:border-slate-700 dark:bg-slate-900"
        placeholder="Write freely about whatever is on your mind..."
      />
      <div class="mt-3 flex flex-wrap gap-2">
        <button
          v-for="tag in moodTags"
          :key="tag"
          @click="selectedMoodTag = selectedMoodTag === tag ? null : tag"
          class="rounded-full px-3 py-1 text-xs transition"
          :class="selectedMoodTag === tag ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'"
        >
          {{ tag }}
        </button>
      </div>
    </UiModal>

    <UiModal
      :open="openBookingModal"
      title="Book a Therapy Session"
      @close="openBookingModal = false"
      @confirm="confirmBooking"
    >
      <div class="space-y-4">
        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Select Therapist</p>
          <div class="space-y-2">
            <label
              v-for="therapist in availableTherapists"
              :key="therapist.id"
              class="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
              :class="{ 'border-primary bg-primary/5': selectedTherapist?.id === therapist.id }"
            >
              <input
                v-model="selectedTherapist"
                type="radio"
                :value="therapist"
                class="h-4 w-4 accent-primary"
              />
              <img :src="therapist.avatar" :alt="therapist.name" class="h-10 w-10 rounded-full" />
              <div class="flex-1">
                <p class="text-sm font-medium text-slate-800 dark:text-slate-100">{{ therapist.name }}</p>
                <p class="text-xs text-text-muted">{{ therapist.specialty }}</p>
              </div>
              <span class="text-xs font-medium text-primary">{{ therapist.nextAvailable }}</span>
            </label>
          </div>
        </div>
        <div v-if="selectedTherapist">
          <p class="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Select Date & Time</p>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="slot in selectedTherapist.availableSlots"
              :key="slot"
              @click="selectedTimeSlot = slot"
              class="rounded-lg border px-2 py-2 text-xs transition"
              :class="selectedTimeSlot === slot ? 'border-primary bg-primary text-white' : 'border-slate-200 hover:border-primary dark:border-slate-700'"
            >
              {{ slot }}
            </button>
          </div>
        </div>
      </div>
    </UiModal>

    <UiModal
      :open="openMeditationModal"
      title="Start Meditation Session"
      @close="openMeditationModal = false"
      @confirm="startMeditationSession"
    >
      <p class="mb-3 text-sm text-slate-700 dark:text-slate-100">
        Choose a duration for your mindfulness practice.
      </p>
      <div class="grid grid-cols-3 gap-3">
        <button
          v-for="duration in [5, 10, 15, 20, 30, 45]"
          :key="duration"
          @click="selectedMeditationDuration = duration"
          class="rounded-xl border p-3 text-center transition"
          :class="selectedMeditationDuration === duration ? 'border-primary bg-primary/10 text-primary' : 'border-slate-200 hover:border-primary dark:border-slate-700'"
        >
          <p class="font-heading text-xl font-semibold">{{ duration }}</p>
          <p class="text-[11px] text-text-muted">minutes</p>
        </button>
      </div>
      <div class="mt-4">
        <p class="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Meditation Type</p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="type in ['Mindfulness', 'Breathing', 'Body Scan', 'Loving Kindness']"
            :key="type"
            @click="selectedMeditationType = type"
            class="rounded-full px-3 py-1.5 text-xs transition"
            :class="selectedMeditationType === type ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800'"
          >
            {{ type }}
          </button>
        </div>
      </div>
    </UiModal>

    <UiToast
      :visible="toastVisible"
      :message="toastMessage"
      @close="toastVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import Navbar from './components/Navbar.vue';
import Sidebar from './components/Sidebar.vue';
import UiModal from './components/UiModal.vue';
import UiToast from './components/UiToast.vue';
import LoginView from './views/LoginView.vue';
import LandingView from './views/LandingView.vue';

// Import View Components
import DashboardView from './views/DashboardView.vue';
import MoodTrackerView from './views/MoodTrackerView.vue';
import JournalView from './views/JournalView.vue';
import MeditationView from './views/MeditationView.vue';
import BreathingView from './views/BreathingView.vue';
import TherapistsView from './views/TherapistsView.vue';
import BookingView from './views/BookingView.vue';
import SessionHistoryView from './views/SessionHistoryView.vue';
import HabitsView from './views/HabitsView.vue';
import ProgramsView from './views/ProgramsView.vue';
import GoalsView from './views/GoalsView.vue';
import SupportGroupsView from './views/SupportGroupsView.vue';
import ForumView from './views/ForumView.vue';
import PeerChatView from './views/PeerChatView.vue';
import AnalyticsView from './views/AnalyticsView.vue';
import ReportsView from './views/ReportsView.vue';
import ProfileView from './views/ProfileView.vue';
import SettingsView from './views/SettingsView.vue';
import PrivacyView from './views/PrivacyView.vue';
import DailyCheckinView from './views/DailyCheckinView.vue';

// Service Views
import PsychiatricView from './views/PsychiatricView.vue';
import PsychotherapyView from './views/PsychotherapyView.vue';
import FamilyCounselingView from './views/FamilyCounselingView.vue';
import PahulayanView from './views/PahulayanView.vue';
import EarlyInterventionView from './views/EarlyInterventionView.vue';
import BrightStartView from './views/BrightStartView.vue';
import PsychologicalAssessmentView from './views/PsychologicalAssessmentView.vue';

// Authentication State
const isAuthenticated = ref(false);
const showLogin = ref(false);
const currentUser = ref({
  id: 0,
  name: '',
  email: '',
  role: '',
  avatar: '',
});

const handleLogin = (user: any) => {
  currentUser.value = user;
  isAuthenticated.value = true;
  showToast(`Welcome back, ${user.name}!`);
};

const handleLogout = () => {
  // Clear user data
  currentUser.value = {
    id: 0,
    name: '',
    email: '',
    role: '',
    avatar: '',
  };
  isAuthenticated.value = false;
  showLogin.value = false;
  currentView.value = 'dashboard';
  showToast('You have been logged out successfully.');
};

// Navigation State
const currentView = ref('dashboard');

const handleNavigation = (view: string) => {
  currentView.value = view;
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const getViewTitle = (view: string) => {
  const titles: Record<string, string> = {
    'dashboard': 'Dashboard',
    'overview': 'Overview',
    'checkin': 'Daily Check-in',
    'mood-tracker': 'Mood Tracker',
    'journal': 'Journal',
    'meditation': 'Meditation',
    'breathing': 'Breathing Exercises',
    'therapists': 'Our Team',
    'booking': 'Book Appointment',
    'history': 'My Sessions',
    'habits': 'Habit Tracker',
    'programs': 'Mental Programs',
    'goals': 'Goal Setting',
    'groups': 'Support Groups',
    'forum': 'Community Forum',
    'chat': 'Peer Chat',
    'analytics': 'Mood Analytics',
    'reports': 'Progress Reports',
    'profile': 'Profile',
    'settings': 'Settings',
    'privacy': 'Privacy',
    'psychiatric': 'Psychiatric Consultations',
    'psychotherapy': 'Psychological Consultations',
    'family': 'Marriage & Family Counseling',
    'pahulayan': 'Pahulayan Support Group',
    'early-intervention': 'Early Intervention Program',
    'bright-start': 'Bright Start Program',
    'assessment': 'Psychological Assessment',
  };
  return titles[view] || view;
};

// Theme
const isDark = ref(false);

// Sidebar State
const sidebarOpen = ref(false);
const sidebarCollapsed = ref(false);
const isMobile = ref(false);

// Check if mobile on mount and on resize
const checkMobile = () => {
  isMobile.value = window.innerWidth < 1024;
  if (!isMobile.value) {
    sidebarOpen.value = true;
  }
};

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value;
};

const toggleSidebarCollapse = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value;
  // Save preference to localStorage
  localStorage.setItem('sidebarCollapsed', String(sidebarCollapsed.value));
};

// Modals
const openMoodModal = ref(false);
const openJournalModal = ref(false);
const openBookingModal = ref(false);
const openMeditationModal = ref(false);
const showAddHabitModal = ref(false);
const showAddGoalModal = ref(false);
const showNewTopicModal = ref(false);
const showEditProfileModal = ref(false);

// Form data
const newMoodValue = ref(7);
const moodNote = ref('');
const newJournalEntry = ref('');
const selectedMoodTag = ref<string | null>(null);
const selectedTherapist = ref<any>(null);
const selectedTimeSlot = ref<string>('');
const selectedMeditationDuration = ref(10);
const selectedMeditationType = ref('Mindfulness');

// Meditation timer
const meditationActive = ref(false);
const meditationTime = ref(10);
const isMeditationPaused = ref(false);
let meditationInterval: number | null = null;

// Toast
const toastVisible = ref(false);
const toastMessage = ref('');
const showAllEntries = ref(false);

// Sample Mood Tags
const moodTags = ['Grateful', 'Anxious', 'Hopeful', 'Tired', 'Excited', 'Calm', 'Stressed', 'Content'];

// Sample Data - Mood History
const moodHistory = ref([
  { date: '2025-01-15', value: 6, note: 'Productive day at work' },
  { date: '2025-01-16', value: 7, note: 'Good sleep' },
  { date: '2025-01-17', value: 5, note: 'Stressed about deadline' },
  { date: '2025-01-18', value: 6, note: 'Better after walk' },
  { date: '2025-01-19', value: 8, note: 'Weekend relaxation' },
  { date: '2025-01-20', value: 7, note: 'Caught up with friends' },
  { date: '2025-01-21', value: 6, note: 'Monday blues' },
  { date: '2025-01-22', value: 8, note: 'Got good feedback' },
  { date: '2025-01-23', value: 7, note: 'Meditation helped' },
  { date: '2025-01-24', value: 5, note: 'Family stress' },
  { date: '2025-01-25', value: 6, note: 'Feeling more balanced' },
  { date: '2025-01-26', value: 7, note: 'Nice weather' },
  { date: '2025-01-27', value: 8, note: 'Accomplished goals' },
  { date: '2025-01-28', value: 7, note: 'Restful evening' },
  { date: '2025-01-29', value: 6, note: 'Long day' },
  { date: '2025-01-30', value: 8, note: 'Therapy breakthrough' },
  { date: '2025-01-31', value: 7, note: 'Month end reflection' },
  { date: '2025-02-01', value: 6, note: 'New month goals' },
  { date: '2025-02-02', value: 7, note: 'Quality self-care' },
  { date: '2025-02-03', value: 8, note: 'Feeling hopeful' },
  { date: '2025-02-04', value: 7, note: 'Steady progress' },
  { date: '2025-02-05', value: 6, note: 'Work challenges' },
  { date: '2025-02-06', value: 7, note: 'Support from friends' },
  { date: '2025-02-07', value: 8, note: 'Meditation streak!' },
  { date: '2025-02-08', value: 7, note: 'Weekend recharge' },
  { date: '2025-02-09', value: 6, note: 'Sunday evening anxiety' },
  { date: '2025-02-10', value: 8, note: 'Great therapy session' },
]);

// Current stats
const currentMood = computed(() => {
  const lastEntry = moodHistory.value[moodHistory.value.length - 1];
  return lastEntry?.value || 7;
});

const moodTrend = computed(() => {
  if (moodHistory.value.length < 2) return 0;
  const last = moodHistory.value[moodHistory.value.length - 1].value;
  const prev = moodHistory.value[moodHistory.value.length - 2].value;
  return +(last - prev).toFixed(1);
});

const moodLabel = computed(() => {
  const mood = currentMood.value;
  if (mood >= 8) return 'Bright and uplifting';
  if (mood >= 6) return 'Steady and grounded';
  if (mood >= 4) return 'Gentle lows, be kind';
  return 'Tough day, practice self-care';
});

// Stress Data
const stressHistory = ref([
  { date: '2025-02-04', value: 4 },
  { date: '2025-02-05', value: 6 },
  { date: '2025-02-06', value: 5 },
  { date: '2025-02-07', value: 3 },
  { date: '2025-02-08', value: 3 },
  { date: '2025-02-09', value: 5 },
  { date: '2025-02-10', value: 4 },
]);

const currentStress = computed(() => stressHistory.value[stressHistory.value.length - 1]?.value || 4);
const stressTrend = computed(() => {
  if (stressHistory.value.length < 2) return 0;
  return stressHistory.value[stressHistory.value.length - 1].value - stressHistory.value[stressHistory.value.length - 2].value;
});

// Sleep Data
const sleepHistory = ref([
  { date: '2025-02-04', hours: 7.5 },
  { date: '2025-02-05', hours: 6.5 },
  { date: '2025-02-06', hours: 7.0 },
  { date: '2025-02-07', hours: 8.0 },
  { date: '2025-02-08', hours: 8.5 },
  { date: '2025-02-09', hours: 6.0 },
  { date: '2025-02-10', hours: 7.5 },
]);

const lastNightSleep = computed(() => sleepHistory.value[sleepHistory.value.length - 1]?.hours || 7.5);
const sleepTrend = computed(() => {
  if (sleepHistory.value.length < 2) return 0;
  return +(sleepHistory.value[sleepHistory.value.length - 1].hours - sleepHistory.value[sleepHistory.value.length - 2].hours).toFixed(1);
});

// Energy Data
const energyHistory = ref([
  { date: '2025-02-04', value: 6 },
  { date: '2025-02-05', value: 5 },
  { date: '2025-02-06', value: 6 },
  { date: '2025-02-07', value: 7 },
  { date: '2025-02-08', value: 8 },
  { date: '2025-02-09', value: 5 },
  { date: '2025-02-10', value: 7 },
]);

const currentEnergy = computed(() => energyHistory.value[energyHistory.value.length - 1]?.value || 7);
const energyTrend = computed(() => {
  if (energyHistory.value.length < 2) return 0;
  return energyHistory.value[energyHistory.value.length - 1].value - energyHistory.value[energyHistory.value.length - 2].value;
});

// Journal Entries
const journalEntries = ref([
  {
    id: 1,
    content: 'Today felt like a real breakthrough in therapy. We discussed how my childhood experiences shape my current relationships, and for the first time, I feel like I understand the pattern.',
    date: 'Today, 9:24 AM',
    moodTag: 'Hopeful',
    timestamp: new Date().toISOString(),
  },
  {
    id: 2,
    content: 'Had a difficult conversation with my partner yesterday. It was uncomfortable but necessary. I practiced the breathing exercises Dr. Moore taught me.',
    date: 'Yesterday, 8:15 PM',
    moodTag: 'Anxious',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3,
    content: 'Grateful for this beautiful morning. I took a 20-minute walk before work and listened to the birds. These small moments of peace are what keep me going.',
    date: 'Feb 8, 7:30 AM',
    moodTag: 'Grateful',
    timestamp: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 4,
    content: 'Work has been overwhelming lately. The project deadline is approaching. I need to remind myself that my worth is not tied to my productivity.',
    date: 'Feb 6, 6:45 PM',
    moodTag: 'Stressed',
    timestamp: new Date(Date.now() - 345600000).toISOString(),
  },
  {
    id: 5,
    content: 'Completed a 15-minute meditation today! This is day 5 of my streak. I am noticing that I am more patient with myself when things do not go as planned.',
    date: 'Feb 5, 8:00 AM',
    moodTag: 'Calm',
    timestamp: new Date(Date.now() - 432000000).toISOString(),
  },
]);

const displayedEntries = computed(() => {
  return showAllEntries.value ? journalEntries.value : journalEntries.value.slice(0, 3);
});

// Available Therapists
const availableTherapists = ref([
  {
    id: 1,
    name: 'Dr. Elena Moore',
    specialty: 'Cognitive Behavioral Therapy',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=elena&gender=female',
    nextAvailable: 'Today, 2:00 PM',
    availableSlots: ['2:00 PM', '3:30 PM', '5:00 PM'],
    rating: 4.9,
    reviews: 127,
    bio: 'Specializing in anxiety, depression, and trauma recovery with 15 years of experience.',
  },
  {
    id: 2,
    name: 'Dr. Marcus Chen',
    specialty: 'Mindfulness-Based Therapy',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=marcus&gender=male',
    nextAvailable: 'Tomorrow, 10:00 AM',
    availableSlots: ['10:00 AM', '11:30 AM', '2:00 PM'],
    rating: 4.8,
    reviews: 93,
    bio: 'Expert in mindfulness meditation, stress management, and holistic mental wellness.',
  },
  {
    id: 3,
    name: 'Dr. Sarah Williams',
    specialty: 'Trauma-Informed Care',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=sarah&gender=female',
    nextAvailable: 'Wed, 9:00 AM',
    availableSlots: ['9:00 AM', '11:00 AM', '4:00 PM'],
    rating: 5.0,
    reviews: 156,
    bio: 'Certified trauma specialist helping clients heal from past experiences.',
  },
]);

// Upcoming Session
const upcomingSession = ref({
  therapist: 'Dr. Elena Moore',
  type: 'Cognitive Behavioral Therapy',
  format: 'Video call',
  date: 'Today',
  time: '4:00 PM',
  timeUntil: 'Starts in 3 hours',
});

// Session History
const sessionHistory = ref([
  {
    id: 1,
    therapist: 'Dr. Elena Moore',
    date: 'Feb 3, 2025',
    time: '3:00 PM',
    duration: '50 minutes',
    type: 'Cognitive Behavioral Therapy',
    notes: 'Discussed coping strategies for work anxiety. Progress noted in recognizing negative thought patterns.',
    rating: 5,
  },
  {
    id: 2,
    therapist: 'Dr. Elena Moore',
    date: 'Jan 27, 2025',
    time: '3:00 PM',
    duration: '50 minutes',
    type: 'Cognitive Behavioral Therapy',
    notes: 'Explored childhood experiences and their impact on current relationships. Emotional breakthrough.',
    rating: 5,
  },
  {
    id: 3,
    therapist: 'Dr. Marcus Chen',
    date: 'Jan 20, 2025',
    time: '10:00 AM',
    duration: '50 minutes',
    type: 'Mindfulness-Based Therapy',
    notes: 'Introduction to meditation techniques. Practiced breathing exercises together.',
    rating: 4,
  },
  {
    id: 4,
    therapist: 'Dr. Elena Moore',
    date: 'Jan 13, 2025',
    time: '3:00 PM',
    duration: '50 minutes',
    type: 'Initial Consultation',
    notes: 'Assessment and goal setting. Established therapeutic relationship.',
    rating: 5,
  },
]);

// Meditation Streak
const meditationStreak = ref({
  days: 7,
  totalMinutes: 145,
  lastSession: 'This morning',
});

// Self Care Reminders
const selfCareReminders = ref([
  {
    id: 1,
    text: 'Schedule a 5-minute mindful breathing break this afternoon.',
    type: 'breathing',
    completed: false,
  },
  {
    id: 2,
    text: 'Take a 10-minute walk outside before dinner.',
    type: 'movement',
    completed: true,
  },
  {
    id: 3,
    text: 'Practice gratitude journaling before bed.',
    type: 'journaling',
    completed: false,
  },
]);

// Recent Activities
const recentActivities = ref([
  {
    id: 1,
    title: 'Logged mood: grounded & hopeful',
    description: 'You rated your mood 8/10 after a morning walk.',
    time: '10:24 AM',
    type: 'mood',
  },
  {
    id: 2,
    title: 'Journaled for 6 minutes',
    description: 'Reflected on managing work boundaries more gently.',
    time: '9:02 AM',
    type: 'journal',
  },
  {
    id: 3,
    title: 'Completed breathing exercise',
    description: '4-7-8 breathing pattern · 3 minutes.',
    time: 'Yesterday',
    type: 'meditation',
  },
  {
    id: 4,
    title: 'Therapy session with Dr. Moore',
    description: 'Explored cognitive reframes for anxiety spirals.',
    time: '2 days ago',
    type: 'therapy',
  },
  {
    id: 5,
    title: 'Set a new goal: Daily meditation',
    description: 'Aim for 10 minutes every morning.',
    time: '3 days ago',
    type: 'goal',
  },
]);

// Progress Metrics
const progressMetrics = ref([
  {
    label: 'Mood stability',
    value: 76,
    target: 80,
    helper: 'Number of days with steady or improving mood.',
    trend: 5,
  },
  {
    label: 'Sleep routine',
    value: 64,
    target: 85,
    helper: 'Nights with 7+ hours of restorative sleep.',
    trend: -3,
  },
  {
    label: 'Coping skills in practice',
    value: 82,
    target: 90,
    helper: 'Moments you used tools instead of numbing.',
    trend: 8,
  },
  {
    label: 'Self-compassion check-ins',
    value: 58,
    target: 75,
    helper: 'Times you spoke kindly to yourself.',
    trend: 12,
  },
]);

// Habit Data
const habitData = ref([
  { id: 1, name: 'Morning Meditation', streak: 7, completed: true, color: 'primary' },
  { id: 2, name: 'Gratitude Journal', streak: 5, completed: true, color: 'secondary' },
  { id: 3, name: '8 Hours Sleep', streak: 3, completed: false, color: 'accent' },
  { id: 4, name: 'Evening Walk', streak: 12, completed: true, color: 'emerald' },
  { id: 5, name: 'No Phone Before Bed', streak: 2, completed: false, color: 'purple' },
]);

// Mental Programs
const mentalPrograms = ref([
  {
    id: 1,
    title: '8-Week Anxiety Management',
    description: 'Learn evidence-based techniques to manage anxiety and panic.',
    duration: '8 weeks',
    sessions: 8,
    enrolled: true,
    progress: 62,
    image: 'anxiety',
  },
  {
    id: 2,
    title: 'Mindfulness for Beginners',
    description: 'Introduction to mindfulness meditation and daily practice.',
    duration: '4 weeks',
    sessions: 4,
    enrolled: false,
    progress: 0,
    image: 'mindfulness',
  },
  {
    id: 3,
    title: 'Sleep Improvement Program',
    description: 'Rebuild healthy sleep habits and overcome insomnia.',
    duration: '6 weeks',
    sessions: 6,
    enrolled: false,
    progress: 0,
    image: 'sleep',
  },
  {
    id: 4,
    title: 'Building Self-Esteem',
    description: 'Develop a healthier relationship with yourself.',
    duration: '10 weeks',
    sessions: 10,
    enrolled: true,
    progress: 30,
    image: 'self-esteem',
  },
]);

// User Goals
const userGoals = ref([
  { id: 1, title: 'Meditate 10 minutes daily', target: 30, current: 21, unit: 'days', deadline: 'Feb 28' },
  { id: 2, title: 'Log mood every day', target: 30, current: 27, unit: 'days', deadline: 'Feb 28' },
  { id: 3, title: 'Complete therapy homework', target: 8, current: 5, unit: 'assignments', deadline: 'Mar 15' },
  { id: 4, title: 'Practice breathing exercises', target: 20, current: 12, unit: 'sessions', deadline: 'Mar 1' },
]);

// Support Groups
const supportGroups = ref([
  {
    id: 1,
    name: 'Anxiety Support Circle',
    members: 128,
    active: true,
    description: 'A safe space to share experiences and coping strategies.',
    joined: true,
  },
  {
    id: 2,
    name: 'Mindfulness Practitioners',
    members: 256,
    active: true,
    description: 'Daily meditation check-ins and technique discussions.',
    joined: false,
  },
  {
    id: 3,
    name: 'Sleep Wellness',
    members: 89,
    active: true,
    description: 'Support for those working to improve their sleep habits.',
    joined: false,
  },
  {
    id: 4,
    name: 'Work-Life Balance',
    members: 312,
    active: true,
    description: 'Discussing boundaries, burnout prevention, and self-care.',
    joined: true,
  },
]);

// Forum Topics
const forumTopics = ref([
  {
    id: 1,
    title: 'What helped you most in therapy this week?',
    author: 'mindful_sarah',
    replies: 24,
    likes: 67,
    time: '2 hours ago',
    tags: ['Therapy', 'Discussion'],
  },
  {
    id: 2,
    title: 'Tips for managing panic attacks in public',
    author: 'anxiety_warrior',
    replies: 45,
    likes: 128,
    time: '5 hours ago',
    tags: ['Anxiety', 'Coping'],
  },
  {
    id: 3,
    title: 'Celebrating 30 days of meditation streak!',
    author: 'zen_master_2024',
    replies: 32,
    likes: 156,
    time: '1 day ago',
    tags: ['Meditation', 'Celebration'],
  },
  {
    id: 4,
    title: 'How do you deal with family stress during holidays?',
    author: 'boundaries_matter',
    replies: 18,
    likes: 43,
    time: '2 days ago',
    tags: ['Family', 'Boundaries'],
  },
]);

// Chat Data
const chatContacts = ref([
  {
    id: 1,
    name: 'Sarah M.',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=sarah2&gender=female',
    status: 'online',
    lastMessage: 'Thanks for the support yesterday!',
    unread: 0,
  },
  {
    id: 2,
    name: 'Mike T.',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=mike&gender=male',
    status: 'offline',
    lastMessage: 'How did your therapy session go?',
    unread: 2,
  },
  {
    id: 3,
    name: 'Emma L.',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=emma&gender=female',
    status: 'online',
    lastMessage: 'Let us do the meditation challenge together!',
    unread: 1,
  },
]);

const chatMessages = ref([
  { id: 1, sender: 'me', content: 'Hi! How are you doing today?', time: '10:00 AM' },
  { id: 2, sender: 'them', content: 'Hey! Doing better, thanks for asking. Had a good meditation session this morning.', time: '10:05 AM' },
  { id: 3, sender: 'me', content: 'That is wonderful! I have been trying to keep up with my streak too.', time: '10:08 AM' },
  { id: 4, sender: 'them', content: 'Thanks for the support yesterday! It really helped to talk about it.', time: '10:15 AM' },
]);

// User Profile
const userProfile = ref({
  name: 'Dr. Alex Rivers',
  title: 'Clinical Psychologist',
  email: 'alex.rivers@example.com',
  avatar: 'https://api.dicebear.com/9.x/thumbs/svg?seed=psych-user',
  bio: 'Mental health professional passionate about holistic wellness and mindful living.',
  location: 'San Francisco, CA',
  memberSince: 'January 2024',
  stats: {
    sessionsCompleted: 24,
    journalEntries: 47,
    meditationMinutes: 1450,
    streakDays: 7,
  },
});

// User Settings
const userSettings = ref({
  notifications: {
    email: true,
    push: true,
    sms: false,
    reminders: true,
  },
  preferences: {
    darkMode: false,
    language: 'English',
    timezone: 'Pacific Time (PT)',
  },
  therapy: {
    sessionReminders: true,
    homeworkAlerts: true,
    progressReports: true,
  },
});

// Privacy Settings
const privacySettings = ref({
  profileVisibility: 'friends-only',
  shareProgress: true,
  anonymousInsights: true,
  dataRetention: '1-year',
  allowResearch: false,
});

// Badges
const earnedBadges = ref([
  { id: 1, name: '7-Day Streak', icon: '🔥', description: 'Meditated for 7 consecutive days' },
  { id: 2, name: 'Mood Tracker', icon: '📊', description: 'Logged mood for 30 days' },
  { id: 3, name: 'Journal Keeper', icon: '✍️', description: 'Wrote 5 journal entries' },
]);

// Current Date
const currentDate = computed(() =>
  new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
);

// Methods
const toggleTheme = () => {
  isDark.value = !isDark.value;
  const root = window.document.documentElement;
  if (isDark.value) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  userSettings.value.preferences.darkMode = isDark.value;
};

const showToast = (message: string) => {
  toastMessage.value = message;
  toastVisible.value = true;
  setTimeout(() => {
    toastVisible.value = false;
  }, 4000);
};

const getMoodColorClass = (value: number) => {
  if (value >= 8) return 'bg-emerald-500 text-white';
  if (value >= 6) return 'bg-primary text-white';
  if (value >= 4) return 'bg-amber-400 text-white';
  return 'bg-rose-400 text-white';
};

const getMoodLabel = (value: number) => {
  if (value >= 9) return 'Excellent';
  if (value >= 8) return 'Very Good';
  if (value >= 7) return 'Good';
  if (value >= 6) return 'Fair';
  if (value >= 5) return 'Neutral';
  if (value >= 4) return 'Low';
  if (value >= 3) return 'Very Low';
  return 'Critical - Seek Support';
};

const confirmMood = () => {
  const today = new Date().toISOString().split('T')[0];
  moodHistory.value.push({
    date: today,
    value: newMoodValue.value,
    note: moodNote.value,
  });
  openMoodModal.value = false;
  showToast(`Mood logged as ${newMoodValue.value}/10. ${moodNote.value ? 'Note saved too!' : 'Every check-in is an act of care.'}`);
  moodNote.value = '';

  recentActivities.value.unshift({
    id: Date.now(),
    title: `Logged mood: ${getMoodLabel(newMoodValue.value).toLowerCase()}`,
    description: `You rated your mood ${newMoodValue.value}/10.`,
    time: 'Just now',
    type: 'mood',
  });
};

const onJournalSaved = (content: string, tags: string[]) => {
  if (!content.trim()) return;

  const newEntry = {
    id: Date.now(),
    content,
    date: 'Just now',
    moodTag: tags[0] || undefined,
    timestamp: new Date().toISOString(),
  };

  journalEntries.value.unshift(newEntry);
  showToast('Your journal entry has been saved. Thank you for checking in with yourself.');
  selectedMoodTag.value = null;

  recentActivities.value.unshift({
    id: Date.now(),
    title: 'Created new journal entry',
    description: 'You took time to reflect on your thoughts.',
    time: 'Just now',
    type: 'journal',
  });
};

const confirmJournalEntry = () => {
  if (!newJournalEntry.value.trim()) {
    showToast('Please write something before saving.');
    return;
  }
  onJournalSaved(newJournalEntry.value, selectedMoodTag.value ? [selectedMoodTag.value] : []);
  newJournalEntry.value = '';
  openJournalModal.value = false;
};

const deleteEntry = (id: number) => {
  journalEntries.value = journalEntries.value.filter(e => e.id !== id);
  showToast('Entry deleted. That is okay - journaling is a personal practice.');
};

const confirmBooking = () => {
  if (!selectedTherapist.value || !selectedTimeSlot.value) {
    showToast('Please select a therapist and time slot.');
    return;
  }

  upcomingSession.value = {
    therapist: selectedTherapist.value.name,
    type: selectedTherapist.value.specialty,
    format: 'Video call',
    date: selectedTherapist.value.nextAvailable.split(',')[0],
    time: selectedTimeSlot.value,
    timeUntil: 'Scheduled',
  };

  openBookingModal.value = false;
  showToast(`Session booked with ${selectedTherapist.value.name} at ${selectedTimeSlot.value}.`);

  recentActivities.value.unshift({
    id: Date.now(),
    title: `Booked session with ${selectedTherapist.value.name}`,
    description: `${selectedTherapist.value.specialty} · ${selectedTimeSlot.value}`,
    time: 'Just now',
    type: 'therapy',
  });

  selectedTherapist.value = null;
  selectedTimeSlot.value = '';
};

const handleTherapistBook = (therapist: any) => {
  selectedTherapist.value = therapist;
  openBookingModal.value = true;
};

const startMeditationSession = () => {
  openMeditationModal.value = false;
  meditationActive.value = true;
  meditationTime.value = selectedMeditationDuration.value;
  isMeditationPaused.value = false;

  meditationInterval = window.setInterval(() => {
    if (!isMeditationPaused.value && meditationTime.value > 0) {
      meditationTime.value -= 1/60;
      if (meditationTime.value <= 0) {
        completeMeditation();
      }
    }
  }, 1000);

  showToast(`Started ${selectedMeditationDuration.value}-minute ${selectedMeditationType.value} meditation. Breathe deeply.`);
};

const pauseMeditation = () => {
  isMeditationPaused.value = true;
};

const resumeMeditation = () => {
  isMeditationPaused.value = false;
};

const stopMeditation = () => {
  if (meditationInterval) {
    clearInterval(meditationInterval);
    meditationInterval = null;
  }
  meditationActive.value = false;
  showToast('Meditation session ended. Great job taking this time for yourself.');
};

const completeMeditation = () => {
  if (meditationInterval) {
    clearInterval(meditationInterval);
    meditationInterval = null;
  }
  meditationActive.value = false;
  meditationStreak.value.days += 1;
  meditationStreak.value.totalMinutes += selectedMeditationDuration.value;
  meditationStreak.value.lastSession = 'Just now';

  showToast('Meditation complete! Your streak continues. You are building a beautiful habit.');

  recentActivities.value.unshift({
    id: Date.now(),
    title: `Completed ${selectedMeditationDuration.value}-minute meditation`,
    description: `${selectedMeditationType.value} practice · Day ${meditationStreak.value.days} of streak`,
    time: 'Just now',
    type: 'meditation',
  });
};

const setSelfCareReminder = () => {
  showToast('Reminder set! We will gently notify you when it is time for self-care.');
};

const enrollInProgram = (programId: number) => {
  const program = mentalPrograms.value.find(p => p.id === programId);
  if (program) {
    program.enrolled = true;
    showToast(`Enrolled in "${program.title}". Your journey begins now.`);
  }
};

const joinGroup = (groupId: number) => {
  const group = supportGroups.value.find(g => g.id === groupId);
  if (group) {
    group.joined = !group.joined;
    showToast(group.joined ? `You joined ${group.name}! Welcome to the community.` : `You left ${group.name}.`);
  }
};

const sendChatMessage = (message: string) => {
  chatMessages.value.push({
    id: Date.now(),
    sender: 'me',
    content: message,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });
};

const updateGoal = (goalId: number, increment: number) => {
  const goal = userGoals.value.find(g => g.id === goalId);
  if (goal) {
    goal.current = Math.min(goal.current + increment, goal.target);
    if (goal.current === goal.target) {
      showToast(`Goal achieved! "${goal.title}" completed!`);
    }
  }
};

const updateSettings = (newSettings: any) => {
  Object.assign(userSettings.value, newSettings);
  showToast('Settings saved successfully.');
};

const updatePrivacySettings = (newSettings: any) => {
  Object.assign(privacySettings.value, newSettings);
  showToast('Privacy settings updated.');
};

const completeDailyCheckin = (checkinData: any) => {
  showToast('Daily check-in completed! Keep up the great work.');
  moodHistory.value.push({
    date: new Date().toISOString().split('T')[0],
    value: checkinData.mood,
    note: checkinData.note,
  });
};

// Lifecycle
onMounted(() => {
  // Check for dark mode preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    isDark.value = true;
    document.documentElement.classList.add('dark');
    userSettings.value.preferences.darkMode = true;
  }

  // Initialize sidebar state
  checkMobile();
  window.addEventListener('resize', checkMobile);

  // Load sidebar collapsed preference
  const savedCollapsed = localStorage.getItem('sidebarCollapsed');
  if (savedCollapsed !== null) {
    sidebarCollapsed.value = savedCollapsed === 'true';
  }

  // Close sidebar on mobile when clicking outside
  if (isMobile.value) {
    sidebarOpen.value = false;
  }
});

onUnmounted(() => {
  if (meditationInterval) {
    clearInterval(meditationInterval);
  }
  window.removeEventListener('resize', checkMobile);
});
</script>

<template>
  <!-- Mobile Overlay -->
  <div
    v-if="isOpen && isMobile"
    class="fixed inset-0 z-20 bg-slate-950/50 backdrop-blur-sm lg:hidden"
    @click="$emit('toggle')"
  ></div>

  <!-- Sidebar -->
  <aside
    :class="[
      'fixed inset-y-0 left-0 z-30 flex flex-col border-r border-slate-100/70 bg-slate-50/80 backdrop-blur transition-all duration-300 dark:border-slate-800/80 dark:bg-slate-950/80',
      isCollapsed ? 'w-16' : 'w-64',
      isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
    ]"
  >
    <!-- Header with Toggle -->
    <div class="flex h-14 items-center justify-between border-b border-slate-100/70 px-3 dark:border-slate-800/80">
      <!-- Logo - Always visible -->
      <div class="flex items-center gap-2 overflow-hidden">
        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <span
          v-if="!isCollapsed"
          class="whitespace-nowrap font-heading text-sm font-semibold text-slate-800 transition-opacity dark:text-slate-100"
        >
          Gensan Psych
        </span>
      </div>

      <!-- Collapse Toggle (Desktop) -->
      <button
        v-if="!isMobile"
        @click="$emit('toggle-collapse')"
        class="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
        :class="{ 'rotate-180': isCollapsed }"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" />
        </svg>
      </button>

      <!-- Close Button (Mobile) -->
      <button
        v-if="isMobile && isOpen"
        @click="$emit('toggle')"
        class="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-600"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
      </button>
    </div>

    <!-- Scrollable Navigation -->
    <nav class="flex-1 overflow-y-auto overflow-x-hidden px-3 py-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-200 hover:scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
      <div class="space-y-4">
        <!-- Dashboard -->
        <SidebarSection title="Dashboard" :collapsed="isCollapsed">
          <SidebarItem
            icon="overview"
            label="Overview"
            :collapsed="isCollapsed"
            :active="activeView === 'dashboard' || activeView === 'overview'"
            @click="$emit('navigate', 'dashboard')"
          />
          <SidebarItem
            icon="checkin"
            label="Daily Check-in"
            :collapsed="isCollapsed"
            :active="activeView === 'checkin'"
            @click="$emit('navigate', 'checkin')"
          />
        </SidebarSection>

        <!-- Our Services -->
        <SidebarSection title="Our Services" :collapsed="isCollapsed">
          <SidebarItem
            icon="psychiatric"
            label="Psychiatric"
            :collapsed="isCollapsed"
            :active="activeView === 'psychiatric'"
            @click="$emit('navigate', 'psychiatric')"
          />
          <SidebarItem
            icon="psychotherapy"
            label="Psychological"
            :collapsed="isCollapsed"
            :active="activeView === 'psychotherapy'"
            @click="$emit('navigate', 'psychotherapy')"
          />
          <SidebarItem
            icon="family"
            label="Family Counseling"
            :collapsed="isCollapsed"
            :active="activeView === 'family'"
            @click="$emit('navigate', 'family')"
          />
          <SidebarItem
            icon="pahulayan"
            label="Pahulayan"
            :collapsed="isCollapsed"
            :active="activeView === 'pahulayan'"
            @click="$emit('navigate', 'pahulayan')"
          />
          <SidebarItem
            icon="early"
            label="Early Intervention"
            :collapsed="isCollapsed"
            :active="activeView === 'early-intervention'"
            @click="$emit('navigate', 'early-intervention')"
          />
          <SidebarItem
            icon="bright"
            label="Bright Start"
            :collapsed="isCollapsed"
            :active="activeView === 'bright-start'"
            @click="$emit('navigate', 'bright-start')"
          />
          <SidebarItem
            icon="assessment"
            label="Assessment"
            :collapsed="isCollapsed"
            :active="activeView === 'assessment'"
            @click="$emit('navigate', 'assessment')"
          />
        </SidebarSection>

        <!-- Appointments -->
        <SidebarSection title="Appointments" :collapsed="isCollapsed">
          <SidebarItem
            icon="therapist"
            label="Our Team"
            :collapsed="isCollapsed"
            :active="activeView === 'therapists'"
            @click="$emit('navigate', 'therapists')"
          />
          <SidebarItem
            icon="calendar"
            label="Book Now"
            :collapsed="isCollapsed"
            :active="activeView === 'booking'"
            @click="$emit('navigate', 'booking')"
          />
          <SidebarItem
            icon="history"
            label="My Sessions"
            :collapsed="isCollapsed"
            :active="activeView === 'history'"
            @click="$emit('navigate', 'history')"
          />
        </SidebarSection>

        <!-- Self Care -->
        <SidebarSection title="Self Care" :collapsed="isCollapsed">
          <SidebarItem
            icon="mood"
            label="Mood Tracker"
            :collapsed="isCollapsed"
            :active="activeView === 'mood-tracker'"
            @click="$emit('navigate', 'mood-tracker')"
          />
          <SidebarItem
            icon="journal"
            label="Journal"
            :collapsed="isCollapsed"
            :active="activeView === 'journal'"
            @click="$emit('navigate', 'journal')"
          />
          <SidebarItem
            icon="meditation"
            label="Meditation"
            :collapsed="isCollapsed"
            :active="activeView === 'meditation'"
            @click="$emit('navigate', 'meditation')"
          />
          <SidebarItem
            icon="breathing"
            label="Breathing"
            :collapsed="isCollapsed"
            :active="activeView === 'breathing'"
            @click="$emit('navigate', 'breathing')"
          />
        </SidebarSection>

        <!-- Community -->
        <SidebarSection title="Community" :collapsed="isCollapsed">
          <SidebarItem
            icon="groups"
            label="Support Groups"
            :collapsed="isCollapsed"
            :active="activeView === 'groups'"
            @click="$emit('navigate', 'groups')"
          />
          <SidebarItem
            icon="forum"
            label="Forum"
            :collapsed="isCollapsed"
            :active="activeView === 'forum'"
            @click="$emit('navigate', 'forum')"
          />
          <SidebarItem
            icon="chat"
            label="Peer Chat"
            :collapsed="isCollapsed"
            :active="activeView === 'chat'"
            @click="$emit('navigate', 'chat')"
          />
        </SidebarSection>

        <!-- Insights -->
        <SidebarSection title="Insights" :collapsed="isCollapsed">
          <SidebarItem
            icon="analytics"
            label="Analytics"
            :collapsed="isCollapsed"
            :active="activeView === 'analytics'"
            @click="$emit('navigate', 'analytics')"
          />
          <SidebarItem
            icon="report"
            label="Reports"
            :collapsed="isCollapsed"
            :active="activeView === 'reports'"
            @click="$emit('navigate', 'reports')"
          />
        </SidebarSection>

        <!-- Account -->
        <SidebarSection title="Account" :collapsed="isCollapsed">
          <SidebarItem
            icon="profile"
            label="Profile"
            :collapsed="isCollapsed"
            :active="activeView === 'profile'"
            @click="$emit('navigate', 'profile')"
          />
          <SidebarItem
            icon="settings"
            label="Settings"
            :collapsed="isCollapsed"
            :active="activeView === 'settings'"
            @click="$emit('navigate', 'settings')"
          />
          <SidebarItem
            icon="privacy"
            label="Privacy"
            :collapsed="isCollapsed"
            :active="activeView === 'privacy'"
            @click="$emit('navigate', 'privacy')"
          />
        </SidebarSection>
      </div>
    </nav>

    <!-- Footer -->
    <div
      v-if="!isCollapsed"
      class="border-t border-slate-100/70 p-3 dark:border-slate-800/80"
    >
      <div class="rounded-xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-2.5 text-xs shadow-soft">
        <p class="mb-1 font-heading text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-700 dark:text-slate-200">
          Gensan Psych
        </p>
        <p class="text-[10px] leading-relaxed text-text-muted">
          2/F PG Building, General Santos City
        </p>
        <p class="mt-1 text-[10px] text-primary">gensanpsych@gmail.com</p>
      </div>
    </div>

    <!-- Collapsed Footer Icon -->
    <div
      v-else
      class="flex justify-center border-t border-slate-100/70 p-3 dark:border-slate-800/80"
    >
      <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import SidebarSection from './SidebarSection.vue';
import SidebarItem from './SidebarItem.vue';

defineProps<{
  activeView: string;
  isOpen: boolean;
  isCollapsed: boolean;
  isMobile: boolean;
}>();

defineEmits<{
  (e: 'navigate', view: string): void;
  (e: 'toggle'): void;
  (e: 'toggle-collapse'): void;
}>();
</script>

<style scoped>
/* Custom scrollbar for webkit browsers */
.scrollbar-thin::-webkit-scrollbar {
  width: 4px;
}

.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}

.scrollbar-thin::-webkit-scrollbar-thumb {
  background-color: rgb(203 213 225);
  border-radius: 20px;
}

.dark .scrollbar-thin::-webkit-scrollbar-thumb {
  background-color: rgb(71 85 105);
}

.scrollbar-thin:hover::-webkit-scrollbar-thumb {
  background-color: rgb(148 163 184);
}
</style>

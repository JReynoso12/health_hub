<template>
  <aside
    class="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-slate-100/70 bg-slate-50/80 px-4 py-5 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/80 lg:block"
  >
    <nav class="flex h-full flex-col justify-between overflow-y-auto">
      <div class="space-y-5">
        <div class="px-2 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          Navigation
        </div>

        <div class="space-y-4 text-sm">
          <!-- Dashboard -->
          <div class="space-y-1">
            <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
              Dashboard
            </p>
            <div class="space-y-0.5">
              <SidebarItem
                icon="overview"
                label="Overview"
                :active="activeView === 'dashboard' || activeView === 'overview'"
                @click="$emit('navigate', 'dashboard')"
              />
              <SidebarItem
                icon="checkin"
                label="Daily Check-in"
                :active="activeView === 'checkin'"
                @click="$emit('navigate', 'checkin')"
              />
            </div>
          </div>

          <!-- Mental Health Tools -->
          <div class="space-y-1">
            <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
              Mental Health Tools
            </p>
            <div class="space-y-0.5">
              <SidebarItem
                icon="mood"
                label="Mood Tracker"
                :active="activeView === 'mood-tracker'"
                @click="$emit('navigate', 'mood-tracker')"
              />
              <SidebarItem
                icon="journal"
                label="Journal"
                :active="activeView === 'journal'"
                @click="$emit('navigate', 'journal')"
              />
              <SidebarItem
                icon="meditation"
                label="Meditation"
                :active="activeView === 'meditation'"
                @click="$emit('navigate', 'meditation')"
              />
              <SidebarItem
                icon="breathing"
                label="Breathing Exercises"
                :active="activeView === 'breathing'"
                @click="$emit('navigate', 'breathing')"
              />
            </div>
          </div>

          <!-- Therapy -->
          <div class="space-y-1">
            <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
              Therapy
            </p>
            <div class="space-y-0.5">
              <SidebarItem
                icon="therapist"
                label="Therapists Directory"
                :active="activeView === 'therapists'"
                @click="$emit('navigate', 'therapists')"
              />
              <SidebarItem
                icon="calendar"
                label="Book Appointment"
                :active="activeView === 'booking'"
                @click="$emit('navigate', 'booking')"
              />
              <SidebarItem
                icon="history"
                label="Session History"
                :active="activeView === 'history'"
                @click="$emit('navigate', 'history')"
              />
            </div>
          </div>

          <!-- Self Development -->
          <div class="space-y-1">
            <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
              Self Development
            </p>
            <div class="space-y-0.5">
              <SidebarItem
                icon="habit"
                label="Habit Tracker"
                :active="activeView === 'habits'"
                @click="$emit('navigate', 'habits')"
              />
              <SidebarItem
                icon="program"
                label="Mental Programs"
                :active="activeView === 'programs'"
                @click="$emit('navigate', 'programs')"
              />
              <SidebarItem
                icon="goal"
                label="Goal Setting"
                :active="activeView === 'goals'"
                @click="$emit('navigate', 'goals')"
              />
            </div>
          </div>

          <!-- Community -->
          <div class="space-y-1">
            <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
              Community
            </p>
            <div class="space-y-0.5">
              <SidebarItem
                icon="groups"
                label="Support Groups"
                :active="activeView === 'groups'"
                @click="$emit('navigate', 'groups')"
              />
              <SidebarItem
                icon="forum"
                label="Forum"
                :active="activeView === 'forum'"
                @click="$emit('navigate', 'forum')"
              />
              <SidebarItem
                icon="chat"
                label="Peer Chat"
                :active="activeView === 'chat'"
                @click="$emit('navigate', 'chat')"
              />
            </div>
          </div>

          <!-- Insights -->
          <div class="space-y-1">
            <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
              Insights
            </p>
            <div class="space-y-0.5">
              <SidebarItem
                icon="analytics"
                label="Mood Analytics"
                :active="activeView === 'analytics'"
                @click="$emit('navigate', 'analytics')"
              />
              <SidebarItem
                icon="report"
                label="Progress Reports"
                :active="activeView === 'reports'"
                @click="$emit('navigate', 'reports')"
              />
            </div>
          </div>

          <!-- Account -->
          <div class="space-y-1">
            <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
              Account
            </p>
            <div class="space-y-0.5">
              <SidebarItem
                icon="profile"
                label="Profile"
                :active="activeView === 'profile'"
                @click="$emit('navigate', 'profile')"
              />
              <SidebarItem
                icon="settings"
                label="Settings"
                :active="activeView === 'settings'"
                @click="$emit('navigate', 'settings')"
              />
              <SidebarItem
                icon="privacy"
                label="Privacy"
                :active="activeView === 'privacy'"
                @click="$emit('navigate', 'privacy')"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        class="mb-4 rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-3 text-xs text-slate-700 shadow-soft dark:text-slate-100"
      >
        <p class="mb-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.16em]">
          Today's gentle reminder
        </p>
        <p class="text-[11px] leading-relaxed text-text-muted">
          You are doing the best you can. Take a mindful breath and soften your shoulders.
        </p>
      </div>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import SidebarItem from './SidebarItem.vue';

defineProps<{
  activeView: string;
}>();

defineEmits<{
  (e: 'navigate', view: string): void;
}>();
</script>

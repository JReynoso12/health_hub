<template>
  <div class="space-y-5">
    <header>
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Community</p>
      <h1 class="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Peer Chat
      </h1>
      <p class="mt-0.5 text-xs text-text-muted">
        Connect with peers for mutual support
      </p>
    </header>

    <div class="grid gap-4 md:grid-cols-3">
      <!-- Contacts List -->
      <div class="card p-4">
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Contacts</p>
        <div class="space-y-2">
          <button
            v-for="contact in contacts"
            :key="contact.id"
            class="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-slate-50 dark:hover:bg-slate-900"
          >
            <div class="relative">
              <img :src="contact.avatar" :alt="contact.name" class="h-10 w-10 rounded-full" />
              <span
                class="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white"
                :class="contact.status === 'online' ? 'bg-emerald-400' : 'bg-slate-400'"
              ></span>
            </div>
            <div class="flex-1">
              <p class="text-sm font-medium text-slate-800 dark:text-slate-100">{{ contact.name }}</p>
              <p class="truncate text-xs text-text-muted">{{ contact.lastMessage }}</p>
            </div>
            <span
              v-if="contact.unread > 0"
              class="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-white"
            >
              {{ contact.unread }}
            </span>
          </button>
        </div>
      </div>

      <!-- Chat Area -->
      <div class="card flex flex-col md:col-span-2">
        <div class="border-b border-slate-100 p-4 dark:border-slate-800">
          <div class="flex items-center gap-3">
            <img :src="contacts[0]?.avatar" class="h-10 w-10 rounded-full" />
            <div>
              <p class="font-medium text-slate-800 dark:text-slate-100">{{ contacts[0]?.name }}</p>
              <p class="text-xs text-emerald-600">Online</p>
            </div>
          </div>
        </div>

        <!-- Messages -->
        <div class="flex-1 space-y-3 p-4">
          <div
            v-for="message in messages"
            :key="message.id"
            class="flex"
            :class="message.sender === 'me' ? 'justify-end' : 'justify-start'"
          >
            <div
              class="max-w-[70%] rounded-2xl px-4 py-2"
              :class="message.sender === 'me' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'"
            >
              <p class="text-sm">{{ message.content }}</p>
              <p class="mt-1 text-[10px] opacity-70">{{ message.time }}</p>
            </div>
          </div>
        </div>

        <!-- Input -->
        <div class="border-t border-slate-100 p-4 dark:border-slate-800">
          <div class="flex gap-2">
            <input
              v-model="newMessage"
              type="text"
              placeholder="Type a message..."
              class="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-slate-900"
              @keyup.enter="sendMessage"
            />
            <button
              @click="sendMessage"
              class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary/90"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  contacts: any[];
  messages: any[];
}>();

const emit = defineEmits<{
  (e: 'sendMessage', message: string): void;
}>();

const newMessage = ref('');

const sendMessage = () => {
  if (newMessage.value.trim()) {
    emit('sendMessage', newMessage.value);
    newMessage.value = '';
  }
};
</script>

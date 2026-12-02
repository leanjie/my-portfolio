<script setup lang="ts">
import { 
  Home, 
  User, 
  Code2, 
  Briefcase, 
  BookOpen, 
  Mail, 
  FileText 
} from 'lucide-vue-next';

const props = defineProps<{
  activeSection: string;
}>();

const emit = defineEmits<{
  (e: 'navigate', section: string): void;
  (e: 'open-cv'): void;
  (e: 'open-contact'): void;
}>();

const navItems = [
  { id: 'hero', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About Me' },
  { id: 'skills', icon: Code2, label: 'Skills' },
  { id: 'projects', icon: Briefcase, label: 'Projects' },
  { id: 'blogs', icon: BookOpen, label: 'Blogs & Articles' },
];
</script>

<template>
  <aside 
    aria-label="Quick Navigation"
    class="fixed left-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-3 p-2 bg-[#161f2b]/90 backdrop-blur-md border border-slate-700/60 rounded-full shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)] cyan-glow"
  >
    <!-- Section Nav Items -->
    <button
      v-for="item in navItems"
      :key="item.id"
      @click="emit('navigate', item.id)"
      class="group relative p-2.5 rounded-full transition-all duration-200 cursor-pointer"
      :class="activeSection === item.id 
        ? 'bg-[#00e5c9] text-[#0f1722] shadow-[0_0_12px_rgba(0,229,201,0.5)]' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800/80'"
      :aria-label="item.label"
    >
      <component :is="item.icon" class="w-4 h-4 transition-transform group-hover:scale-110" />

      <!-- Floating Tooltip -->
      <span class="absolute left-14 px-2.5 py-1 bg-[#101721] text-xs font-medium text-slate-200 rounded-md border border-slate-700 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity shadow-lg whitespace-nowrap">
        {{ item.label }}
      </span>
    </button>

    <div class="w-5 h-px bg-slate-700/80 my-1"></div>

    <!-- CV Action -->
    <button
      @click="emit('open-cv')"
      class="group relative p-2.5 rounded-full text-slate-400 hover:text-[#00e5c9] hover:bg-slate-800/80 transition-all cursor-pointer"
      aria-label="View Resume / CV"
    >
      <FileText class="w-4 h-4 transition-transform group-hover:scale-110" />
      <span class="absolute left-14 px-2.5 py-1 bg-[#101721] text-xs font-medium text-slate-200 rounded-md border border-slate-700 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity shadow-lg whitespace-nowrap">
        Curriculum Vitae
      </span>
    </button>

    <!-- Contact Action -->
    <button
      @click="emit('open-contact')"
      class="group relative p-2.5 rounded-full text-slate-400 hover:text-[#00e5c9] hover:bg-slate-800/80 transition-all cursor-pointer"
      aria-label="Contact Leanjie"
    >
      <Mail class="w-4 h-4 transition-transform group-hover:scale-110" />
      <span class="absolute left-14 px-2.5 py-1 bg-[#101721] text-xs font-medium text-slate-200 rounded-md border border-slate-700 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity shadow-lg whitespace-nowrap">
        Let's Talk
      </span>
    </button>
  </aside>
</template>

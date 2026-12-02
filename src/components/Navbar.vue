<script setup lang="ts">
import { ref } from 'vue';
import { 
  Code2, 
  Search, 
  Github, 
  Linkedin, 
  Mail, 
  Menu, 
  X,
  FileText
} from 'lucide-vue-next';

const props = defineProps<{
  activeSection: string;
  searchQuery: string;
}>();

const emit = defineEmits<{
  (e: 'navigate', section: string): void;
  (e: 'update:searchQuery', val: string): void;
  (e: 'open-cv'): void;
  (e: 'open-contact'): void;
}>();

const isMobileMenuOpen = ref(false);

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'blogs', label: 'Blogs' },
];

function handleNavClick(id: string) {
  emit('navigate', id);
  isMobileMenuOpen.value = false;
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-[#121822]/90 backdrop-blur-md border-b border-slate-800/80 transition-all duration-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
      
      <!-- Brand Zone -->
      <a 
        href="#hero" 
        @click.prevent="handleNavClick('hero')" 
        class="flex items-center gap-2 group whitespace-nowrap shrink-0 text-slate-100 hover:text-white transition-colors"
      >
        <span class="text-[#00e5c9] font-mono text-xl font-bold transition-transform group-hover:scale-110">&lt;/&gt;</span>
        <span class="font-bold tracking-tight text-lg sm:text-xl font-sans">Leanjie<span class="text-slate-400 font-normal">Beltran</span></span>
      </a>

      <!-- Desktop Nav Links -->
      <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
        <a 
          v-for="link in navLinks" 
          :key="link.id" 
          :href="`#${link.id}`"
          @click.prevent="handleNavClick(link.id)"
          class="relative py-1.5 transition-colors hover:text-[#00e5c9]"
          :class="activeSection === link.id ? 'text-[#00e5c9] font-semibold' : 'text-slate-300'"
        >
          {{ link.label }}
          <span 
            v-if="activeSection === link.id" 
            class="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00e5c9] rounded-full shadow-[0_0_8px_#00e5c9]"
          ></span>
        </a>
      </nav>

      <!-- Center/Right Search Bar & Actions -->
      <div class="flex items-center gap-3">
        <!-- Search Input -->
        <div class="relative hidden sm:block w-40 md:w-52 lg:w-60">
          <input 
            type="text" 
            :value="searchQuery"
            @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
            placeholder="Search projects, skills..."
            class="w-full bg-[#18212c] border border-slate-700/80 rounded-full pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-[#00e5c9] focus:ring-1 focus:ring-[#00e5c9] transition-all"
          />
          <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
        </div>

        <!-- Social & Direct Links -->
        <div class="hidden lg:flex items-center gap-2 border-l border-slate-800 pl-3">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="p-2 text-slate-400 hover:text-[#00e5c9] transition-colors rounded-lg hover:bg-slate-800/50"
            title="GitHub"
          >
            <Github class="w-4 h-4" />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="p-2 text-slate-400 hover:text-[#00e5c9] transition-colors rounded-lg hover:bg-slate-800/50"
            title="LinkedIn"
          >
            <Linkedin class="w-4 h-4" />
          </a>
          <a 
            href="mailto:ldbeltran@dswd.gov.ph" 
            class="p-2 text-slate-400 hover:text-[#00e5c9] transition-colors rounded-lg hover:bg-slate-800/50"
            title="Send Email"
          >
            <Mail class="w-4 h-4" />
          </a>
        </div>

        <!-- Download CV Action -->
        <button 
          @click="emit('open-cv')"
          class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-700 text-xs font-medium text-slate-200 hover:text-white hover:border-[#00e5c9] hover:bg-[#00e5c9]/10 transition-all cursor-pointer whitespace-nowrap"
        >
          <FileText class="w-3.5 h-3.5 text-[#00e5c9]" />
          <span>Resume / CV</span>
        </button>

        <!-- Primary CTA "Let's Talk" -->
        <button 
          @click="emit('open-contact')"
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#00e5c9] text-[#0f1722] text-xs font-bold hover:bg-[#0dd3ba] hover:shadow-[0_0_16px_rgba(0,229,201,0.4)] transition-all cursor-pointer whitespace-nowrap"
        >
          <span>Let's Talk</span>
        </button>

        <!-- Mobile Menu Button -->
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen" 
          class="md:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
          aria-label="Toggle navigation"
        >
          <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>

    </div>

    <!-- Mobile Navigation Drawer -->
    <div 
      v-if="isMobileMenuOpen" 
      class="md:hidden bg-[#151d27] border-b border-slate-800 px-4 pt-3 pb-5 space-y-3"
    >
      <div class="relative w-full mb-3">
        <input 
          type="text" 
          :value="searchQuery"
          @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
          placeholder="Search projects, skills..."
          class="w-full bg-[#1e293b] border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-[#00e5c9]"
        />
        <Search class="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
      </div>

      <div class="flex flex-col space-y-1">
        <a 
          v-for="link in navLinks" 
          :key="link.id" 
          :href="`#${link.id}`"
          @click.prevent="handleNavClick(link.id)"
          class="px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="activeSection === link.id ? 'bg-[#00e5c9]/15 text-[#00e5c9]' : 'text-slate-300 hover:bg-slate-800'"
        >
          {{ link.label }}
        </a>
      </div>

      <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <button 
          @click="emit('open-cv'); isMobileMenuOpen = false"
          class="text-xs text-slate-300 flex items-center gap-1.5 py-1.5"
        >
          <FileText class="w-4 h-4 text-[#00e5c9]" />
          <span>View Curriculum Vitae</span>
        </button>
        <div class="flex items-center gap-3 text-slate-400">
          <a href="mailto:ldbeltran@dswd.gov.ph" class="hover:text-[#00e5c9]"><Mail class="w-4 h-4" /></a>
          <a href="https://github.com" target="_blank" class="hover:text-[#00e5c9]"><Github class="w-4 h-4" /></a>
          <a href="https://linkedin.com" target="_blank" class="hover:text-[#00e5c9]"><Linkedin class="w-4 h-4" /></a>
        </div>
      </div>
    </div>
  </header>
</template>

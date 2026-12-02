<script setup lang="ts">
import { Code2, Heart, Mail, Github, Linkedin, ArrowUp } from 'lucide-vue-next';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

const emit = defineEmits<{
  (e: 'navigate', section: string): void;
  (e: 'open-cv'): void;
  (e: 'open-contact'): void;
}>();

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

<template>
  <footer class="bg-[#0e141c] border-t border-slate-800 text-slate-400 py-12 text-xs">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
        
        <!-- Brand & Title -->
        <div class="flex flex-col items-center md:items-start text-center md:text-left">
          <div class="flex items-center gap-2 text-slate-100 font-bold text-base">
            <span class="text-[#00e5c9] font-mono text-lg font-bold">&lt;/&gt;</span>
            <span>{{ DEVELOPER_PROFILE.name }}</span>
          </div>
          <p class="text-xs text-slate-400 mt-1 font-mono">
            {{ DEVELOPER_PROFILE.title }} · 9 Years in Production
          </p>
        </div>

        <!-- Quick Links -->
        <nav class="flex flex-wrap items-center justify-center gap-5 text-slate-300 font-medium">
          <button @click="emit('navigate', 'hero')" class="hover:text-[#00e5c9] transition-colors cursor-pointer">Home</button>
          <button @click="emit('navigate', 'about')" class="hover:text-[#00e5c9] transition-colors cursor-pointer">About</button>
          <button @click="emit('navigate', 'skills')" class="hover:text-[#00e5c9] transition-colors cursor-pointer">Skills</button>
          <button @click="emit('navigate', 'projects')" class="hover:text-[#00e5c9] transition-colors cursor-pointer">Projects</button>
          <button @click="emit('navigate', 'blogs')" class="hover:text-[#00e5c9] transition-colors cursor-pointer">Blogs</button>
          <button @click="emit('open-cv')" class="hover:text-[#00e5c9] transition-colors cursor-pointer">Curriculum Vitae</button>
        </nav>

        <!-- Back to Top -->
        <button 
          @click="scrollToTop"
          class="p-2.5 rounded-full bg-slate-800/80 hover:bg-[#00e5c9] hover:text-[#0f1722] text-slate-300 transition-all cursor-pointer border border-slate-700/60 shadow-sm"
          title="Back to Top"
        >
          <ArrowUp class="w-4 h-4" />
        </button>

      </div>

      <!-- Bottom Credits -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
        <div>
          &copy; {{ new Date().getFullYear() }} {{ DEVELOPER_PROFILE.name }}. All rights reserved.
        </div>
        <div class="flex items-center gap-4">
          <a href="mailto:ldbeltran@dswd.gov.ph" class="hover:text-[#00e5c9] transition-colors flex items-center gap-1">
            <Mail class="w-3.5 h-3.5" />
            <span>ldbeltran@dswd.gov.ph</span>
          </a>
          <span>·</span>
          <span>VueJS · Tailwind CSS</span>
        </div>
      </div>

    </div>
  </footer>
</template>

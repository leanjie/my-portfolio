<script setup lang="ts">
import { X, ExternalLink, CheckCircle2, ShieldCheck, Cpu, Database, Layers, ArrowRight } from 'lucide-vue-next';
import type { ProjectItem } from '../data/portfolioData';

defineProps<{
  project: ProjectItem | null;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'contact-about-project', projectTitle: string): void;
}>();
</script>

<template>
  <div 
    v-if="isOpen && project" 
    class="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    @click.self="emit('close')"
  >
    <div 
      class="bg-[#141d27] border border-slate-700 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200"
      role="dialog"
      aria-modal="true"
    >
      <!-- Close Button -->
      <button 
        @click="emit('close')"
        class="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-slate-600"
        aria-label="Close modal"
      >
        <X class="w-5 h-5" />
      </button>

      <!-- Modal Hero Image -->
      <div class="relative h-64 sm:h-80 w-full bg-slate-900 overflow-hidden">
        <img 
          :src="project.image" 
          :alt="project.title" 
          class="w-full h-full object-cover"
          referrerpolicy="no-referrer"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-[#141d27] via-[#141d27]/40 to-transparent"></div>
        
        <!-- Client & Category Badges -->
        <div class="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="text-xs font-mono text-[#00e5c9] bg-[#00e5c9]/15 px-3 py-1 rounded-full border border-[#00e5c9]/30">
              {{ project.categoryLabel }}
            </span>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-white mt-2 tracking-tight">
              {{ project.title }}
            </h3>
            <p class="text-xs text-slate-300 font-mono mt-0.5">
              Client: {{ project.client }} · Role: {{ project.role }}
            </p>
          </div>
        </div>
      </div>

      <!-- Modal Body -->
      <div class="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
        
        <!-- Impact Metrics Bar -->
        <div class="grid grid-cols-3 gap-3 p-4 bg-[#182330] rounded-xl border border-slate-800">
          <div 
            v-for="metric in project.impactMetrics" 
            :key="metric.label"
            class="text-center"
          >
            <div class="text-xl sm:text-2xl font-black text-[#00e5c9] font-mono tabular-nums">
              {{ metric.value }}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">{{ metric.label }}</div>
          </div>
        </div>

        <!-- Overview -->
        <div>
          <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
            <Layers class="w-4 h-4 text-[#00e5c9]" />
            <span>Project Overview &amp; Context</span>
          </h4>
          <p class="text-sm text-slate-300 leading-relaxed font-light">
            {{ project.fullOverview }}
          </p>
        </div>

        <!-- Tech Stack Used -->
        <div>
          <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-2.5 flex items-center gap-2">
            <Cpu class="w-4 h-4 text-[#00e5c9]" />
            <span>Technologies &amp; Architecture</span>
          </h4>
          <div class="flex flex-wrap gap-2 mb-3">
            <span 
              v-for="tech in project.techStack" 
              :key="tech"
              class="px-3 py-1 rounded-lg bg-slate-800/90 text-xs font-mono text-slate-200 border border-slate-700/80"
            >
              {{ tech }}
            </span>
          </div>
          <div class="p-3.5 bg-slate-900/80 rounded-lg border border-slate-800 text-xs text-slate-300 font-mono leading-relaxed">
            <span class="text-[#00e5c9] font-bold">Architecture: </span>
            {{ project.architecture }}
          </div>
        </div>

        <!-- Key Engineering Highlights -->
        <div>
          <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-2.5 flex items-center gap-2">
            <CheckCircle2 class="w-4 h-4 text-[#00e5c9]" />
            <span>Key Engineering Highlights &amp; Solved Challenges</span>
          </h4>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-300">
            <li 
              v-for="(highlight, idx) in project.keyHighlights" 
              :key="idx"
              class="flex items-start gap-2.5"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-[#00e5c9] mt-2 shrink-0"></span>
              <span>{{ highlight }}</span>
            </li>
          </ul>
        </div>

      </div>

      <!-- Modal Footer -->
      <div class="p-6 bg-[#101721] border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div class="text-xs text-slate-400">
          Engineered by <strong class="text-white">Leanjie D. Beltran</strong> · 9 Years Expertise
        </div>
        <div class="flex items-center gap-3">
          <button 
            @click="emit('close')"
            class="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button 
            @click="emit('contact-about-project', project.title)"
            class="px-5 py-2 rounded-xl text-xs font-bold bg-[#00e5c9] text-[#0f1722] hover:bg-[#0dd3ba] transition-all cursor-pointer flex items-center gap-2"
          >
            <span>Discuss Similar Project</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

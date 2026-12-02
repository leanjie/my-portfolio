<script setup lang="ts">
import { ref } from 'vue';
import { X, Share2, Calendar, Clock, User, Check, ArrowLeft } from 'lucide-vue-next';
import type { BlogPost } from '../data/portfolioData';

const props = defineProps<{
  article: BlogPost | null;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const isCopied = ref(false);

function handleShare() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href);
    isCopied.value = true;
    setTimeout(() => {
      isCopied.value = false;
    }, 2000);
  }
}
</script>

<template>
  <div 
    v-if="isOpen && article" 
    class="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    @click.self="emit('close')"
  >
    <div 
      class="bg-[#141d27] border border-slate-700 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 my-auto"
      role="dialog"
      aria-modal="true"
    >
      <!-- Top Action Bar -->
      <div class="px-6 py-4 bg-[#101721] border-b border-slate-800 flex items-center justify-between">
        <button 
          @click="emit('close')"
          class="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#00e5c9] transition-colors cursor-pointer"
        >
          <ArrowLeft class="w-4 h-4" />
          <span>Back to Articles</span>
        </button>

        <div class="flex items-center gap-2">
          <!-- Share button matching reference layout -->
          <button 
            @click="handleShare"
            class="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            :title="isCopied ? 'Link Copied!' : 'Share article'"
          >
            <Check v-if="isCopied" class="w-4 h-4 text-[#00e5c9]" />
            <Share2 v-else class="w-4 h-4" />
          </button>
          
          <button 
            @click="emit('close')"
            class="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Article Scroll Container -->
      <div class="max-h-[80vh] overflow-y-auto p-6 sm:p-10 space-y-6">
        
        <!-- Category & Title -->
        <div>
          <span class="text-xs font-mono text-[#00e5c9] uppercase tracking-wider">
            {{ article.category }}
          </span>
          <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mt-2 tracking-tight leading-tight">
            {{ article.title }}
          </h1>
          <p class="text-sm text-slate-400 mt-2 font-light">
            {{ article.subtitle }}
          </p>
        </div>

        <!-- Metadata Strip Matching Reference Right Screen -->
        <div class="flex flex-wrap items-center gap-4 py-3 border-y border-slate-800 text-xs text-slate-400 font-mono">
          <div class="flex items-center gap-1.5">
            <User class="w-3.5 h-3.5 text-[#00e5c9]" />
            <span>Text: <strong class="text-slate-200">{{ article.author }}</strong></span>
          </div>
          <span class="text-slate-600">·</span>
          <div class="flex items-center gap-1.5">
            <Calendar class="w-3.5 h-3.5 text-slate-500" />
            <span>Date: {{ article.date }}</span>
          </div>
          <span class="text-slate-600">·</span>
          <div class="flex items-center gap-1.5">
            <Clock class="w-3.5 h-3.5 text-slate-500" />
            <span>Read: {{ article.readTime }}</span>
          </div>
        </div>

        <!-- Article Featured Image Matching Reference Layout -->
        <div class="relative w-full rounded-2xl overflow-hidden aspect-[16/9] sm:aspect-[21/9] bg-slate-900 border border-slate-700/60 shadow-xl">
          <img 
            :src="article.image" 
            :alt="article.title" 
            class="w-full h-full object-cover"
            referrerpolicy="no-referrer"
          />
        </div>

        <!-- Article Body -->
        <div class="prose prose-invert max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-6 pt-2 font-light">
          
          <p class="text-slate-200 text-base leading-relaxed border-l-2 border-[#00e5c9] pl-4 italic">
            {{ article.excerpt }}
          </p>

          <div v-for="(section, idx) in article.content" :key="idx" class="space-y-3 pt-2">
            <h3 class="text-lg sm:text-xl font-bold text-[#00e5c9] tracking-tight">
              {{ section.heading }}
            </h3>
            <p v-for="(paragraph, pIdx) in section.paragraphs" :key="pIdx" class="text-slate-300 leading-relaxed">
              {{ paragraph }}
            </p>
          </div>

        </div>

        <!-- Author Signature Card -->
        <div class="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
          <div>
            <div class="text-xs text-slate-400">Written by</div>
            <div class="text-sm font-bold text-white">{{ article.author }}</div>
            <div class="text-xs text-slate-400 font-mono">Senior Full-Stack Developer · 9 Years Experience</div>
          </div>
          <button 
            @click="emit('close')"
            class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            Close Reader
          </button>
        </div>

      </div>

    </div>
  </div>
</template>

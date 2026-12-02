<script setup lang="ts">
import { Code2, Terminal, Sparkles, CheckCircle2 } from 'lucide-vue-next';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

defineProps<{
  workspaceImgUrl: string;
}>();

const emit = defineEmits<{
  (e: 'scroll-to-skills'): void;
}>();
</script>

<template>
  <section id="about" class="relative py-16 lg:py-24 topo-pattern border-t border-slate-800/60 overflow-hidden">
    
    <!-- Top Pill Badge [ About Me ] -->
    <div class="flex flex-col items-center mb-12">
      <div class="inline-flex items-center px-6 py-1.5 rounded-full border-2 border-[#00e5c9] bg-[#121822]/90 shadow-[0_0_16px_rgba(0,229,201,0.3)]">
        <span class="text-sm sm:text-base font-bold text-slate-100 tracking-wider">About Me</span>
      </div>
    </div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- 2-Column Grid: Code Editor on Left, Workspace Setup on Right -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <!-- Left: Code Container (7 cols) -->
        <div class="lg:col-span-7">
          <div class="bg-[#101721] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden group">
            
            <!-- Window Titlebar with 3 dots -->
            <div class="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-rose-500/80"></span>
                <span class="w-3 h-3 rounded-full bg-amber-500/80"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                <span class="text-xs font-mono text-slate-400 ml-2">leanjie-beltran.vue</span>
              </div>
              <div class="text-[11px] font-mono text-[#00e5c9]/80 flex items-center gap-1.5">
                <Terminal class="w-3 h-3" />
                <span>9_years_exp</span>
              </div>
            </div>

            <!-- Code Content with <p> formatting matching reference design -->
            <div class="font-mono text-xs sm:text-sm text-slate-300 space-y-3 leading-relaxed">
              <div class="text-slate-500 select-none">&lt;p&gt;</div>
              
              <div class="pl-4">
                <p class="text-[#00e5c9] font-bold text-base mb-2">Hello!</p>
                <p class="text-slate-200">
                  My name is <span class="text-white font-semibold">Leanjie</span> and I specialize in web development that utilizes 
                  <span class="text-[#42b883] font-semibold">VueJS</span>, 
                  <span class="text-[#38bdf8] font-semibold">NextJS</span>, 
                  <span class="text-[#00e5c9] font-semibold">Tailwind</span>, 
                  <span class="text-[#f7df1e] font-semibold">JavaScript</span>, 
                  <span class="text-[#ff2d20] font-semibold">PHP (Laravel &amp; CodeIgniter)</span>, 
                  <span class="text-[#22c55e] font-semibold">NodeJS</span>, 
                  <span class="text-[#00758f] font-semibold">MySQL</span>, and 
                  <span class="text-[#0ea5e9] font-semibold">SQLite</span>.
                </p>
              </div>

              <div class="pl-4 pt-1">
                <p class="text-slate-300">
                  I am a highly motivated individual and eternal optimist dedicated to writing clear, concise, robust code that works. Striving to never stop learning and improving.
                </p>
              </div>

              <div class="pl-4 pt-1">
                <p class="text-slate-300">
                  Over 9 years of engineering in high-stakes environments, I have spearheaded core web applications for 
                  <span class="text-[#38bdf8] font-semibold">DSWD (Department of Social Welfare and Development)</span>, built and maintained content management systems for premier Unilab brand portals 
                  (<span class="text-[#00e5c9]">PHCare</span>, <span class="text-[#00e5c9]">GynePro</span>, <span class="text-[#00e5c9]">Conzace</span>, <span class="text-[#00e5c9]">Neozep</span>), 
                  and developed high-volume e-commerce storefronts on <span class="text-[#f97316] font-semibold">Magento</span>.
                </p>
              </div>

              <div class="text-slate-500 select-none">&lt;/p&gt;</div>
            </div>

            <!-- Key Quick Pillars -->
            <div class="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div class="flex items-center gap-2 text-slate-300">
                <CheckCircle2 class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
                <span>Full-Stack Mastery</span>
              </div>
              <div class="flex items-center gap-2 text-slate-300">
                <CheckCircle2 class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
                <span>Government Scale</span>
              </div>
              <div class="flex items-center gap-2 text-slate-300">
                <CheckCircle2 class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
                <span>Brand CMS Delivery</span>
              </div>
            </div>

          </div>
        </div>

        <!-- Right: Workspace Setup Image (5 cols) -->
        <div class="lg:col-span-5 flex justify-center">
          <div class="relative w-full max-w-md rounded-2xl p-2 bg-gradient-to-br from-slate-700/50 via-slate-800/30 to-[#00e5c9]/30 shadow-2xl">
            <div class="relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-900 border border-slate-700/60 group">
              <img 
                :src="workspaceImgUrl" 
                alt="Leanjie Workspace Setup" 
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerpolicy="no-referrer"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#101721] via-transparent to-transparent opacity-60"></div>
              
              <!-- Subtle badge on photo -->
              <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-slate-300 font-mono bg-[#101721]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/60">
                <span>Manila, Philippines</span>
                <span class="text-[#00e5c9] flex items-center gap-1">
                  <span class="w-2 h-2 rounded-full bg-[#00e5c9] inline-block animate-pulse"></span>
                  Active Builder
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Vertical Connecting Line leading to Skills Section (matching reference) -->
      <div class="flex flex-col items-center mt-12 lg:mt-16">
        <button 
          @click="emit('scroll-to-skills')"
          class="group flex flex-col items-center focus:outline-none cursor-pointer"
          aria-label="Scroll to Skills section"
        >
          <!-- Hollow Cyan Circular Node -->
          <div class="w-5 h-5 rounded-full border-2 border-[#00e5c9] bg-[#121822] flex items-center justify-center shadow-[0_0_12px_#00e5c9] transition-transform group-hover:scale-125">
            <div class="w-1.5 h-1.5 rounded-full bg-[#00e5c9]"></div>
          </div>
          <!-- Vertical Line -->
          <div class="w-0.5 h-16 bg-gradient-to-b from-[#00e5c9] via-[#00e5c9]/60 to-transparent"></div>
        </button>
      </div>

    </div>
  </section>
</template>

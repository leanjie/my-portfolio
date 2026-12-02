<script setup lang="ts">
import { 
  Download, 
  Mail, 
  MapPin, 
  Briefcase, 
  CheckCircle2,
  ChevronDown
} from 'lucide-vue-next';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

defineProps<{
  avatarUrl: string;
}>();

const emit = defineEmits<{
  (e: 'open-cv'): void;
  (e: 'open-contact'): void;
  (e: 'scroll-to-about'): void;
}>();
</script>

<template>
  <section id="hero" class="relative pt-12 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
    
    <!-- Big Subtle Top Heading "Developer" as seen in reference image -->
    <div class="text-center mb-8 lg:mb-12 select-none">
      <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wider text-slate-100 uppercase opacity-90">
        Developer
      </h2>
      <div class="w-12 h-1 bg-[#00e5c9] mx-auto mt-2 rounded-full shadow-[0_0_12px_#00e5c9]"></div>
    </div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- 3-Column Grid Matching Reference Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <!-- Column 1: Left Rounded Profile Card (4 cols) -->
        <div class="lg:col-span-4 flex justify-center">
          <div class="w-full max-w-xs bg-[#16202c]/95 border-2 border-[#00e5c9] rounded-[2.5rem] p-6 shadow-[0_0_30px_-5px_rgba(0,229,201,0.25)] flex flex-col items-center text-center relative overflow-hidden group">
            
            <!-- Soft ambient cyan light behind avatar -->
            <div class="absolute -top-16 -left-16 w-40 h-40 bg-[#00e5c9]/15 rounded-full blur-2xl pointer-events-none"></div>

            <!-- Avatar with Cyan Border & Glow -->
            <div class="relative mb-4">
              <div class="w-32 h-32 rounded-full p-1 border-2 border-[#00e5c9] shadow-[0_0_16px_rgba(0,229,201,0.4)] overflow-hidden bg-slate-900">
                <img 
                  :src="avatarUrl" 
                  alt="Leanjie D. Beltran" 
                  class="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
                  referrerpolicy="no-referrer"
                />
              </div>
              <div class="absolute bottom-1 right-2 w-5 h-5 bg-[#00e5c9] rounded-full border-2 border-[#16202c] flex items-center justify-center shadow-sm" title="Available for projects">
                <span class="w-2 h-2 rounded-full bg-[#121822]"></span>
              </div>
            </div>

            <!-- Profile Info -->
            <h3 class="text-xl font-bold text-slate-100 tracking-tight">{{ DEVELOPER_PROFILE.name }}</h3>
            <p class="text-xs font-mono text-[#00e5c9] mt-0.5">{{ DEVELOPER_PROFILE.title }}</p>

            <!-- Details List -->
            <div class="w-full mt-4 pt-4 border-t border-slate-700/60 space-y-2 text-xs text-slate-300 text-left">
              <div class="flex items-center gap-2 truncate">
                <Mail class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
                <span class="truncate">{{ DEVELOPER_PROFILE.email }}</span>
              </div>
              <div class="flex items-center gap-2">
                <MapPin class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
                <span>{{ DEVELOPER_PROFILE.location }}</span>
              </div>
              <div class="flex items-center gap-2">
                <Briefcase class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
                <span>{{ DEVELOPER_PROFILE.availability }}</span>
              </div>
            </div>

            <!-- Download CV Button -->
            <button 
              @click="emit('open-cv')"
              class="w-full mt-6 py-2.5 px-4 rounded-full border border-[#00e5c9] text-xs font-bold text-slate-100 bg-[#00e5c9]/10 hover:bg-[#00e5c9] hover:text-[#0f1722] transition-all flex items-center justify-center gap-2 shadow-[0_0_12px_rgba(0,229,201,0.15)] cursor-pointer group/btn"
            >
              <span>Download CV</span>
              <Download class="w-3.5 h-3.5 transition-transform group-hover/btn:translate-y-0.5" />
            </button>

          </div>
        </div>

        <!-- Column 2: Center Headline & Pitch with Code Markup (5 cols) -->
        <div class="lg:col-span-5 flex flex-col justify-center space-y-4 text-left">
          
          <!-- Code tag opener -->
          <div class="text-slate-500 font-mono text-xs select-none">&lt;h1&gt;</div>

          <!-- Main Pitch -->
          <h1 class="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight leading-tight">
            Hey<br />
            I'm <span class="text-[#00e5c9] underline decoration-[#00e5c9]/40 underline-offset-8">Leanjie</span>,<br />
            Full-Stack Developer
          </h1>

          <!-- Code tag closer -->
          <div class="text-slate-500 font-mono text-xs select-none">&lt;/h1&gt;</div>

          <!-- Bio Paragraph with <p> code tags -->
          <div class="relative pl-2">
            <span class="text-slate-500 font-mono text-xs block select-none">&lt;p&gt;</span>
            <p class="text-sm md:text-base text-slate-300 leading-relaxed py-1.5 font-light">
              {{ DEVELOPER_PROFILE.bioShort }}
            </p>
            <span class="text-slate-500 font-mono text-xs block select-none">&lt;/p&gt;</span>
          </div>

          <!-- Primary Let's Talk CTA button -->
          <div class="pt-2">
            <button 
              @click="emit('open-contact')"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00e5c9] text-[#0f1722] text-sm font-extrabold hover:bg-[#0dd3ba] hover:shadow-[0_0_20px_rgba(0,229,201,0.5)] transition-all cursor-pointer"
            >
              <span>Let's Talk</span>
              <Mail class="w-4 h-4" />
            </button>
          </div>

        </div>

        <!-- Column 3: Right Stats Stack (3 cols) -->
        <div class="lg:col-span-3 flex lg:flex-col justify-around lg:justify-center gap-4">
          
          <div class="bg-[#17222f]/80 border border-slate-700/60 rounded-2xl p-5 text-center flex-1 lg:flex-initial transition-transform hover:-translate-y-1">
            <div class="text-3xl sm:text-4xl font-extrabold text-[#00e5c9] font-mono tabular-nums">9+</div>
            <div class="text-xs text-slate-300 font-medium mt-1">Years of Experience</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Continuous Production</div>
          </div>

          <div class="bg-[#17222f]/80 border border-slate-700/60 rounded-2xl p-5 text-center flex-1 lg:flex-initial transition-transform hover:-translate-y-1">
            <div class="text-3xl sm:text-4xl font-extrabold text-[#00e5c9] font-mono tabular-nums">15+</div>
            <div class="text-xs text-slate-300 font-medium mt-1">Core Tech & Tools</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Vue, Next, Laravel, Node</div>
          </div>

          <div class="bg-[#17222f]/80 border border-slate-700/60 rounded-2xl p-5 text-center flex-1 lg:flex-initial transition-transform hover:-translate-y-1">
            <div class="text-3xl sm:text-4xl font-extrabold text-[#00e5c9] font-mono tabular-nums">20+</div>
            <div class="text-xs text-slate-300 font-medium mt-1">Major Deployments</div>
            <div class="text-[10px] text-slate-400 mt-0.5">DSWD, Unilab Brands, Magento</div>
          </div>

        </div>

      </div>

      <!-- Vertical Connecting Line With Cyan Node leading to About Me (as in reference image) -->
      <div class="flex flex-col items-center mt-12 lg:mt-16">
        <button 
          @click="emit('scroll-to-about')"
          class="group flex flex-col items-center focus:outline-none cursor-pointer"
          aria-label="Scroll to About section"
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

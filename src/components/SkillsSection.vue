<script setup lang="ts">
import { ref, computed } from 'vue';
import { Code2, Database, Layout, Server, Sparkles, CheckCircle2, ChevronRight } from 'lucide-vue-next';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const props = defineProps<{
  searchQuery?: string;
}>();

const emit = defineEmits<{
  (e: 'scroll-to-projects'): void;
}>();

const activeTab = ref<'web' | 'backend'>('web');
const selectedSkill = ref<any | null>(null);

// Curated skills for the circular badges matching reference layout
const circularSkills = [
  { 
    id: 'html', 
    name: 'HTML5', 
    badge: '5', 
    category: 'frontend',
    color: '#e34f26', 
    bg: 'bg-[#e34f26]', 
    text: 'text-white', 
    years: 9,
    description: 'Semantic markup, accessible DOM structures, Web Components, and performance optimization.',
    projects: ['PHCare', 'GynePro', 'Conzace', 'Neozep', 'DSWD Portals']
  },
  { 
    id: 'css', 
    name: 'CSS3 / Tailwind', 
    badge: '3', 
    category: 'frontend',
    color: '#00e5c9', 
    bg: 'bg-[#00e5c9]', 
    text: 'text-[#0f1722]', 
    years: 9,
    description: 'Tailwind CSS utility architecture, responsive design systems, animations, and cross-browser layouts.',
    projects: ['All Brand Portals', 'DSWD Dashboards', 'Magento Storefront']
  },
  { 
    id: 'js', 
    name: 'JavaScript', 
    badge: 'JS', 
    category: 'frontend',
    color: '#f7df1e', 
    bg: 'bg-[#f7df1e]', 
    text: 'text-slate-900', 
    years: 9,
    description: 'Modern ES6+ asynchronous programming, TypeScript, event orchestration, and client state.',
    projects: ['Interactive Brand Quizzes', 'Dynamic Welfare Forms', 'Cart Pipelines']
  },
  { 
    id: 'vue', 
    name: 'VueJS', 
    badge: 'V', 
    category: 'frontend',
    color: '#42b883', 
    bg: 'bg-[#42b883]', 
    text: 'text-white', 
    years: 8,
    description: 'Vue 3 Composition API, reactive state management, Pinia, Vue Router, reusable UI kits.',
    projects: ['PHCare CMS Front', 'DSWD Realtime Web Apps', 'Neozep Ecosystem']
  },
  { 
    id: 'next', 
    name: 'NextJS', 
    badge: 'N', 
    category: 'frontend',
    color: '#0ea5e9', 
    bg: 'bg-[#0ea5e9]', 
    text: 'text-white', 
    years: 6,
    description: 'React/Next.js App Router, SSR, Server Components, API routes, and high-performance hydration.',
    projects: ['Conzace Campaign Hub', 'DSWD High-Speed Public Portals']
  },
  { 
    id: 'laravel', 
    name: 'PHP (Laravel)', 
    badge: 'PHP', 
    category: 'backend',
    color: '#ff2d20', 
    bg: 'bg-[#ff2d20]', 
    text: 'text-white', 
    years: 9,
    description: 'Eloquent ORM, authentication guards, queue workers, modular REST APIs, and enterprise caching.',
    projects: ['Brand CMS Backends', 'DSWD Core Management Server']
  },
  { 
    id: 'codeigniter', 
    name: 'CodeIgniter', 
    badge: 'CI', 
    category: 'backend',
    color: '#ee4326', 
    bg: 'bg-[#ee4326]', 
    text: 'text-white', 
    years: 8,
    description: 'Lightweight PHP MVC architecture, rapid micro-backends, and legacy system modernization.',
    projects: ['DSWD Regional Microservices', 'High-Speed Brand API Relays']
  },
  { 
    id: 'nodejs', 
    name: 'NodeJS', 
    badge: 'Node', 
    category: 'backend',
    color: '#22c55e', 
    bg: 'bg-[#22c55e]', 
    text: 'text-slate-950', 
    years: 7,
    description: 'Express microservices, background job schedulers, asynchronous batch data processors.',
    projects: ['DSWD Data Sync Engine', 'Real-Time Magento Inventory Feeds']
  },
  { 
    id: 'mysql', 
    name: 'MySQL', 
    badge: 'SQL', 
    category: 'database',
    color: '#00758f', 
    bg: 'bg-[#00758f]', 
    text: 'text-white', 
    years: 9,
    description: 'Relational database schema modeling, composite index tuning, ACID transactions, and query plans.',
    projects: ['DSWD 3M+ Beneficiary Records', 'Magento Multi-Warehouse DB', 'Brand CMS DB']
  },
  { 
    id: 'sqlite', 
    name: 'SQLite', 
    badge: 'LITE', 
    category: 'database',
    color: '#38bdf8', 
    bg: 'bg-[#38bdf8]', 
    text: 'text-slate-900', 
    years: 7,
    description: 'Local caching layer, field worker offline synchronization, embedded fast queries.',
    projects: ['DSWD Provincial Field Kits', 'Offline Welfare Survey Handlers']
  },
  { 
    id: 'magento', 
    name: 'Magento', 
    badge: 'M', 
    category: 'platform',
    color: '#f97316', 
    bg: 'bg-[#f97316]', 
    text: 'text-white', 
    years: 6,
    description: 'Enterprise e-commerce architecture, custom extension development, checkout & ERP integration.',
    projects: ['Enterprise Multi-Vendor Commerce Platform']
  }
];

const displayedSkills = computed(() => {
  if (props.searchQuery && props.searchQuery.trim()) {
    const q = props.searchQuery.toLowerCase();
    return circularSkills.filter(s => 
      s.name.toLowerCase().includes(q) || 
      s.description.toLowerCase().includes(q) ||
      s.projects.some(p => p.toLowerCase().includes(q))
    );
  }
  if (activeTab.value === 'web') {
    return circularSkills.filter(s => s.category === 'frontend');
  }
  return circularSkills.filter(s => s.category === 'backend' || s.category === 'database' || s.category === 'platform');
});
</script>

<template>
  <section id="skills" class="relative py-16 lg:py-24 border-t border-slate-800/60 overflow-hidden">
    
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Center Glowing Cyan Code Icon </ > (Matching Reference Design) -->
      <div class="flex justify-center mb-4">
        <div class="text-[#00e5c9] text-3xl sm:text-4xl font-mono font-bold tracking-tight shadow-[0_0_20px_rgba(0,229,201,0.5)] px-4 py-1 border border-[#00e5c9]/30 rounded-xl bg-[#141d27]">
          &lt;/&gt;
        </div>
      </div>

      <!-- Section Title & Subtitle -->
      <div class="text-center mb-10">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          Skills
        </h2>
        <p class="text-xs sm:text-sm text-slate-400 mt-2 font-light max-w-lg mx-auto">
          I am striving to never stop learning and improving. 9 years of production expertise across frontend, backend, and databases.
        </p>
      </div>

      <!-- 2 Category Filter Buttons Matching Reference Layout -->
      <div class="flex justify-center mb-12">
        <div class="inline-flex p-1 bg-[#151e29] border border-slate-700/80 rounded-2xl gap-2 shadow-lg">
          <button
            @click="activeTab = 'web'"
            class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2"
            :class="activeTab === 'web' 
              ? 'bg-[#00e5c9] text-[#0f1722] shadow-[0_0_12px_rgba(0,229,201,0.4)]' 
              : 'text-slate-300 hover:text-white hover:bg-slate-800/50'"
          >
            <Layout class="w-4 h-4" />
            <span>Web Development</span>
            <span class="text-[10px] opacity-80">(NextJS · VueJS · Tailwind · JS)</span>
          </button>

          <button
            @click="activeTab = 'backend'"
            class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2"
            :class="activeTab === 'backend' 
              ? 'bg-[#00e5c9] text-[#0f1722] shadow-[0_0_12px_rgba(0,229,201,0.4)]' 
              : 'text-slate-300 hover:text-white hover:bg-slate-800/50'"
          >
            <Server class="w-4 h-4" />
            <span>App &amp; Backend Development</span>
            <span class="text-[10px] opacity-80">(PHP · Laravel · NodeJS · MySQL)</span>
          </button>
        </div>
      </div>

      <!-- Circular Badges Grid (Faithfully replicating the circular badges from reference) -->
      <div class="flex flex-wrap items-center justify-center gap-6 sm:gap-8 max-w-4xl mx-auto py-4">
        
        <div 
          v-for="skill in displayedSkills"
          :key="skill.id"
          @click="selectedSkill = skill"
          class="flex flex-col items-center group cursor-pointer transition-transform duration-200 hover:-translate-y-2 focus:outline-none"
          tabindex="0"
          :title="`Click to inspect ${skill.name}`"
        >
          <!-- Circular Badge with Brand Fill and Icon/Letter -->
          <div 
            class="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(0,229,201,0.4)] border-2 border-slate-700/60"
            :class="[skill.bg, skill.text]"
          >
            <span class="text-sm sm:text-base font-black font-mono tracking-tighter">{{ skill.badge }}</span>
          </div>

          <!-- Label below circle -->
          <span class="mt-2.5 text-xs font-semibold text-slate-300 group-hover:text-[#00e5c9] transition-colors text-center">
            {{ skill.name }}
          </span>
          <span class="text-[10px] text-slate-500 font-mono tabular-nums">{{ skill.years }} yrs</span>
        </div>

      </div>

      <!-- Detail Card for Clicked Skill -->
      <div 
        v-if="selectedSkill" 
        class="mt-10 max-w-2xl mx-auto bg-[#17222f] border border-[#00e5c9]/50 rounded-2xl p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-200"
      >
        <button 
          @click="selectedSkill = null"
          class="absolute top-4 right-4 text-slate-400 hover:text-white text-xs px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 cursor-pointer"
        >
          Close &times;
        </button>

        <div class="flex items-start gap-4">
          <div 
            class="w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-bold font-mono text-xs border border-slate-600"
            :class="[selectedSkill.bg, selectedSkill.text]"
          >
            {{ selectedSkill.badge }}
          </div>
          <div class="flex-1 pr-6">
            <div class="flex items-center gap-2">
              <h4 class="text-base font-bold text-white">{{ selectedSkill.name }}</h4>
              <span class="text-[11px] font-mono text-[#00e5c9] bg-[#00e5c9]/10 px-2 py-0.5 rounded-full">
                {{ selectedSkill.years }} Years In Production
              </span>
            </div>
            <p class="text-xs text-slate-300 mt-2 leading-relaxed">
              {{ selectedSkill.description }}
            </p>
            <div class="mt-3 pt-3 border-t border-slate-700/60 flex flex-wrap items-center gap-1.5 text-[11px]">
              <span class="text-slate-400">Used in:</span>
              <span 
                v-for="p in selectedSkill.projects" 
                :key="p"
                class="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]"
              >
                {{ p }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Connecting Node down to Projects -->
      <div class="flex flex-col items-center mt-12 lg:mt-16">
        <button 
          @click="emit('scroll-to-projects')"
          class="group flex flex-col items-center focus:outline-none cursor-pointer"
          aria-label="Scroll to Projects section"
        >
          <div class="w-5 h-5 rounded-full border-2 border-[#00e5c9] bg-[#121822] flex items-center justify-center shadow-[0_0_12px_#00e5c9] transition-transform group-hover:scale-125">
            <div class="w-1.5 h-1.5 rounded-full bg-[#00e5c9]"></div>
          </div>
          <div class="w-0.5 h-16 bg-gradient-to-b from-[#00e5c9] via-[#00e5c9]/60 to-transparent"></div>
        </button>
      </div>

    </div>
  </section>
</template>

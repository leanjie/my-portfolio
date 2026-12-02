<script setup lang="ts">
import { ref, computed } from 'vue';
import { 
  Briefcase, 
  ArrowUpRight, 
  Layers, 
  ExternalLink, 
  Building2, 
  ShoppingCart, 
  Landmark 
} from 'lucide-vue-next';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

const props = defineProps<{
  searchQuery?: string;
}>();

const emit = defineEmits<{
  (e: 'select-project', project: ProjectItem): void;
  (e: 'scroll-to-blogs'): void;
}>();

const currentCategory = ref<string>('all');

const categories = [
  { id: 'all', label: 'All Projects', count: 6 },
  { id: 'brand_cms', label: 'Brand Websites & CMS', count: 4, sub: 'PHCare, GynePro, Conzace, Neozep' },
  { id: 'ecommerce', label: 'Magento E-Commerce', count: 1, sub: 'High-Scale Storefront' },
  { id: 'web_app', label: 'DSWD Web Applications', count: 1, sub: 'Government Portals' },
];

const filteredProjects = computed(() => {
  let list = PROJECTS;

  if (currentCategory.value !== 'all') {
    list = list.filter(p => p.category === currentCategory.value);
  }

  if (props.searchQuery && props.searchQuery.trim()) {
    const q = props.searchQuery.toLowerCase();
    list = list.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.client.toLowerCase().includes(q) ||
      p.techStack.some(t => t.toLowerCase().includes(q))
    );
  }

  return list;
});
</script>

<template>
  <section id="projects" class="relative py-16 lg:py-24 border-t border-slate-800/60 topo-pattern overflow-hidden">
    
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Section Header -->
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00e5c9]/10 border border-[#00e5c9]/30 text-[#00e5c9] text-xs font-mono mb-3">
          <Briefcase class="w-3.5 h-3.5" />
          <span>Proven Portfolio Record</span>
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          Featured Projects &amp; Case Studies
        </h2>
        <p class="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl mx-auto font-light">
          Brand websites with content management (PHCare, GynePro, Conzace, Neozep), enterprise e-commerce on Magento, and nationwide DSWD web systems.
        </p>
      </div>

      <!-- Filter Controls -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-10">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="currentCategory = cat.id"
          class="px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap"
          :class="currentCategory === cat.id
            ? 'bg-[#00e5c9] text-[#0f1722] font-bold shadow-[0_0_12px_rgba(0,229,201,0.3)]'
            : 'bg-[#16202c] text-slate-300 hover:text-white border border-slate-700/60 hover:border-slate-500'"
        >
          <span>{{ cat.label }}</span>
          <span class="ml-1.5 opacity-70">({{ cat.count }})</span>
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <div 
          v-for="project in filteredProjects" 
          :key="project.id"
          @click="emit('select-project', project)"
          class="bg-[#151f2b] border border-slate-700/70 rounded-2xl overflow-hidden shadow-lg group hover:border-[#00e5c9]/60 hover:shadow-[0_0_24px_rgba(0,229,201,0.2)] transition-all duration-300 flex flex-col cursor-pointer"
        >
          <!-- Card Image Container -->
          <div class="relative aspect-video w-full overflow-hidden bg-slate-900">
            <img 
              :src="project.image" 
              :alt="project.title" 
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerpolicy="no-referrer"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#151f2b] via-transparent to-transparent opacity-80"></div>
            
            <!-- Category Badge -->
            <div class="absolute top-3 left-3">
              <span class="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[#101721]/90 backdrop-blur-md text-[#00e5c9] border border-[#00e5c9]/30">
                {{ project.categoryLabel }}
              </span>
            </div>

            <!-- View Action Indicator -->
            <div class="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#101721]/90 backdrop-blur-md text-slate-300 group-hover:text-[#00e5c9] group-hover:bg-[#00e5c9]/20 flex items-center justify-center transition-colors border border-slate-700/60">
              <ArrowUpRight class="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>

          <!-- Card Content -->
          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div class="text-[11px] text-slate-400 font-mono mb-1">
                Client: <span class="text-slate-300 font-medium">{{ project.client }}</span>
              </div>
              <h3 class="text-lg font-bold text-slate-100 group-hover:text-[#00e5c9] transition-colors leading-snug">
                {{ project.title }}
              </h3>
              <p class="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                {{ project.description }}
              </p>
            </div>

            <!-- Tech Stack Pills -->
            <div class="mt-4 pt-3 border-t border-slate-800/80">
              <div class="flex flex-wrap gap-1.5 mb-3">
                <span 
                  v-for="tech in project.techStack.slice(0, 4)" 
                  :key="tech"
                  class="px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 font-mono text-[10px]"
                >
                  {{ tech }}
                </span>
                <span 
                  v-if="project.techStack.length > 4"
                  class="px-1.5 py-0.5 text-slate-400 text-[10px] font-mono"
                >
                  +{{ project.techStack.length - 4 }}
                </span>
              </div>

              <!-- Impact Snippet -->
              <div class="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span class="font-mono text-[11px] text-[#00e5c9]">
                  {{ project.impactMetrics[0].label }}: <strong class="text-white">{{ project.impactMetrics[0].value }}</strong>
                </span>
                <span class="text-[#00e5c9] text-xs font-semibold group-hover:underline">
                  Case Study &rarr;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

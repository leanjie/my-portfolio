<script setup lang="ts">
import { ref } from 'vue';
import { 
  X, 
  Download, 
  Printer, 
  Mail, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2,
  Calendar
} from 'lucide-vue-next';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const isDownloaded = ref(false);

function handlePrint() {
  window.print();
}

function handleDownloadSimulation() {
  isDownloaded.value = true;
  // Trigger text blob or print preview
  const resumeText = `LEANJIE D. BELTRAN
Senior Full-Stack Web Developer (9+ Years Experience)
Email: ${DEVELOPER_PROFILE.email}
Location: ${DEVELOPER_PROFILE.location}

SUMMARY:
Results-driven Senior Full-Stack Programmer with 9 years of proven track record delivering mission-critical web applications for government agencies (DSWD), high-volume content management ecosystems for flagship consumer healthcare brands (PHCare, GynePro, Conzace, Neozep), and robust e-commerce solutions on Magento.

CORE TECHNICAL SKILLS:
- Frontend: VueJS (Vue 3, Pinia), NextJS, Tailwind CSS, JavaScript (ES6+), Bootstrap, HTML5
- Backend: PHP (Laravel, CodeIgniter), NodeJS, RESTful APIs, Microservices
- Databases: MySQL, SQLite, Database Architecture & Index Optimization
- E-Commerce: Magento (Adobe Commerce)

REPRESENTATIVE EXPERIENCE:
1. Senior Systems Developer | Department of Social Welfare and Development (DSWD)
- Spearheaded web applications managing nationwide social welfare beneficiary records.
- Designed granular RBAC security models, automated welfare calculation engines, and real-time analytical dashboards.

2. Lead Web Developer & CMS Architect | Unilab Consumer Brands (PHCare, GynePro, Conzace, Neozep)
- Engineered scalable brand websites with custom CMS modules enabling rapid editorial updates.
- Optimized performance for TV campaign traffic surges (15,000+ concurrent requests) with <1.2s page loads.

3. Senior E-Commerce Specialist | Enterprise Magento Retail
- Developed custom Magento modules, checkout optimizations, and ERP inventory synchronization.
`;

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Leanjie_Beltran_Resume.txt';
  a.click();
  URL.revokeObjectURL(url);

  setTimeout(() => {
    isDownloaded.value = false;
  }, 2500);
}
</script>

<template>
  <div 
    v-if="isOpen" 
    class="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    @click.self="emit('close')"
  >
    <div 
      class="bg-[#141d27] border border-slate-700 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200"
      role="dialog"
      aria-modal="true"
    >
      <!-- Top Action Bar -->
      <div class="px-6 py-4 bg-[#101721] border-b border-slate-800 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-[#00e5c9]"></span>
          <h3 class="text-sm font-bold text-white uppercase tracking-wider font-mono">Curriculum Vitae</h3>
        </div>

        <div class="flex items-center gap-2">
          <button 
            @click="handlePrint"
            class="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer text-xs flex items-center gap-1.5"
            title="Print CV"
          >
            <Printer class="w-3.5 h-3.5" />
            <span class="hidden sm:inline">Print</span>
          </button>
          
          <button 
            @click="handleDownloadSimulation"
            class="px-3 py-1.5 rounded-lg bg-[#00e5c9] text-[#0f1722] hover:bg-[#0dd3ba] font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
          >
            <Download class="w-3.5 h-3.5" />
            <span>{{ isDownloaded ? 'Downloaded!' : 'Download CV' }}</span>
          </button>

          <button 
            @click="emit('close')"
            class="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer ml-1"
          >
            <X class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- CV Body -->
      <div class="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6 text-slate-300 text-xs sm:text-sm">
        
        <!-- Header Profile -->
        <div class="border-b border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Leanjie D. Beltran</h1>
            <p class="text-sm font-mono text-[#00e5c9] font-medium mt-1">Senior Full-Stack Programmer (9+ Years Experience)</p>
          </div>
          <div class="space-y-1 text-xs text-slate-400 font-mono">
            <div class="flex items-center gap-2">
              <Mail class="w-3.5 h-3.5 text-[#00e5c9]" />
              <span>ldbeltran@dswd.gov.ph</span>
            </div>
            <div class="flex items-center gap-2">
              <MapPin class="w-3.5 h-3.5 text-[#00e5c9]" />
              <span>Philippines</span>
            </div>
          </div>
        </div>

        <!-- Technical Skill Matrix -->
        <div>
          <h4 class="text-xs font-bold text-white uppercase tracking-wider mb-2 text-[#00e5c9] font-mono">Technical Competencies</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#182330] rounded-xl border border-slate-800">
            <div>
              <span class="text-slate-400 font-mono text-[11px] block mb-1">Frontend Engineering:</span>
              <p class="text-slate-200 font-medium">VueJS, NextJS, Tailwind CSS, JavaScript (ES6+), Bootstrap, HTML5</p>
            </div>
            <div>
              <span class="text-slate-400 font-mono text-[11px] block mb-1">Backend &amp; Architecture:</span>
              <p class="text-slate-200 font-medium">PHP (Laravel, CodeIgniter), NodeJS, RESTful APIs</p>
            </div>
            <div>
              <span class="text-slate-400 font-mono text-[11px] block mb-1">Databases:</span>
              <p class="text-slate-200 font-medium">MySQL, SQLite (Relational Modeling, Index Tuning)</p>
            </div>
            <div>
              <span class="text-slate-400 font-mono text-[11px] block mb-1">Platforms &amp; CMS:</span>
              <p class="text-slate-200 font-medium">Magento E-Commerce, Custom Brand Content Management Systems</p>
            </div>
          </div>
        </div>

        <!-- Professional Experience Timeline -->
        <div>
          <h4 class="text-xs font-bold text-white uppercase tracking-wider mb-3 text-[#00e5c9] font-mono">Work History &amp; Key Projects</h4>
          
          <div class="space-y-4">
            
            <!-- DSWD -->
            <div class="p-4 bg-[#151f2b] rounded-xl border border-slate-800">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <h5 class="text-sm font-bold text-white">Department of Social Welfare and Development (DSWD)</h5>
                <span class="text-[11px] font-mono text-slate-400">Senior Systems Developer</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                Spearheaded public sector web systems handling over 3,000,000 beneficiary records. Built role-based access control (RBAC), automated welfare payout computation, real-time analytics dashboards, and SQLite-backed offline provincial survey synchronization with core MySQL servers.
              </p>
            </div>

            <!-- Unilab Brand CMS -->
            <div class="p-4 bg-[#151f2b] rounded-xl border border-slate-800">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <h5 class="text-sm font-bold text-white">Brand Websites &amp; Content Management (PHCare, GynePro, Conzace, Neozep)</h5>
                <span class="text-[11px] font-mono text-slate-400">Lead Full-Stack Web Developer</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                Engineered high-throughput brand portals and custom CMS workflows for leading pharmaceutical products under Unilab. Integrated campaign builders, medical symptom guides, store locators, and hardened database queries to seamlessly support peak national advertising surges.
              </p>
            </div>

            <!-- Magento -->
            <div class="p-4 bg-[#151f2b] rounded-xl border border-slate-800">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <h5 class="text-sm font-bold text-white">Enterprise E-Commerce on Magento</h5>
                <span class="text-[11px] font-mono text-slate-400">Senior E-Commerce Engineer</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                Built complex catalog extensions, dynamic multi-tier pricing, courier dispatch calculations, and payment gateway connectors. Enhanced catalog query latency via Redis caching and optimized MySQL index structures.
              </p>
            </div>

          </div>
        </div>

        <!-- Education & Credentials -->
        <div class="border-t border-slate-800 pt-4">
          <h4 class="text-xs font-bold text-white uppercase tracking-wider mb-2 text-[#00e5c9] font-mono">Education &amp; Professional Philosophy</h4>
          <p class="text-xs text-slate-300">
            Bachelor of Science in Information Technology / Computer Science · 9 Years of Continuous Production Engineering · Passionate about clean code, robust software architecture, and lifelong learning.
          </p>
        </div>

      </div>

      <!-- CV Footer -->
      <div class="p-4 bg-[#101721] border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <span>Verified Portfolio of Leanjie D. Beltran</span>
        <button 
          @click="emit('close')"
          class="text-[#00e5c9] hover:underline font-semibold cursor-pointer"
        >
          Close CV
        </button>
      </div>

    </div>
  </div>
</template>

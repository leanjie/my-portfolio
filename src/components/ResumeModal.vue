<script setup lang="ts">
import { ref } from 'vue';
import { 
  X, 
  Download, 
  Printer, 
  Mail, 
  Phone,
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
  const resumeText = `LEANJIE DEL ROSARIO BELTRAN
Senior Programmer, Technical Lead & Project Manager (8+ Years Experience)
Email: leanjiedelrosario@gmail.com
Phone: 0998-482-5329
Location: San Jose Del Monte City, Bulacan, Philippines

PROFILE SUMMARY:
Senior Programmer, Technical Lead, and Project Manager with over 8 years of experience building scalable web applications and backend systems. Experienced in leading cross-level engineering teams, driving Agile Scrum workflows, architecting RESTful APIs, and translating complex stakeholder requirements into actionable technical deliverables.

CORE TECHNICAL SKILLS:
- Backend Engineering: PHP (Laravel, CodeIgniter, Phalcon), Node.js, VB.NET, RESTful APIs
- Frontend Architecture: Vue.js, Next.js, JavaScript, TypeScript, TailwindCSS, Bootstrap, jQuery, HTML5, CSS3
- Databases: MySQL, SQLite, Firebase
- E-Commerce & CMS: Magento 2, Joomla, WordPress
- Low-Code: FlutterFlow, AppSheet
- DevOps & Infrastructure: Docker, Jenkins (CI/CD), Linux, Git (Bitbucket, GitLab, GitKraken)

WORK EXPERIENCE:
1. Information Technology Officer I | Department of Social Welfare and Development (Nov. 2021 - Present)
- Lead end-to-end development of web applications using Laravel, CodeIgniter, Vue.js, and React.js.
- Architect scalable REST APIs and build mobile workflows using AppSheet and FlutterFlow.
- Facilitate Agile Scrum ceremonies, manage sprint roadmaps, and author technical documentation (API specs, swimlanes, process flows).

2. Magento Developer | ArgoSquad Inc. (Nov. 2020 - July 2021)
- Built custom Magento 2 modules, responsive themes, and optimized local/staging deployment pipelines.

3. Backend Developer | Think Support Services Inc. (Oct. 2019 - Nov. 2020)
- Architected high-performance backend services, optimized database schemas/queries, and documented RESTful APIs.

4. PHP Developer | Unilab Foundation Inc. (Oct. 2017 - March 2019)
- Developed brand websites, built reusable PHP modules, and optimized Core Web Vitals / technical SEO (GTmetrix, PageSpeed Insights).

KEY PROJECTS:
- Special Committee on LGBTQIA+ Affairs System (DSWD) — Technical Lead & Full Stack Developer (Laravel, Vue.js, REST APIs, MySQL)
- Crisis Intervention Management System API (DSWD) — Technical Lead & API Developer (Laravel, REST APIs, MySQL)
- DSWD Academy System — Technical Lead & Full Stack Developer (Laravel, Next.js, REST APIs, MySQL)

EDUCATION:
Bachelor of Science in Computer Science (2013 - 2017)
University of Caloocan City — Camarin, Caloocan City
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
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Leanjie Del Rosario Beltran</h1>
            <p class="text-sm font-mono text-[#00e5c9] font-medium mt-1">Senior Programmer, Technical Lead &amp; Project Manager (8+ Years)</p>
          </div>
          <div class="space-y-1.5 text-xs text-slate-400 font-mono">
            <div class="flex items-center gap-2">
              <Mail class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
              <span>leanjiedelrosario@gmail.com</span>
            </div>
            <div class="flex items-center gap-2">
              <Phone class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
              <span>0998-482-5329</span>
            </div>
            <div class="flex items-center gap-2">
              <MapPin class="w-3.5 h-3.5 text-[#00e5c9] shrink-0" />
              <span>San Jose Del Monte City, Bulacan</span>
            </div>
          </div>
        </div>

        <!-- Profile Summary -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider mb-2 text-[#00e5c9] font-mono">Profile Summary</h4>
          <p class="text-xs text-slate-300 leading-relaxed bg-[#182330] p-4 rounded-xl border border-slate-800">
            Senior Programmer, Technical Lead, and Project Manager with over 8 years of experience building scalable web applications and backend systems. Experienced in leading cross-level engineering teams, driving Agile Scrum workflows, architecting RESTful APIs, and translating complex stakeholder requirements into clear, actionable technical deliverables.
          </p>
        </div>

        <!-- Technical Skill Matrix -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider mb-2 text-[#00e5c9] font-mono">Technical Skills &amp; Tools</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#182330] rounded-xl border border-slate-800">
            <div>
              <span class="text-slate-400 font-mono text-[11px] block mb-1">Frontend Architecture:</span>
              <p class="text-slate-200 font-medium">Vue.js, Next.js, JavaScript, TypeScript, TailwindCSS, Bootstrap, jQuery, HTML, CSS</p>
            </div>
            <div>
              <span class="text-slate-400 font-mono text-[11px] block mb-1">Backend Engineering:</span>
              <p class="text-slate-200 font-medium">PHP (Laravel, CodeIgniter, Phalcon), Node.js, VB.NET, RESTful APIs</p>
            </div>
            <div>
              <span class="text-slate-400 font-mono text-[11px] block mb-1">Databases &amp; Low-Code:</span>
              <p class="text-slate-200 font-medium">MySQL, SQLite, Firebase, FlutterFlow, AppSheet</p>
            </div>
            <div>
              <span class="text-slate-400 font-mono text-[11px] block mb-1">Platforms &amp; DevOps:</span>
              <p class="text-slate-200 font-medium">Magento 2, WordPress, Joomla, Docker, Jenkins (CI/CD), Linux, Git</p>
            </div>
          </div>
        </div>

        <!-- Professional Experience Timeline -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider mb-3 text-[#00e5c9] font-mono">Work Experience</h4>
          
          <div class="space-y-4">
            
            <!-- DSWD -->
            <div class="p-4 bg-[#151f2b] rounded-xl border border-slate-800">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <div>
                  <h5 class="text-sm font-bold text-white">Information Technology Officer I</h5>
                  <span class="text-xs text-[#00e5c9] font-medium">Department of Social Welfare and Development (DSWD)</span>
                </div>
                <span class="text-[11px] font-mono text-slate-400">Nov. 2021 – Present</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                Lead end-to-end development of web applications using Laravel, CodeIgniter, Vue.js, and React.js, alongside scalable REST APIs and AppSheet/FlutterFlow mobile workflows. Facilitate Agile Scrum ceremonies, manage sprint plans, present systems to top management, and author API specs, swimlanes, and process flows.
              </p>
            </div>

            <!-- ArgoSquad -->
            <div class="p-4 bg-[#151f2b] rounded-xl border border-slate-800">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <div>
                  <h5 class="text-sm font-bold text-white">Magento Developer</h5>
                  <span class="text-xs text-[#00e5c9] font-medium">ArgoSquad Inc.</span>
                </div>
                <span class="text-[11px] font-mono text-slate-400">Nov. 2020 – July 2021</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                Built and integrated custom Magento 2 modules and responsive themes. Configured and maintained local and staging deployment pipelines while debugging core overrides and extension conflicts within Agile sprints.
              </p>
            </div>

            <!-- Think Support Services -->
            <div class="p-4 bg-[#151f2b] rounded-xl border border-slate-800">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <div>
                  <h5 class="text-sm font-bold text-white">Backend Developer</h5>
                  <span class="text-xs text-[#00e5c9] font-medium">Think Support Services Inc.</span>
                </div>
                <span class="text-[11px] font-mono text-slate-400">Oct. 2019 – Nov. 2020</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                Architected and maintained high-performance backend services and documented secure RESTful APIs. Optimized database schemas and queries for low latency, partnered with UI/UX teams on frontend integration, and presented live workflows to stakeholders.
              </p>
            </div>

            <!-- Unilab Foundation -->
            <div class="p-4 bg-[#151f2b] rounded-xl border border-slate-800">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <div>
                  <h5 class="text-sm font-bold text-white">PHP Developer</h5>
                  <span class="text-xs text-[#00e5c9] font-medium">Unilab Foundation Inc.</span>
                </div>
                <span class="text-[11px] font-mono text-slate-400">Oct. 2017 – March 2019</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                Designed and developed responsive brand websites and reusable PHP modules. Audited site performance using GTmetrix and PageSpeed Insights to resolve bottlenecks, improve loading speeds, and strengthen technical SEO.
              </p>
            </div>

          </div>
        </div>

        <!-- Key DSWD Systems -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider mb-3 text-[#00e5c9] font-mono">Key DSWD Platforms Led</h4>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-3.5 bg-[#182330] rounded-xl border border-slate-800">
              <h5 class="text-xs font-bold text-white mb-1">Crisis Intervention Management System API</h5>
              <p class="text-[11px] font-mono text-[#00e5c9] mb-1.5">Technical Lead &amp; API Developer</p>
              <p class="text-[11px] text-slate-400">Laravel, REST APIs, MySQL</p>
            </div>
            <div class="p-3.5 bg-[#182330] rounded-xl border border-slate-800">
              <h5 class="text-xs font-bold text-white mb-1">DSWD Academy System</h5>
              <p class="text-[11px] font-mono text-[#00e5c9] mb-1.5">Technical Lead &amp; Full Stack</p>
              <p class="text-[11px] text-slate-400">Laravel, Next.js, REST APIs, MySQL</p>
            </div>
            <div class="p-3.5 bg-[#182330] rounded-xl border border-slate-800">
              <h5 class="text-xs font-bold text-white mb-1">Special Committee on LGBTQIA+ Affairs</h5>
              <p class="text-[11px] font-mono text-[#00e5c9] mb-1.5">Technical Lead &amp; Full Stack</p>
              <p class="text-[11px] text-slate-400">Laravel, Vue.js, REST APIs, MySQL</p>
            </div>
          </div>
        </div>

        <!-- Education -->
        <div class="border-t border-slate-800 pt-4">
          <h4 class="text-xs font-bold uppercase tracking-wider mb-2 text-[#00e5c9] font-mono">Educational Background</h4>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-slate-300">
            <div>
              <p class="font-bold text-white">Bachelor of Science in Computer Science</p>
              <p class="text-slate-400">University of Caloocan City — Camarin, Caloocan City</p>
            </div>
            <span class="font-mono text-[11px] text-slate-400">2013 – 2017</span>
          </div>
        </div>

      </div>

      <!-- CV Footer -->
      <div class="p-4 bg-[#101721] border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <span>Verified Portfolio of Leanjie Del Rosario Beltran</span>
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
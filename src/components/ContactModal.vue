<script setup lang="ts">
import { ref } from 'vue';
import { X, Mail, Send, Copy, Check, MapPin, Briefcase } from 'lucide-vue-next';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

const props = defineProps<{
  isOpen: boolean;
  initialSubject?: string;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const formName = ref('');
const formEmail = ref('');
const formSubject = ref(props.initialSubject || 'Project Inquiry / Consultation');
const formMessage = ref('');
const isSent = ref(false);
const isCopied = ref(false);

function handleCopyEmail() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
    isCopied.value = true;
    setTimeout(() => {
      isCopied.value = false;
    }, 2000);
  }
}

function handleSubmit() {
  if (!formEmail.value || !formMessage.value) return;

  isSent.value = true;

  // Generate mailto link
  const subjectEncoded = encodeURIComponent(formSubject.value);
  const bodyEncoded = encodeURIComponent(`From: ${formName.value} (${formEmail.value})\n\n${formMessage.value}`);
  const mailtoLink = `mailto:${DEVELOPER_PROFILE.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

  setTimeout(() => {
    window.location.href = mailtoLink;
  }, 1000);
}

function handleResetAndClose() {
  isSent.value = false;
  formName.value = '';
  formEmail.value = '';
  formMessage.value = '';
  emit('close');
}
</script>

<template>
  <div 
    v-if="isOpen" 
    class="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    @click.self="handleResetAndClose"
  >
    <div 
      class="bg-[#141d27] border border-slate-700 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200"
      role="dialog"
      aria-modal="true"
    >
      <!-- Close Button -->
      <button 
        @click="handleResetAndClose"
        class="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Close"
      >
        <X class="w-4 h-4" />
      </button>

      <div class="p-6 sm:p-8">
        
        <!-- Header -->
        <div class="text-left mb-6">
          <span class="text-xs font-mono text-[#00e5c9] tracking-wider uppercase">Direct Communication</span>
          <h3 class="text-2xl font-bold text-white mt-1">Let's Talk</h3>
          <p class="text-xs text-slate-300 mt-1">
            Discuss software engineering, enterprise web systems, brand CMS solutions, or technical advisory.
          </p>
        </div>

        <!-- Quick Info Pill -->
        <div class="p-4 bg-[#182330] rounded-xl border border-slate-800 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-1">
            <div class="text-[11px] text-slate-400 font-mono">Official Email:</div>
            <div class="text-xs sm:text-sm font-bold text-white font-mono break-all">
              {{ DEVELOPER_PROFILE.email }}
            </div>
          </div>
          <button 
            @click="handleCopyEmail"
            class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Check v-if="isCopied" class="w-3.5 h-3.5 text-[#00e5c9]" />
            <Copy v-else class="w-3.5 h-3.5" />
            <span>{{ isCopied ? 'Copied!' : 'Copy Email' }}</span>
          </button>
        </div>

        <!-- Success Message -->
        <div v-if="isSent" class="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center space-y-3">
          <div class="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
            <Check class="w-5 h-5" />
          </div>
          <h4 class="text-sm font-bold text-white">Opening Email Client...</h4>
          <p class="text-xs text-slate-300">
            Thank you! Your default email client has been prepared with your message directly to <strong>{{ DEVELOPER_PROFILE.email }}</strong>.
          </p>
          <button 
            @click="handleResetAndClose"
            class="mt-4 px-4 py-1.5 rounded-lg bg-slate-800 text-xs text-white hover:bg-slate-700"
          >
            Close Window
          </button>
        </div>

        <!-- Form -->
        <form v-else @submit.prevent="handleSubmit" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-mono text-slate-400 mb-1">Your Name</label>
              <input 
                v-model="formName" 
                type="text" 
                required 
                placeholder="Jane Doe"
                class="w-full bg-[#101721] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00e5c9]"
              />
            </div>
            <div>
              <label class="block text-[11px] font-mono text-slate-400 mb-1">Your Email</label>
              <input 
                v-model="formEmail" 
                type="email" 
                required 
                placeholder="jane@organization.com"
                class="w-full bg-[#101721] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00e5c9]"
              />
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-mono text-slate-400 mb-1">Subject</label>
            <input 
              v-model="formSubject" 
              type="text" 
              required 
              class="w-full bg-[#101721] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00e5c9]"
            />
          </div>

          <div>
            <label class="block text-[11px] font-mono text-slate-400 mb-1">Message Details</label>
            <textarea 
              v-model="formMessage" 
              rows="4" 
              required 
              placeholder="Tell me about your project, timeline, and engineering needs..."
              class="w-full bg-[#101721] border border-slate-700 rounded-xl p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00e5c9] resize-none"
            ></textarea>
          </div>

          <button 
            type="submit"
            class="w-full py-2.5 rounded-xl bg-[#00e5c9] text-[#0f1722] text-xs font-bold hover:bg-[#0dd3ba] transition-all cursor-pointer shadow-[0_0_16px_rgba(0,229,201,0.3)] flex items-center justify-center gap-2"
          >
            <span>Send Direct Message</span>
            <Send class="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

    </div>
  </div>
</template>

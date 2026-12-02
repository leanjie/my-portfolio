<script setup lang="ts">
import { ref, computed } from 'vue';
import { BookOpen, Bell, ArrowRight, Check, Sparkles } from 'lucide-vue-next';
import { BLOG_POSTS, type BlogPost } from '../data/portfolioData';

const props = defineProps<{
  searchQuery?: string;
}>();

const emit = defineEmits<{
  (e: 'select-article', article: BlogPost): void;
}>();

const isSubscribed = ref(false);
const showSubscribeModal = ref(false);
const subscriberEmail = ref('');

const filteredArticles = computed(() => {
  if (props.searchQuery && props.searchQuery.trim()) {
    const q = props.searchQuery.toLowerCase();
    return BLOG_POSTS.filter(b => 
      b.title.toLowerCase().includes(q) ||
      b.excerpt.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
    );
  }
  return BLOG_POSTS;
});

function handleSubscribeSubmit() {
  if (subscriberEmail.value.includes('@')) {
    isSubscribed.value = true;
    setTimeout(() => {
      showSubscribeModal.value = false;
      subscriberEmail.value = '';
    }, 1800);
  }
}
</script>

<template>
  <section id="blogs" class="relative py-16 lg:py-24 border-t border-slate-800/60 overflow-hidden">
    
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Blogs Header Matching Reference Left Screen -->
      <div class="text-center mb-10">
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#00e5c9] tracking-tight inline-block relative pb-2">
          Blogs
          <span class="absolute bottom-0 left-0 right-0 h-1 bg-[#00e5c9] rounded-full shadow-[0_0_12px_#00e5c9]"></span>
        </h2>
        <p class="text-xs sm:text-sm text-slate-400 mt-4 max-w-lg mx-auto font-light">
          My thoughts on technology and business, welcome to subscribe.
        </p>

        <!-- Subscribe Button Matching Reference Left Screen -->
        <div class="mt-6">
          <button 
            @click="showSubscribeModal = true"
            class="px-6 py-2.5 rounded-full border border-[#00e5c9] text-xs font-bold text-slate-100 hover:bg-[#00e5c9] hover:text-[#0f1722] transition-all shadow-[0_0_16px_rgba(0,229,201,0.2)] cursor-pointer inline-flex items-center gap-2 group"
          >
            <Bell class="w-3.5 h-3.5 text-[#00e5c9] group-hover:text-[#0f1722] transition-colors" />
            <span>{{ isSubscribed ? 'Subscribed to Articles' : 'Subscribe My Blogs' }}</span>
          </button>
        </div>
      </div>

      <!-- Articles List Matching Reference Left Screen -->
      <div class="space-y-6">
        
        <article 
          v-for="post in filteredArticles" 
          :key="post.id"
          class="bg-[#151f2b] border border-slate-700/60 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:border-[#00e5c9]/50 hover:shadow-[0_0_20px_rgba(0,229,201,0.15)] group"
        >
          <div class="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center">
            
            <!-- Left Thumbnail Image -->
            <div class="md:col-span-4 aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-slate-700/60 shrink-0">
              <img 
                :src="post.image" 
                :alt="post.title" 
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerpolicy="no-referrer"
              />
            </div>

            <!-- Right Content -->
            <div class="md:col-span-8 flex flex-col justify-between h-full space-y-3">
              <div>
                <span class="text-[11px] font-mono text-[#00e5c9] uppercase tracking-wider">
                  {{ post.category }}
                </span>
                
                <h3 
                  @click="emit('select-article', post)"
                  class="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-[#00e5c9] transition-colors mt-1 cursor-pointer leading-snug"
                >
                  {{ post.title }}
                </h3>

                <p class="text-xs sm:text-sm text-slate-300 mt-2 line-clamp-2 sm:line-clamp-3 leading-relaxed font-light">
                  {{ post.excerpt }}
                </p>
              </div>

              <!-- Read More Link Matching Reference -->
              <div class="pt-1">
                <button 
                  @click="emit('select-article', post)"
                  class="text-xs font-semibold text-[#00e5c9] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Read More</span>
                  <span class="tracking-tighter">&gt;&gt;</span>
                </button>
              </div>

              <!-- Metadata Strip Matching Reference -->
              <div class="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-mono">
                <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Web Developer</span>
                <span>Text <strong class="text-slate-200">Leanjie</strong></span>
                <span>Date {{ post.date }}</span>
                <span>Read {{ post.readTime }}</span>
              </div>

            </div>

          </div>
        </article>

      </div>

    </div>

    <!-- Subscribe Modal -->
    <div 
      v-if="showSubscribeModal" 
      class="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="showSubscribeModal = false"
    >
      <div class="bg-[#151f2b] border border-slate-700 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <div class="text-center">
          <div class="w-12 h-12 rounded-full bg-[#00e5c9]/15 border border-[#00e5c9]/30 text-[#00e5c9] flex items-center justify-center mx-auto mb-4">
            <Bell class="w-6 h-6" />
          </div>
          <h3 class="text-xl font-bold text-white">Subscribe to Engineering Insights</h3>
          <p class="text-xs text-slate-300 mt-2">
            Receive notifications whenever Leanjie publishes technical deep dives on VueJS, Laravel, database tuning, and system architecture.
          </p>
        </div>

        <div v-if="isSubscribed" class="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center text-xs text-emerald-400 flex items-center justify-center gap-2">
          <Check class="w-4 h-4" />
          <span>Thank you! You are now subscribed to new articles.</span>
        </div>

        <form v-else @submit.prevent="handleSubscribeSubmit" class="mt-6 space-y-3">
          <input 
            v-model="subscriberEmail"
            type="email" 
            required 
            placeholder="Enter your email address"
            class="w-full bg-[#101721] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00e5c9]"
          />
          <button 
            type="submit"
            class="w-full py-2.5 rounded-xl bg-[#00e5c9] text-[#0f1722] text-xs font-bold hover:bg-[#0dd3ba] transition-all cursor-pointer shadow-lg"
          >
            Confirm Subscription
          </button>
        </form>

        <button 
          @click="showSubscribeModal = false"
          class="mt-4 w-full text-center text-xs text-slate-400 hover:text-white"
        >
          Cancel
        </button>
      </div>
    </div>

  </section>
</template>

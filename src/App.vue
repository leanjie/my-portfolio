<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import Navbar from './components/Navbar.vue';
import SidebarFloating from './components/SidebarFloating.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import SkillsSection from './components/SkillsSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import BlogsSection from './components/BlogsSection.vue';
import ProjectModal from './components/ProjectModal.vue';
import ArticleModal from './components/ArticleModal.vue';
import ResumeModal from './components/ResumeModal.vue';
import ContactModal from './components/ContactModal.vue';
import FooterSection from './components/FooterSection.vue';
import type { ProjectItem, BlogPost } from './data/portfolioData';

// State
const activeSection = ref<string>('hero');
const searchQuery = ref<string>('');

// Modal States
const selectedProject = ref<ProjectItem | null>(null);
const isProjectModalOpen = ref(false);

const selectedArticle = ref<BlogPost | null>(null);
const isArticleModalOpen = ref(false);

const isResumeModalOpen = ref(false);
const isContactModalOpen = ref(false);
const contactInitialSubject = ref('');

// Images
const avatarUrl = '/src/assets/images/ldbeltran.jpeg';
const workspaceImgUrl = '/src/assets/images/dev_workspace_setup_1793254369571.jpg';

// Navigation
function handleNavigate(sectionId: string) {
  activeSection.value = sectionId;
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openProjectModal(project: ProjectItem) {
  selectedProject.value = project;
  isProjectModalOpen.value = true;
}

function openArticleModal(article: BlogPost) {
  selectedArticle.value = article;
  isArticleModalOpen.value = true;
}

function openContactModal(customSubject?: string) {
  contactInitialSubject.value = customSubject || 'Engineering Inquiry for Leanjie D. Beltran';
  isContactModalOpen.value = true;
}

function handleContactAboutProject(projectTitle: string) {
  isProjectModalOpen.value = false;
  openContactModal(`Inquiry Regarding ${projectTitle}`);
}

// Scroll Spy
let observer: IntersectionObserver | null = null;

onMounted(() => {
  const sections = ['hero', 'about', 'skills', 'projects', 'blogs'];
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id;
        }
      }
    },
    {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    }
  );

  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer?.observe(el);
  });
});

onUnmounted(() => {
  observer?.disconnect();
});
</script>

<template>
  <div class="min-h-screen bg-[#121822] text-slate-100 flex flex-col font-sans selection:bg-[#00e5c9] selection:text-[#0b121a]">
    
    <!-- Top Bar Navigation -->
    <Navbar 
      :active-section="activeSection"
      :search-query="searchQuery"
      @update:search-query="searchQuery = $event"
      @navigate="handleNavigate"
      @open-cv="isResumeModalOpen = true"
      @open-contact="openContactModal()"
    />

    <!-- Left Floating Quick Action Dock (Matching Reference Image) -->
    <SidebarFloating 
      :active-section="activeSection"
      @navigate="handleNavigate"
      @open-cv="isResumeModalOpen = true"
      @open-contact="openContactModal()"
    />

    <!-- Main Content Area -->
    <main class="flex-1 w-full">
      <!-- Hero Section -->
      <HeroSection 
        :avatar-url="avatarUrl"
        @open-cv="isResumeModalOpen = true"
        @open-contact="openContactModal()"
        @scroll-to-about="handleNavigate('about')"
      />

      <!-- About Section -->
      <AboutSection 
        :workspace-img-url="workspaceImgUrl"
        @scroll-to-skills="handleNavigate('skills')"
      />

      <!-- Skills Section -->
      <SkillsSection 
        :search-query="searchQuery"
        @scroll-to-projects="handleNavigate('projects')"
      />

      <!-- Projects Section -->
      <ProjectsSection 
        :search-query="searchQuery"
        @select-project="openProjectModal"
        @scroll-to-blogs="handleNavigate('blogs')"
      />

      <!-- Blogs Section -->
      <!-- <BlogsSection 
        :search-query="searchQuery"
        @select-article="openArticleModal"
      /> -->
    </main>

    <!-- Footer -->
    <FooterSection 
      @navigate="handleNavigate"
      @open-cv="isResumeModalOpen = true"
      @open-contact="openContactModal()"
    />

    <!-- Modals -->
    <ProjectModal 
      :is-open="isProjectModalOpen"
      :project="selectedProject"
      @close="isProjectModalOpen = false"
      @contact-about-project="handleContactAboutProject"
    />

    <ArticleModal 
      :is-open="isArticleModalOpen"
      :article="selectedArticle"
      @close="isArticleModalOpen = false"
    />

    <ResumeModal 
      :is-open="isResumeModalOpen"
      @close="isResumeModalOpen = false"
    />

    <ContactModal 
      :is-open="isContactModalOpen"
      :initial-subject="contactInitialSubject"
      @close="isContactModalOpen = false"
    />

  </div>
</template>

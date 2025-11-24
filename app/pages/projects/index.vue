<script setup lang="ts">
import { computed } from 'vue';
import ProjectCard from '@/components/ProjectCard.vue';

const featuredProject = computed(() => projects.find((p) => p.featured));

const activeProjects = computed(() => projects.filter((p) => !p.featured));
const projects = [
  {
    id: 1,
    title: 'Malawi Watershed Services Improvement Project (MWASIP)',
    description:
      'A comprehensive project aimed at improving watershed management and forest conservation across Malawi to enhance water security and climate resilience.',
    imageUrl: '1.png', // Placeholder image URL
    budget: 'USD 158 million',
    duration: '11 years',
    beneficiaries: '2.5 million people',
    progress: 65,
    featured: true,
    status: 'Featured',
    category: '', // No specific category for this one in the UI
    websiteUrl: '#',
  },
  {
    id: 2,
    title: 'Shire Valley Transformation Program (SVTP)',
    description:
      'An agricultural development initiative in southern Malawi aimed at transforming smallholder farming from subsistence to commercial agriculture.',
    imageUrl: '2.png',
    budget: 'USD 519 million',
    duration: '14 years',
    beneficiaries: '48,000 households',
    progress: 45,
    featured: false,
    status: 'Active',
    category: 'Agriculture',
    websiteUrl: '#',
  },
  {
    id: 3,
    title: 'Transforming Landscapes and Livelihoods Project (TLLP)',
    description:
      'Improve livelihoods and economic diversification of rural communities in two productive landscapes of the Upper Shire River Basin of Southern Malawi.',
    imageUrl: '3.png',
    budget: 'USD 47.7 million',
    duration: '5 years',
    beneficiaries: '150,000 people',
    progress: 71,
    featured: false,
    status: 'Active',
    category: 'Forest Restoration',
    websiteUrl: '#',
  },
];
</script>

<template>
  <div class="banner">
    <h2>Our Projects & Initiatives</h2>
    <p>
      Discover our ongoing and upcoming forestry projects that are transforming
      forest management, conservation, and community livelihoods across Malawi.
    </p>
  </div>

  <div class="projects-page section">
    <div class="flex flex-col" v-if="featuredProject">
      <span class="font-h-4 font-semibold mb-4">Featured Project</span>
      <ProjectCard :project="featuredProject" />
    </div>

    <section v-if="activeProjects.length > 0">
      <h2 class="font-h-4 font-semibold mb-4 mt-8">Active Projects</h2>
      <div class="projects-grid grid grid-cols-2 gap-6">
        <ProjectCard
          v-for="project in activeProjects"
          :key="project.id"
          :project="project"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.projects-page {
  margin: 0 auto;
  font-family: sans-serif;
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: #202124;
  margin-bottom: 24px;
  padding-bottom: 8px;
  border-bottom: 2px solid #e0e0e0;
}

section + section {
  margin-top: 60px;
}
</style>

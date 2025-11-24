<template>
  <div class="project-card" :class="{ 'is-featured': project.featured }">
    <div class="card-image-container">
      <NuxtImg :src="`/projects/${project.imageUrl}`" :alt="project.title" :class="`card-image ${project.featured ? '' : 'aspect-[4/1.8]'}`" />
      <div class="tags">
        <span class="tag tag-status" :class="project.status.toLowerCase()">{{
          project.status
        }}</span>
        <span v-if="project.category" class="tag tag-category">{{
          project.category
        }}</span>
      </div>
    </div>
    <div :class="`card-content h-full ${project.featured ? 'p-8' : 'p-4'}`">
      <h3
        :style="`${
          project.featured
            ? 'font-size: calc(var(--h4))'
            : 'font-size: calc(var(--h4) * 0.8)'
        }`"
        class="mb-2"
      >
        {{ project.title }}
      </h3>
      <p
        :class="`card-description ${
          project.featured ? 'font-p-1' : 'font-p-2'
        } font-medium`"
      >
        {{ project.description }}
      </p>

      <div class="flex flex-col my-2 space-y-2">
        <div class="flex justify-between font-p-2">
          <span class="stat-label">Budget</span>
          <span class="stat-value">{{ project.budget }}</span>
        </div>
        <div class="flex justify-between font-p-2">
          <span class="stat-label">Duration</span>
          <span class="stat-value">{{ project.duration }}</span>
        </div>
        <div class="flex justify-between font-p-2">
          <span class="stat-label">Beneficiaries</span>
          <span class="stat-value">{{ project.beneficiaries }}</span>
        </div>
      </div>

     

      <a :href="project.websiteUrl" class="cta-2 mt-auto" target="_blank">
        <IconExternalLink class="mr-2" />
        Visit website
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IconExternalLink } from '@tabler/icons-vue';

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
/* General Card Styles */
.project-card {
  background-color: #fff;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card-image-container {
  position: relative;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Tags */
.tags {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  display: flex;
  gap: 0.5rem;
}
.tag {
  padding: 0.3rem 0.5rem;
  border-radius: 0.45rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #333;
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(5px);
  font-size: var(--p3);
  line-height: normal;
}
.tag.featured {
  color: #176633;
  background-color: #defce8;
  font-weight: 800;
}
.tag.active {
  background-color: #defce8;
  color: #176633;
  font-weight: 800;
}

/* Card Content */
.card-content {
  display: flex;
  flex-direction: column;
}

.card-description {
  font-size: 1rem;
  color: #5f6368;
  line-height: 1.5;
  margin: 0 0 24px;
}

/* Stats */

.stat-label {
  display: block;
  font-size: 0.875rem;
  color: #5f6368;
  margin-bottom: 4px;
}
.stat-value {
  font-size: 1rem;
  font-weight: 600;
  color: #202124;
}

/* Progress Bar */
.progress-section {
  margin: 24px 0;
}
.progress-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.875rem;
  color: #5f6368;
}
.progress-bar-container {
  width: 100%;
  height: 8px;
  background-color: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
}
.progress-bar {
  height: 100%;
  background-color: #202124;
  border-radius: 4px;
  transition: width 0.5s ease-in-out;
}

/* Visit Website Button */
.visit-website-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid #dadce0;
  border-radius: 8px;
  font-weight: 600;
  color: #3c4043;
  text-decoration: none;
  background-color: #fff;
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
  align-self: flex-start;
}
.visit-website-button:hover {
  background-color: #f8f9fa;
  border-color: #c6c6c6;
}

/* Featured Card Overrides */
.is-featured {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
}
.is-featured .card-image-container {
  grid-column: 1 / 2;
  height: 100%;
}
.is-featured .card-image {
  height: 100%;
}
.is-featured .card-content {
  grid-column: 2 / 3;
}
.is-featured .card-stats {
  grid-template-columns: 1fr; /* Stack stats vertically on featured card for better fit */
  gap: 16px;
}
/* Media query for smaller screens to stack the featured card */
@media (max-width: 900px) {
  .is-featured {
    grid-template-columns: 1fr;
  }
}
</style>

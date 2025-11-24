<template>
  <div class="banner">
    <h2>Public Resources & Documents</h2>
    <p>
      Access and download publicly available forestry documents, legislation,
      policies, and resources from the Department of Forestry.
    </p>
  </div>

  <Resources />

  <div class="section">
    <div
      class="flex flex-col gap-1 p-4 bg-white border rounded-[var(--radius)]"
    >
      <span class="font-bold font-p-1">Need help?</span>
      <p>
        If you cannot find the document you're looking for or need assistance
        accessing any resources, please contact our office.
      </p>
      <NuxtLink href="/contact" class="cta-2">Contact support</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>

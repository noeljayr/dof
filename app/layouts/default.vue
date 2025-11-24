<template>
  <navbar />
  <slot />
  <Footer />
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Malawi Department of Forest',
});
definePageMeta({
  title: 'Malawi Department of Forest',
  description: 'A page description',
});
</script>

<style scoped></style>

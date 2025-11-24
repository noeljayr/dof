<template>
  <div class="flex flex-col fixed z-10 top-0 left-0 w-screen">
    <div class="flex items-center bg-black py-2.5 section">
      <div class="flex items-center space-x-8">
        <NuxtLink
          href="tel:+265 01 773 462"
          class="flex items-center text-white font-p-3 opacity-80"
        >
          <IconPhone color="white" class="h-3.5 w-3.5 mr-1.5" />
          +265 01 773 462
        </NuxtLink>

        <NuxtLink
          href="mailto:info@forestry.gov.mw"
          class="flex items-center text-white font-p-3 opacity-80"
        >
          <IconMail color="white" class="h-3.5 w-3.5 mr-1.5" />
          info@forestry.gov.mw
        </NuxtLink>
      </div>

      <span class="text-white font-p-3 opacity-80 ml-auto">
        Government of the Republic of Malawi
      </span>
    </div>

    <div
      class="flex items-center font-medium w-full section space-x-8 top-0 pt-6 pb-4 bg-[#F1F2F4]"
    >
      <NuxtLink href="/" class="flex items-center space-x-4 mr-auto">
        <NuxtImg src="/govt.png" class="h-8 w-8" />
        <span class="font-semibold"> Department of Forestry </span>
      </NuxtLink>

      <NuxtLink href="/" class="hover:underline">Home</NuxtLink>
      <NuxtLink href="/forests-reserves"  class="">Forests</NuxtLink>
      <NuxtLink href="/projects" class="hover:underline">Projects</NuxtLink>
      <div class="flex items-center gap-2 hover:underline">
        News room
        <IconChevronDown class="h-4 w-4 opacity-60" stroke-width="2px" />
      </div>
      <NuxtLink href="/" class="flex items-center gap-2 hover:underline">
        Resources
        <IconChevronDown class="h-4 w-4 opacity-60" stroke-width="2px" />
      </NuxtLink>
      <NuxtLink href="/" class="flex items-center gap-2 hover:underline">
        About
        <IconChevronDown class="h-4 w-4 opacity-60" stroke-width="2px" />
      </NuxtLink>

      <button
        class="bg-[var(--primary)] h-7 w-7 flex items-center rounded-full justify-center"
      >
        <IconSearch class="h-3 w-3 ml-[0.05rem]" color="#fff" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IconChevronDown,
  IconMail,
  IconPhone,
  IconSearch,
} from '@tabler/icons-vue';
</script>

<style scoped></style>

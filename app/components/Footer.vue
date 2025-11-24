<template>
  <div class="section footer bg-black py-[4rem] w-full flex flex-col mt-[5rem]">
    <div class="flex justify-between">
      <div class="flex flex-col gap-2 w-[15rem]">
        <span class="font-semibold">Department of forestry</span>
        <p class="font-p-2 opacity-80">
          The Director, Department of Forestry, Nkhalango House P.O Box 30048
          Lilongwe 3, Malawi
        </p>
      </div>

      <div class="flex flex-col gap-2">
        <span class="font-semibold">Links</span>
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/"
          >Home</NuxtLink
        >
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/#services"
          >Services</NuxtLink
        >
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/projects"
          >Projects</NuxtLink
        >
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/forests-reserves"
          >Forests</NuxtLink
        >

        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/resources"
          >Resources</NuxtLink
        >
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/contact"
          >Contact us</NuxtLink
        >
      </div>

      <div class="flex flex-col gap-2">
        <span class="font-semibold">Newsroom</span>
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/"
          >News</NuxtLink
        >
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/"
          >Events</NuxtLink
        >
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/"
          >Press releases</NuxtLink
        >
      </div>

      <div class="flex flex-col gap-2">
        <span class="font-semibold">About us</span>
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/about"
          >Department Information</NuxtLink
        >
        <NuxtLink
          class="font-p-2 opacity-80 hover:underline hover:opacity-100"
          href="/about/management"
          >Management</NuxtLink
        >
      </div>
    </div>

    <div
      class="flex items-center font-p-4 opacity-60 mt-8 pt-4 border-t border-t-white/20"
    >
      © 2025 Department of Forestry

      <span class="ml-auto">Government of Malawi. All rights reserved.</span>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.footer * {
  color: white;
}
</style>

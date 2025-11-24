<template>
  <div class="flex relative w-full">
    <NuxtImg
      src="/hero-img.png"
      class="w-full h-[40rem] bg-black/2 object-cover"
    />
    <div class="flex flex-col w-[45ch] absolute self-center left-[15vw] max-[1440px]:left-[5vw]">
      <h1 class="font-extrabold text-[#066F47] font-h-1">
        Department of Forest
      </h1>
      <p class="font-medium opacity-80 py-1">
        Conserving, Protecting and Managing Forests in Malawi for Sustainable
        Development.
      </p>
      <button class="cta w-fit mt-2">Contact us</button>
    </div>
  </div>

  <div class="section my-[8rem] w-full grid grid-cols-[37%_1fr] gap-[7rem]">
    <NuxtImg
      src="/63ce347a696c4285775450 1.png"
      class="w-full h-full rounded-[var(--radius)] object-cover"
    />
    <div class="flex flex-col gap-2">
      <h3 class="font-h-3 font-bold">
        Growing a Greener Malawi for Generations
      </h3>
      <p class="opacity-80">
        We are the lead agency in the administration of the National Forest
        Policy and the Forestry Act in Malawi.
      </p>

      <div class="flex flex-col mt-8">
        <span class="font-semibold text-[var(--primary)] mb-3">We stand for</span>

        <div class="grid grid-cols-2 gap-10 auto-rows-min">
          <div class="flex gap-3">
            <IconTarget class="h-10 w-10 relative top-[-5px] opacity-80" color="var(--primary)" stroke-width="2px" />

            <div class="flex flex-col gap-1">
              <span>Policy Development</span>
              <span class="opacity-75 font-p-2">
                Formulating comprehensive forest policies and regulations
              </span>
            </div>
          </div>

          <div class="flex gap-3">
            <IconUsers class="h-10 w-10 relative top-[-5px] opacity-80" color="var(--primary)" stroke-width="2px" />

            <div class="flex flex-col gap-1">
              <span>Community Engagement</span>
              <span class="opacity-75 font-p-2">
                Working with local communities on forest conservation
              </span>
            </div>
          </div>


          <div class="flex gap-3">
            <IconWorld class="h-10 w-10 relative top-[-5px] opacity-80" color="var(--primary)" stroke-width="2px" />

            <div class="flex flex-col gap-1">
              <span>Environmental Protection</span>
              <span class="opacity-75 font-p-2">
                Preserving biodiversity and ecosystem services
              </span>
            </div>
          </div>


          <div class="flex gap-3">
            <IconBulb class="h-10 w-10 relative top-[-5px] opacity-80" color="var(--primary)" stroke-width="2px" />

            <div class="flex flex-col gap-1">
              <span>Research & Innovation</span>
              <span class="opacity-75 font-p-2">
                Advancing forestry science and sustainable practices
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <Services />
  <Summary />
  <RecentNews />
</template>

<script setup lang="ts">
import { IconBulb, IconCheck, IconTarget, IconUsers, IconWorld } from '@tabler/icons-vue';
</script>

<style scoped></style>

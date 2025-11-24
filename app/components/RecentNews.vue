<script setup lang="ts">
const news = [
  {
    id: '1',
    title: 'Honourable Dr. Michael Usi visits Raiply Malawi',
    date: '14 Jun 2023',
    img: '03468c57-6820-425d-999f-154203839946 1.png',
    tag: 'Conservation',
  },
  {
    id: '2',
    title: 'MWASIP Tours Zomba Plantation',
    date: '09 Jun 2023',
    img: '6497689d-6a99-4068-87ae-a8db02126f39 1.png',
    tag: 'Community',
  },
  {
    id: '3',
    title: 'MWASIP tours Dzonzi-mvai Plantation',
    date: '23 Jan 2025',
    img: '6497689d-6a99-4068-87ae-a8db02126f39 2.png',
    tag: 'Research',
  },
];
</script>

<template>
  <div class="flex flex-col gap-8 items-center w-full section">
    <span
      class="font-p-4 font-medium px-3 py-1 border border-[rgba(26,26,26,0.05)] w-fit bg-[rgba(26,26,26,0.05)] rounded-full"
      >Recent news</span
    >

    <div class="grid gap-8 grid-cols-3 w-full">
      <template v-if="news && news.length > 0">
        <NuxtLink :key="n.id" :href="`/news/${n.id}`" v-for="n in news" class="flex flex-col w-full">
          <NuxtImg
            :src="`/news/${n.img}`"
            class="w-full h-[13rem] rounded-[var(--radius)] object-cover"
          />
          <div class="flex items-center justify-between mt-3 mb-1">
            <span
              class="font-p-4 px-2 py-0.5 border border-[rgba(26,26,26,0.05)] w-fit bg-[rgba(26,26,26,0.05)] rounded-full"
            >
              <span class="opacity-50 font-medium">{{ n.tag }}</span>
            </span>

            <span class="font-p-3 opacity-50">{{ n.date }}</span>
          </div>
          <span class="font-medium truncate font-p-2">
            {{ n.title }}
          </span>
        </NuxtLink>
      </template>
    </div>
  </div>
</template>

<style scoped></style>

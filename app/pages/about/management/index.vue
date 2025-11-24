<script setup lang="ts">
const team = [
  {
    title: 'Mr.',
    name: 'Titus Zulu',
    position: 'Director',
    role: 'Director of Forestry',
    image: '1.jpg',
  },
  {
    title: 'Mr.',
    name: 'Teddie Kamoto',
    position: 'Senior Deputy Director',
    role: 'Forest Regulatory and Enforcement Division',
    image: '2.jpg',
  },
  {
    title: 'Mrs.',
    name: 'Patricia Masupayi',
    position: 'Senior Deputy Director',
    role: 'Forest Development and Management Division',
    image: '3.jpg',
  },

  {
    title: 'Mr.',
    name: 'Francis Chilimampunga',
    position: 'Deputy Director',
    role: 'Forest Research Institute of Malawi',
    image: '4.jpeg',
  },
  {
    title: 'Mr',
    name: 'Custom Nyirenda',
    position: 'Deputy Director',
    role: 'Policy and Planning',
    image: '5.png',
  },
  {
    title: 'Dr.',
    name: 'Monica Gondwe',
    position: 'Deputy Director',
    role: 'Principal Malawi College of Forestry and Wildlife',
    image: '6.png',
  },
  {
    title: 'Mr.',
    name: 'Jipate Munyenyembe',
    position: 'Deputy Director',
    role: 'Forest Zone Office South',
    image: '7.png',
  },
  {
    title: 'Mr.',
    name: 'William Mitembe',
    position: 'Deputy Director',
    role: 'Forest Zone Office South',
    image: '8.png',
  },
  {
    title: 'Mr.',
    name: 'Mike Chirwa',
    position: 'Deputy Director',
    role: 'Forest Research Institute of Malawi',
    image: '9.png',
  },
  {
    title: 'Mr.',
    name: 'Mphatso Maseya',
    position: 'Deputy Director',
    role: 'Deputy Director of Administration',
    image: '10.png',
  },
];

function setDefaultImg(event: any) {
  event.target.src = '/team/default.png';
}
</script>

<template>
  <div class="banner">
    <h2>Management</h2>
    <p>
      Meet our dedicated team committed to sustainable forest management and
      conservation in Malawi.
    </p>
  </div>

  <div class="flex flex-col gap-8 section">
    <!-- Director Section -->
    <div
      class="flex flex-col gap-4 w-full border rounded-[var(--radius-m)] p-4 bg-white"
    >
      <span class="font-semibold font-p-1">Director</span>
      <div class="grid grid-cols-3 gap-4 justify-center">
        <template v-for="m in team" :key="m.name">
          <div v-if="m.position === 'Director'" 
          class="flex flex-col p-4 gap-1 border rounded-[var(--radius-m)]"
          >
            <img
              :alt="m.name"
              class="w-[70%] mx-auto aspect-square rounded-full object-cover border mb-3"
              :src="`/team/${m.image}`"
              @error="setDefaultImg"
            />
            <span class="font-medium capitalize text-center"
              >{{ m.title }} {{ m.name }}</span
            >
            <span class="opacity-60 font-p-3 text-center">{{ m.role }}</span>
          </div>
        </template>
      </div>
    </div>

    <!-- Senior Leadership -->
    <div
      class="flex flex-col gap-4 w-full border rounded-[var(--radius-m)] p-4 bg-white"
    >
      <span class="font-semibold">Senior Leadership Team</span>
      <div class="grid grid-cols-3 gap-4 justify-center">
        <template v-for="m in team" :key="m.name">
          <div
            v-if="m.position.startsWith('Senior')"
            class="flex flex-col p-4 gap-1 border rounded-[var(--radius-m)]"
          >
            <img
              :alt="m.name"
              class="w-[70%] mx-auto aspect-square rounded-full object-cover border mb-3"
              :src="`/team/${m.image}`"
              @error="setDefaultImg"
            />
            <span class="font-medium capitalize text-center" 
              >{{ m.title }} {{ m.name }}</span
            >
            <span class="opacity-60 font-p-3 text-center">{{ m.role }}</span>
          </div>
        </template>
      </div>
    </div>

    <!-- Deputy Leadership -->
    <div
      class="flex flex-col gap-4 w-full border rounded-[var(--radius-m)] p-4 bg-white"
    >
      <span class="font-semibold">Deputy Leadership Team</span>
      <div class="grid grid-cols-3 gap-4 justify-center">
        <template v-for="m in team" :key="m.name">
          <div
            v-if="m.position.startsWith('Deputy')"
            class="flex flex-col p-4 gap-1 border rounded-[var(--radius-m)]"
          >
            <img
              :alt="m.name"
              class="w-[70%] mx-auto aspect-square rounded-full object-cover border mb-3"
              :src="`/team/${m.image}`"
              @error="setDefaultImg"
            />
            <span class="font-medium capitalize text-center"
              >{{ m.title }} {{ m.name }}</span
            >
            <span class="opacity-60 font-p-3 text-center">{{ m.role }}</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

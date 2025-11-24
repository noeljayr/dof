<script setup lang="ts">
import { ref, computed } from 'vue';
import { forestReserves } from '~/data/forests';

interface ForestReserve {
  id: string;
  name: string;
  region: string;
  district: string;
  area: string;
  established: string;
  type: string;
  status: string;
  description: string;
  biodiversity: {
    trees: number;
    wildlife: string[];
    endangered: string[];
  };
  activities: string[];
  facilities: string[];
  access: {
    difficulty: string;
    permits: boolean;
    fees: string;
    bestTime: string;
  };
  contact: {
    manager: string;
    phone: string;
    email: string;
  };
  image: string;
  coordinates: string;
  highlights: string[];
  threats: string[];
  managementPlan: string;
}

const searchQuery = ref('');
const selectedRegion = ref('All Regions');

const regions = ['All Regions', 'Northern', 'Central', 'Southern'];

const filteredReserves = computed(() => {
  return forestReserves.filter((reserve) => {
    const matchesRegion =
      selectedRegion.value === 'All Regions' ||
      reserve.region === selectedRegion.value;

    const matchesSearch =
      reserve.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      reserve.district.toLowerCase().includes(searchQuery.value.toLowerCase());

    return matchesRegion && matchesSearch;
  });
});
</script>

<template>
  <div class="banner">
    <h2>Forest Reserves of Malawi</h2>
    <p>
      Discover Malawi's protected forest areas, their biodiversity, and
      opportunities for conservation, research, and sustainable recreation.
    </p>
  </div>
  <div class="section mx-auto">
    <!-- Search + Filters -->
    <div class="flex flex-col md:flex-row justify-between gap-4 mb-6">
      <input
        type="text"
        v-model="searchQuery"
        placeholder="Search forest reserves..."
        class="w-full md:w-1/2 px-4 py-2 border rounded-lg focus:ring focus:outline-none"
      />

      <div class="flex gap-2">
        <button
          v-for="region in regions"
          :key="region"
          @click="selectedRegion = region"
          :class="[
            'px-4 py-2 rounded-lg border',
            selectedRegion === region
              ? 'bg-black text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100',
          ]"
        >
          {{ region }}
        </button>
      </div>
    </div>

    <!-- Forest Reserve Cards -->
    <div class="grid md:grid-cols-2 gap-6">
      <div
        v-for="reserve in filteredReserves"
        :key="reserve.id"
        class="border grid grid-rows-[auto_1fr] overflow-hidden rounded-[var(--radius-m)] bg-white"
      >
        <!-- Image -->
        <div class="h-48 w-full bg-black/5 overflow-hidden">
          <img
            v-if="reserve.image"
            :src="`/forests/${reserve.image}`"
            alt="forest"
            class="h-full w-full object-cover"
          />
          <div
            v-else
            class="h-full w-full flex items-center justify-center bg-gray-100 text-gray-400"
          >
            No Image
          </div>
        </div>

        <!-- Content -->
        <div class="p-4 flex flex-col h-full">
          <div class="flex font-p-3 items-center gap-2 mb-2">
            <span
              class="bg-green-100 text-green-800 font-medium px-2 py-1 rounded-full"
              >{{ reserve.status }}</span
            >
            <span
              class="bg-gray-100 text-gray-700 font-medium px-2 py-1 rounded-full"
              >{{ reserve.type }}</span
            >
          </div>

          <span style="font-size: calc(var(--h4) * 0.8)" class="font-semibold">{{ reserve.name }}</span>
          <p class="font-p-2 text-gray-500 mb-3">{{ reserve.district }}</p>
          <p class="font-p-2 text-gray-700 line-clamp-3 mb-3">
            {{ reserve.description }}
          </p>

          <!-- Quick facts -->
          <div class="grid grid-cols-2 gap-2 text-sm mb-3 font-p-2">
            <div>
              <span class="font-semibold">Area:</span> {{ reserve.area }}
            </div>
            <div>
              <span class="font-semibold">Established:</span>
              {{ reserve.established }}
            </div>
          </div>

          <!-- Wildlife -->
          <div class="mb-3">
            <p class="font-semibold font-p-2 mb-1">Key Wildlife</p>
            <div class="flex flex-wrap gap-2 mt-1 font-p-3">
              <span
                v-for="(animal, index) in reserve.biodiversity.wildlife.slice(
                  0,
                  3
                )"
                :key="animal"
                class="bg-gray-100 text-xs px-2 py-1 rounded"
              >
                {{ animal }}
              </span>
              <span
                v-if="reserve.biodiversity.wildlife.length > 6"
                class="bg-gray-100 text-xs px-2 py-1 rounded"
              >
                +{{ reserve.biodiversity.wildlife.length - 3 }} more
              </span>
            </div>
          </div>

          <!-- Activities -->
          <div class="mb-3">
            <p class="font-semibold text-sm font-p-2">Activities</p>
            <div class="flex flex-wrap gap-2 mt-1 font-p-3">
              <span
                v-for="(act, index) in reserve.activities.slice(0, 3)"
                :key="act"
                class="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded"
              >
                {{ act }}
              </span>
              <span
                v-if="reserve.activities.length > 3"
                class="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded"
              >
                +{{ reserve.activities.length - 3 }} more
              </span>
            </div>
          </div>

         
    
        
            <button
            style="width: 100%;"
              class="w-full cta mt-auto text-center flex items-center justify-center"
            >
              View Details
            </button>
          
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

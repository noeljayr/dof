<script setup>
import { IconDownload, IconEye } from '@tabler/icons-vue';
import { ref, computed } from 'vue';

const categories = ['Legislation', 'Policies & Strategies', 'Miscellaneous'];
const selectedCategory = ref('Legislation');
const searchQuery = ref('');

// Data
const documents = ref({
  Legislation: [
    {
      title: 'Forest Act 2017',
      description:
        'Comprehensive legislation governing forest management and conservation in Malawi.',
      date: 'November 2016',
      size: '3.2 MB',
      fileType: 'PDF',
    },
    {
      title: 'Forestry Rules and Regulations 2018',
      description:
        'Detailed rules and regulations implementing the Forest Act 2017.',
      date: 'January 2024',
      size: '1.8 MB',
      fileType: 'PDF',
    },
    {
      title: 'Environmental Management Act (Forestry Sections)',
      description:
        'Environmental management provisions relating to forest conservation.',
      date: 'August 2017',
      size: '956 MB',
      fileType: 'PDF',
    },
    {
      title: 'Forest Landscape Restoration Strategy 2024-2030',
      description:
        'Strategic plan for restoring degraded forest landscapes across Malawi.',
      date: 'January 2024',
      size: '4.1 MB',
      fileType: 'PDF',
    },
  ],
  'Policies & Strategies': [
    {
      title: 'National Climate Adaptation Plan',
      description:
        "Framework outlining the country's strategy to adapt to climate change impacts.",
      date: 'March 2022',
      size: '2.4 MB',
      fileType: 'PDF',
    },
    {
      title: 'Sustainable Forestry Policy 2030',
      description:
        'Guidelines for sustainable forest management and biodiversity protection.',
      date: 'July 2021',
      size: '3.0 MB',
      fileType: 'PDF',
    },
  ],
  Miscellaneous: [
    {
      title: 'Community Forest User Guide',
      description:
        'Practical handbook for local communities to manage forest resources.',
      date: 'May 2019',
      size: '1.2 MB',
      fileType: 'PDF',
    },
    {
      title: 'Forest Fire Safety Manual',
      description:
        'Instructions and protocols for preventing and handling forest fires.',
      date: 'October 2020',
      size: '850 KB',
      fileType: 'PDF',
    },
  ],
});

const filteredDocuments = computed(() => {
  return documents.value[selectedCategory.value].filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});
</script>

<template>
  <div class="p-6 section">
    <div class="flex items-center justify-between mb-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search documents by title, description, or category..."
        class="border rounded-[var(--radius-s)] px-3 py-2 w-full max-w-xl"
      />
      <select
        v-model="selectedCategory"
        class="ml-4 border rounded-[var(--radius-s)] px-3 py-2"
      >
        <option v-for="cat in categories" :key="cat" :value="cat">
          {{ cat }}
        </option>
      </select>
    </div>

    <!-- Document List -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="doc in filteredDocuments"
        :key="doc.title"
        class="border rounded-[var(--radius-m)] p-4 bg-white flex flex-col truncate"
      >
        <div
          class="grid grid-cols-[1fr_auto] gap-2 truncate items-center justify-between mb-2"
        >
          <span class="text-[var(--primary)] truncate font-semibold font-p-1"
            >{{ doc.title }}
          </span>
          <span
            style="line-height: normal"
            class="bg-red-100 text-red-600 font-bold font-p-3 px-2 py-1 rounded"
            >PDF</span
          >
        </div>
        <p class="text-gray-600 font-p-2 mb-4 truncate">
          {{ doc.description }}
        </p>
        <div class="flex items-center text-gray-500 font-p-3 opacity-50 mb-4">
          <span>{{ doc.date }}</span>
          <span class="mx-4 opacity-50">• </span>
          <span>{{ doc.size }}</span>
        </div>

        <button style="width: 100%" class="cta-2 justify-center">
          <IconDownload color="white" class="h-4 w-4 mr-2" /> Download
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

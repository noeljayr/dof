<script setup lang="ts">
import {
  IconTarget,
  IconEye,
  IconHeart,
  IconCalendarWeek,
  IconBuilding,
} from '@tabler/icons-vue';

const forestryMilestones = [
  {
    year: 1947,
    category: 'Foundation',
    description:
      'Department of Forestry established under British colonial administration',
  },
  {
    year: 1964,
    category: 'Independence',
    description:
      'Post-independence restructuring and nationalization of forestry services',
  },
  {
    year: 1981,
    category: 'Policy Development',
    description: 'First National Forest Policy adopted',
  },
  {
    year: 1997,
    category: 'Legal Framework',
    description:
      'Forest Act 1997 enacted, establishing modern forest governance',
  },
  {
    year: 2016,
    category: 'Policy Reform',
    description: 'New National Forest Policy launched with community focus',
  },
  {
    year: 2017,
    category: 'Legal Reform',
    description:
      'Forest Act 2017 signed into law, strengthening conservation measures',
  },
  {
    year: 2022,
    category: 'Program Expansion',
    description:
      'Launch of major watershed management and restoration programs',
  },
];
</script>

<template>
  <div class="banner">
    <h2>About the Department of Forestry</h2>
    <p>
      Learn about history, leadership, mission, and commitment to sustainable
      forest management in Malawi since 1947.
    </p>
  </div>

  <div class="grid grid-cols-3 section gap-8">
    <div
      class="flex flex-col gap-3 border bg-white rounded-[var(--radius)] p-4"
    >
      <IconTarget
        color="var(--primary)"
        stroke-width="2px"
        class="h-12 w-12 opacity-80"
      />

      <span class="font-semibold text-[var(--primary)] font-h-3">Mission</span>
      <p class="opacity-80">
        To ensure sustainable management, conservation and development of forest
        resources for the socio-economic development of Malawi while maintaining
        environmental integrity.
      </p>
    </div>

    <div
      class="flex flex-col gap-3 border bg-white rounded-[var(--radius)] p-4"
    >
      <IconEye
        color="var(--primary)"
        stroke-width="2px"
        class="h-12 w-12 opacity-80"
      />

      <span class="font-semibold text-[var(--primary)] font-h-3">Vision</span>
      <p class="opacity-80">
        A Malawi with sustainably managed forest resources that contribute
        significantly to national development and environmental conservation.
      </p>
    </div>

    <div
      class="flex flex-col gap-3 border bg-white rounded-[var(--radius)] p-4"
    >
      <IconHeart
        color="var(--primary)"
        stroke-width="2px"
        class="h-12 w-12 opacity-80"
      />

      <span class="font-semibold text-[var(--primary)] font-h-3">Mission</span>
      <ul class="flex flex-col opacity-80 pl-4 list-disc mt-1">
        <li>Sustainability</li>
        <li>Transparency</li>
        <li>Community Participation</li>
        <li>Scientific Excellence</li>
        <li>Environmental Stewardship</li>
      </ul>
    </div>
  </div>

  <div class="grid gap-8 grid-cols-2 section">
    <div class="flex flex-col gap-2 w-[45ch]">
      <span class="font-semibold text-[var(--primary)] font-h-3"
        >Department</span
      >
      <p class="opacity-80">
        The Department of Forestry is the lead government agency responsible for
        forest policy formulation, regulation, and sustainable management of
        Malawi's forest resources. Established in 1947, we have been at the
        forefront of forest conservation and sustainable development for over 75
        years.

        <br />
        <br />

        Operating under the Ministry of Natural Resources and Climate Change,
        our department oversees the management of approximately 3.2 million
        hectares of forest land, representing about 34% of Malawi's total land
        area.
      </p>
    </div>

    <NuxtImg
      src="/63ce347a696c4285775450 1 (1).png"
      class="h-[90%] w-full rounded-[var(--radius-m)] object-cover"
    />
  </div>

  <div class="section">
    <div
      class="flex flex-col gap-4 p-4 bg-white border rounded-[var(--radius)]"
    >
      <span class="flex items-center font-p-1 font-semibold">
        <IconCalendarWeek class="h-4 w-4 mr-2" color="var(--primary)" />
        <span style="line-height: normal" class="font-semibold">
          Our history & Milestones
        </span>
      </span>

      <div v-for="m in forestryMilestones" class="flex gap-2 items-center">
        <span
          style="line-height: normal"
          class="h-14 w-14 mr-2 rounded-full font-p-1 items-center justify-center flex font-black bg-[#DEFCE8] text-[#176633]"
        >
          {{ m.year }}
        </span>
        <div class="flex flex-col">
          <span
            class="font-p-4 bg-[#ECEFF2] p-1.5 rounded-[0.5rem] font-medium w-fit mb-1"
            >{{ m.category }}</span
          >
          <span class="font-p-2">{{ m.description }}</span>
        </div>
      </div>
    </div>
  </div>

  <div class="section">
    <div
      class="flex flex-col gap-4 p-4 bg-white border rounded-[var(--radius)]"
    >
      <span class="flex items-center font-p-1 font-semibold">
        <IconBuilding class="h-4 w-4 mr-2" color="var(--primary)" />
        <span style="line-height: normal" class="font-semibold">
          Core Functions & Mandate
        </span>
      </span>

      <div class="grid grid-cols-2">
        <div class="flex flex-col">
          <span class="font-semibold"> Core Functions & Mandate </span>

          <ul class="flex flex-col opacity-80 pl-4 list-disc mt-1">
            <li>Sustainability</li>
            <li>Transparency</li>
            <li>Community Participation</li>
            <li>Scientific Excellence</li>
            <li>Environmental Stewardship</li>
          </ul>
        </div>

        <div class="flex flex-col">
          <span class="font-semibold"> Regulatory Functions </span>

          <ul class="flex flex-col opacity-80 pl-4 list-disc mt-1">
            <li>Management of government forest reserves</li>
            <li>Forest restoration and afforestation programs</li>
            <li>Community forest management support</li>
            <li>Research and development initiatives</li>
            <li>Technical advisory services</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

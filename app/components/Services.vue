<script setup lang="ts">
import {
  IconChristmasTree,
  IconCertificate,
  IconScale,
  IconSchool,
  IconMapPin,
  IconBriefcase,
} from '@tabler/icons-vue';

const forestryServices = {
  forestryPermitsLicenses: {
    title: 'Forestry Permits & Licenses',
    description:
      'Application and processing of various forestry permits, logging licenses, and timber transportation permits.',
    services: [
      'Login permits',
      'Transport permits',
      'Export licenses',
      'Processing permits',
    ],
    icon: IconChristmasTree,
  },
  forestManagementServices: {
    title: 'Forest Management Services',
    description:
      'Comprehensive forest management planning, monitoring, and technical advisory services.',
    services: [
      'Management plans',
      'Forest assessments',
      'Technical advice',
      'Monitoring services',
    ],
    icon: IconCertificate,
  },
  regulatoryCompliance: {
    title: 'Regulatory Compliance',
    description:
      'Enforcement of forestry laws and regulations to ensure sustainable forest management.',
    services: [
      'Compliance monitoring',
      'Legal enforcement',
      'Policy guidance',
      'Regulatory updates',
    ],
    icon: IconScale,
  },
  trainingCapacityBuilding: {
    title: 'Training & Capacity Building',
    description:
      'Educational programs and training for communities, stakeholders, and forestry professionals.',
    services: [
      'Community training',
      'Professional development',
      'Workshops',
      'Educational materials',
    ],
    icon: IconSchool,
  },
  forestResourceMapping: {
    title: 'Forest Resource Mapping',
    description:
      'Detailed mapping and inventory services for forest resources and land use planning.',
    services: [
      'Resource mapping',
      'Inventory services',
      'GIS mapping',
      'Land use planning',
    ],
    icon: IconMapPin,
  },
  consultancyServices: {
    title: 'Consultancy Services',
    description:
      'Professional consultancy services for private sector and development partners.',
    services: [
      'Technical consulting',
      'Project development',
      'Impact assessments',
      'Advisory services',
    ],
    icon: IconBriefcase,
  },
};
</script>

<template>
  <div
  id="services"
    class="w-full section py-[8rem] bg-[#dfe2e6]/30  flex flex-col gap-2 items-center"
  >
    <span
      class="font-p-4 font-medium px-3 py-1 border border-[rgba(26,26,26,0.05)] w-fit bg-[rgba(26,26,26,0.05)] rounded-full"
      >Our services</span
    >

    <div class="grid gap-8 grid-cols-3 mt-6">
      <div
        class="bg-white p-4 rounded-[var(--radius-m)] border border-[var(--black)]/2 flex flex-col gap-3"
        v-for="(service, key) in forestryServices"
        :key="key"
      >
        <div class="flex gap-2 items-center">
          <div
            class="flex items-center justify-center bg-[#E7F6F0] service-icon"
          >
            <component :is="service.icon" class="w-5 h-5" />
          </div>
          <span>{{ service.title }}</span>
        </div>
        <p class="font-p-2">{{ service.description }}</p>
        <div class="font-p-2 mt-2 flex flex-col gap-2 mb-2">
          <span
            class="grid grid-cols-[auto_1fr] gap-2 items-center font-normal"
            v-for="item in service.services"
            :key="item"
          >
            <span class="h-1 w-1 rounded-full bg-[var(--primary)]"></span>
            <span class="opacity-75 font-normal">{{ item }}</span>
          </span>
        </div>

        <NuxtLink
          href="/contact"
          style="transition: ease 0.5s;"
          class="font-p-2 mt-auto font-medium bg-white hover:brightness-[95%] w-full flex items-center justify-center py-2 rounded-[var(--radius-s)] border border-[var(--black)]/2"
          >Learn more</NuxtLink
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
.service-icon {
  height: 2.5rem;
  width: 2.5rem;
  border-radius: calc(var(--radius-s) * 0.75);
}

.service-icon svg {
  stroke: var(--primary);
}
</style>

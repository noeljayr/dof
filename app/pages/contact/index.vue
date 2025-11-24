<template>
  <div class="banner">
    <h2>Conctact us</h2>
    <p>
      Get in touch with the Department of Forestry for inquiries, services, or
      support.
    </p>
  </div>

  <div class="grid grid-cols-[30%_1fr] gap-8 section">
    <div class="flex flex-col gap-4">
      <div
        class="flex flex-col bg-white gap-4 p-4 border rounded-[var(--radius-m)] h-fit"
      >
        <span class="flex items-center gap-2 font-semibold font-p-1">
          <IconBuilding color="var(--primary)" class="h-4 w-4" /> Head Office
        </span>

        <div class="flex gap-2">
          <span class="flex gap-2">
            <IconMapPin color="var(--primary)" class="h-3.5 w-3.5" />
          </span>
          <div class="flex flex-col gap-1.5">
            <span class="font-medium">Department of Forestry</span>
            <span class="opacity-50 font-p-2">P.O. Box 30048</span>
            <span class="opacity-50 font-p-2">Lilongwe 3, Malawi</span>
          </div>
        </div>

        <div class="flex gap-2">
          <span class="flex gap-2">
            <IconPhone color="var(--primary)" class="h-3.5 w-3.5" />
          </span>
          <div class="flex flex-col gap-1.5">
            <span class="font-medium">+265 01 773 462</span>
            <span class="opacity-50 font-p-2">Main Office</span>
          </div>
        </div>

        <div class="flex gap-2">
          <span class="flex gap-2">
            <IconMail color="var(--primary)" class="h-3.5 w-3.5" />
          </span>
          <div class="flex flex-col gap-1.5">
            <span class="font-medium">info@forestry.gov.mw</span>
            <span class="opacity-50 font-p-2">General Inquiries</span>
          </div>
        </div>

        <div class="flex gap-2">
          <span class="flex gap-2">
            <IconClock color="var(--primary)" class="h-3.5 w-3.5" />
          </span>
          <div class="flex flex-col gap-1.5">
            <span class="font-medium">Office Hours</span>
            <span class="opacity-50 font-p-2"
              >Monday - Friday: 8:00 AM - 4:30 PM</span
            >
            <span class="opacity-50 font-p-2"
              >Saturday: 8:00 AM - 12:00 PM</span
            >
            <span class="opacity-50 font-p-2">Sunday: Closed</span>
          </div>
        </div>
      </div>

      <div
        class="flex flex-col bg-white gap-4 p-4 border rounded-[var(--radius-m)] h-fit"
      >
        <span class="flex items-center gap-2 font-semibold font-p-1">
          Regional Offices
        </span>

        <div class="flex flex-col gap-2">
          <span class="font-medium">Northern Region</span>
          <span class="opacity-50 font-p-2">Mzuzu: +265 1 333 244</span>
        </div>

        <div class="flex flex-col gap-2">
          <span class="font-medium">Central Region</span>
          <span class="opacity-50 font-p-2">Mzuzu: +265 1 333 244</span>
        </div>

        <div class="flex flex-col gap-2">
          <span class="font-medium">Southern Region</span>
          <span class="opacity-50 font-p-2">Blantyre: +265 1 622 222</span>
        </div>
      </div>
    </div>

    <ContactForm />
  </div>
</template>

<script setup lang="ts">
import {
  IconBuilding,
  IconMapPin,
  IconPhone,
  IconMail,
  IconClock,
} from '@tabler/icons-vue';
</script>

<style scoped></style>

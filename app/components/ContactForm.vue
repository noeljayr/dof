<template>
  <div
    class="flex flex-col bg-white gap-4 p-4 border rounded-[var(--radius-m)] h-fit"
  >
    <span class="flex items-center gap-2 font-semibold font-p-1">
      Send us a message
    </span>

    <div class="grid grid-cols-2 gap-4">
      <div class="flex flex-col gap-1">
        <span class="font-semibold opacity-70">First name</span>
        <input
          type="text"
          class="h-[2.25rem] border p-2 rounded-[var(--radius-s)] focus-within:outline-[rgba(6,159,100,0.15)] font-medium bg-[#FAFAFA]"
          placeholder="e.g. John"
        />
      </div>

      <div class="flex flex-col gap-1">
        <span class="font-semibold opacity-70">Last name</span>
        <input
          type="text"
          class="h-[2.25rem] border p-2 rounded-[var(--radius-s)] focus-within:outline-[rgba(6,159,100,0.15)] font-medium bg-[#FAFAFA]"
          placeholder="e.g. Phiri"
        />
      </div>

      <div class="flex flex-col gap-1">
        <span class="font-semibold opacity-70">Email</span>
        <input
          type="text"
          class="h-[2.25rem] border p-2 rounded-[var(--radius-s)] focus-within:outline-[rgba(6,159,100,0.15)] font-medium bg-[#FAFAFA]"
          placeholder="e.g. example@gmail.com"
        />
      </div>

      <div class="flex flex-col gap-1">
        <span class="font-semibold opacity-70 flex items-center gap-2">Phone  <span class="opacity-40">(optional)</span></span>
        <input
          type="text"
          class="h-[2.25rem] border p-2 rounded-[var(--radius-s)] focus-within:outline-[rgba(6,159,100,0.15)] font-medium bg-[#FAFAFA]"
          placeholder="e.g. +265881234567"
        />
      </div>

      <div class="flex flex-col gap-1 col-span-2">
        <span class="font-semibold opacity-70">Subject</span>
        <input
          type="text"
          class="h-[2.25rem] border p-2 rounded-[var(--radius-s)] focus-within:outline-[rgba(6,159,100,0.15)] font-medium bg-[#FAFAFA]"
          placeholder="Subject of your inquiry"
        />
      </div>

      <div class="flex flex-col gap-1 col-span-2">
        <span class="font-semibold opacity-70">Message</span>
        <textarea
          type="text"
          class="h-[5rem] resize-none border p-2 rounded-[var(--radius-s)] focus-within:outline-[rgba(6,159,100,0.15)] font-medium bg-[#FAFAFA]"
          placeholder="Inquiry details"
        ></textarea>
      </div>

      <button class="cta col-span-2 mx-auto">Send message</button>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>

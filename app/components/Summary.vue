<template>
  <div class="bg-[#072e1f] section py-[4rem] grid summary">
    <div class="grid grid-cols-[auto_auto] gap-8 justify-between relative">
      <div class="flex flex-col">
        <div class="flex flex-col gap-16">
          <div class="flex flex-col gap-2">
            <span class="font-semibold font-h-3">
              Protecting forests since
              <span class="font-semibold text-primary">1942</span>
            </span>
            <p class="opacity-75 w-[45ch]">
              We were established to manage Malawi's National Forest Policy and
              Forestry Act, and to provide technical guidance and to facilitate
              forestry development on customary land and forest reserves.
            </p>
          </div>

          <div class="flex items-center gap-16">
            <div class="flex flex-col items-center gap-1">
              <NuxtImg src="/open-book 1.png" class="h-[3.5rem] w-[3.5rem]" />
              <span class="font-p-3 font-bold opacity-50">Civic Education</span>
            </div>

            <div class="flex flex-col items-center gap-1">
              <NuxtImg src="/hummer.png" class="h-[3.5rem] w-[3.5rem]" />
              <span class="font-p-3 font-bold opacity-50">Civic Education</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-16 mt-16">
          <div class="flex flex-col gap-2">
            <span class="font-semibold font-h-3"> Our Vision & Mission </span>
            <ul class="opacity-75 w-[45ch] list-disc pl-4 space-y-2">
              <li class="">
                The <b class="text-primary">vision</b> is to become a dynamic,
                high-performing, consultative authority that promotes
                sustainable development.
              </li>

              <li class="">
                The <b class="text-primary">mission</b> is to promote active
                stakeholder participation in utilization of forest resources,
                goods, and services.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <hr
        class="absolute h-full w-[1px] opacity-25 bg-white self-center justify-self-center"
      />

      <div class="flex flex-col">
        <div class="flex gap-16 flex-col-reverse">
          <div class="flex flex-col gap-2">
            <span class="font-semibold font-h-3"> Our Mandate </span>
            <p class="opacity-75 w-[45ch]">
              To ensure sustainable development, conservation and utilisation of
              forestry resources for socio-economic growth and development of
              Malawi.
            </p>
          </div>

          <div class="flex items-center gap-16">
            <div class="flex flex-col items-center gap-1">
              <NuxtImg src="/recycle-2.png" class="h-[3.5rem] w-[3.5rem]" />
              <span class="font-p-3 font-bold opacity-50">Conservation</span>
            </div>

            <div class="flex flex-col items-center gap-1">
              <NuxtImg src="/growth.png" class="h-[3.5rem] w-[3.5rem]" />
              <span class="font-p-3 font-bold opacity-50"
                >Socio-economic growth</span
              >
            </div>
          </div>
        </div>

        <div class="flex gap-16 mt-16 flex-col-reverse">
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-16 mt-16">
              <div class="flex flex-col items-center gap-1">
                <NuxtImg src="/recycle 1.png" class="h-[3.5rem] w-[3.5rem]" />
                <span class="font-p-3 font-bold opacity-50"
                  >Sustainability</span
                >
              </div>

              <div class="flex flex-col items-center gap-1">
                <NuxtImg src="/Frame 81.png" class="h-[3.5rem] w-[3.5rem]" />
                <span class="font-p-3 font-bold opacity-50"
                  >Stakeholder participation</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.summary * {
  color: #fff;
}

.text-primary {
  color: var(--primary);
}
</style>

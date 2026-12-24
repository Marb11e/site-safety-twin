<template>
  <section
    class="relative flex h-[44%] min-h-0 shrink-0 flex-col overflow-hidden rounded border border-[rgba(0,240,255,0.3)] bg-[rgba(6,20,48,0.7)] backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.1),inset_0_0_15px_rgba(0,240,255,0.05)]"
    @mouseenter="pause"
    @mouseleave="resume"
  >
    <header class="flex shrink-0 items-center gap-2 border-b border-[rgba(0,240,255,0.15)] bg-gradient-to-r from-[rgba(0,240,255,0.1)] to-transparent px-3 py-2">
      <span class="flex h-6 w-6 items-center justify-center rounded bg-[rgba(0,240,255,0.12)] text-[#00F0FF]">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
      </span>
      <h3 class="flex-1 truncate text-[13px] font-semibold text-white">作业区域示意</h3>
      <span class="flex items-center gap-1.5 rounded-full border border-green-500/40 bg-green-500/15 px-2 py-[1px] text-[10px] font-bold tracking-wider text-green-400">
        <span class="relative flex h-1.5 w-1.5">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
          <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_6px_#4ade80]"></span>
        </span>
        DEMO
      </span>
    </header>

    <div class="group relative min-h-0 flex-1">
      <img
        v-for="(photo, i) in photos"
        :key="photo.id"
        :src="photo.url"
        :alt="photo.location"
        class="absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-in-out"
        :class="i === activeIndex
          ? 'scale-105 opacity-100 duration-[5000ms]'
          : 'pointer-events-none scale-100 opacity-0'"
      />

      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[rgba(2,8,23,0.92)] via-[rgba(2,8,23,0.45)] to-transparent"></div>

      <button
        class="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(0,240,255,0.4)] bg-[rgba(3,12,34,0.6)] text-[#00F0FF] opacity-0 transition-all duration-300 hover:bg-[rgba(0,240,255,0.25)] group-hover:opacity-100"
        @click="prev"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
      </button>
      <button
        class="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(0,240,255,0.4)] bg-[rgba(3,12,34,0.6)] text-[#00F0FF] opacity-0 transition-all duration-300 hover:bg-[rgba(0,240,255,0.25)] group-hover:opacity-100"
        @click="next"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
      </button>

      <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-3 pb-2.5">
        <div class="min-w-0">
          <div class="truncate text-[12px] font-semibold text-white drop-shadow">{{ current.location }}</div>
          <div class="mt-0.5 font-[Orbitron] text-[10px] text-[#00F0FF] drop-shadow">{{ current.timestamp }}</div>
        </div>
        <div class="flex shrink-0 items-center gap-1.5 pb-0.5">
          <button
            v-for="(photo, i) in photos"
            :key="`dot-${photo.id}`"
            class="h-1.5 rounded-full transition-all duration-300"
            :class="i === activeIndex
              ? 'w-4 bg-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.8)]'
              : 'w-1.5 bg-white/30 hover:bg-white/60'"
            @click="goTo(i)"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { sitePhotos, type SitePhoto } from '@/config/sitePhotos'

const photos: SitePhoto[] = sitePhotos
const activeIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const current = computed(() => photos[activeIndex.value])

const goTo = (i: number) => {
  activeIndex.value = i
}
const next = () => {
  activeIndex.value = (activeIndex.value + 1) % photos.length
}
const prev = () => {
  activeIndex.value = (activeIndex.value - 1 + photos.length) % photos.length
}

const start = () => {
  stop()
  timer = setInterval(next, 4500)
}
const stop = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}
const pause = () => stop()
const resume = () => start()

onMounted(start)
onUnmounted(stop)
</script>

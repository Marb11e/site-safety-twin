<template>
  <section
    class="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded border backdrop-blur-md transition-shadow"
    :class="flashing
      ? 'border-red-500/70 bg-[rgba(40,8,12,0.78)] shadow-[0_0_28px_rgba(245,63,63,0.55),inset_0_0_22px_rgba(245,63,63,0.18)]'
      : 'border-[rgba(0,240,255,0.3)] bg-[rgba(6,20,48,0.7)] shadow-[0_0_15px_rgba(0,240,255,0.1),inset_0_0_15px_rgba(0,240,255,0.05)]'"
  >
    <header class="flex shrink-0 items-center gap-2 border-b border-[rgba(0,240,255,0.15)] bg-gradient-to-r from-[rgba(245,63,63,0.12)] to-transparent px-3 py-2">
      <span class="flex h-6 w-6 items-center justify-center rounded bg-red-500/15 text-red-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </span>
      <h3 class="flex-1 truncate text-[13px] font-semibold text-white">现场综合高危告警中心</h3>
      <span class="flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/15 px-2 py-[1px] text-[10px] font-bold text-red-400 animate-[badge-blink_1.6s_ease-in-out_infinite]">
        <span class="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444] animate-pulse"></span>
        实时告警 {{ alarms.length }} 条
      </span>
    </header>

    <TransitionGroup
      ref="listRef"
      tag="div"
      name="alarm"
      class="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      @mouseenter="paused = true"
      @mouseleave="paused = false"
    >
      <template v-for="item in displayAlarms" :key="item.rowKey">
        <div
          :data-seam="item.dup ? 'seam' : null"
          class="flex cursor-pointer items-center gap-2 rounded-[5px] border-l-[3px] bg-[rgba(3,12,34,0.7)] px-2 py-[6px] transition-all duration-200 hover:translate-x-[2px] hover:bg-[rgba(0,240,255,0.08)] hover:shadow-[0_0_12px_rgba(0,240,255,0.15)]"
          :class="item.event.level === 'high'
            ? 'border-l-red-500 bg-red-500/[0.07]'
            : 'border-l-amber-500'"
          @click="emit('locate', item.event)"
        >
          <span class="w-[42px] shrink-0 font-[Orbitron] text-[10px] text-slate-400">{{ item.event.time }}</span>

          <span
            class="shrink-0 rounded-[3px] border px-1.5 py-[1px] text-[10px] leading-4 whitespace-nowrap"
            :class="item.event.category === 'intrusion'
              ? 'border-red-500/50 bg-red-500/20 text-red-400 shadow-[0_0_8px_rgba(239,68,68,0.35)]'
              : 'border-amber-500/50 bg-amber-500/20 text-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.35)]'"
          >{{ item.event.category === 'intrusion' ? '区域闯入' : '安全带违规' }}</span>

          <div class="min-w-0 flex-1">
            <div class="truncate text-[12px] font-medium leading-tight text-slate-100">{{ item.event.target }}</div>
            <div class="mt-[1px] truncate text-[10px] leading-tight text-slate-400">
              <span :class="item.event.category === 'intrusion' ? 'text-red-300/90' : 'text-amber-300/90'">{{ item.event.detail }}</span>
              <span class="text-slate-500"> · {{ item.event.deviceId }}</span>
            </div>
          </div>

          <div class="flex shrink-0 flex-col items-end gap-[3px]">
            <span class="font-[Orbitron] text-[10px]" :class="item.event.level === 'high' ? 'text-red-400' : 'text-amber-300'">
              {{ item.event.confidence }}%
            </span>
            <button
              class="rounded border px-1.5 py-[2px] text-[10px] leading-none transition-all"
              :class="btnClass(item.event.id)"
              @click.stop="onRespond(item.event)"
            >{{ btnText(item.event.id) }}</button>
          </div>
        </div>
      </template>
    </TransitionGroup>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import type { AlarmEvent } from '@/composables/useAlarmStream'

const props = defineProps<{ alarms: AlarmEvent[] }>()
const emit = defineEmits<{
  locate: [event: AlarmEvent]
  respond: [event: AlarmEvent]
}>()

interface DisplayRow {
  rowKey: string
  event: AlarmEvent
  dup: boolean
}

const displayAlarms = computed<DisplayRow[]>(() => {
  const base = props.alarms.map((event) => ({ rowKey: event.id, event, dup: false }))
  if (props.alarms.length < 6) return base
  return [...base, ...props.alarms.map((event) => ({ rowKey: `${event.id}#dup`, event, dup: true }))]
})

const listRef = ref<{ $el: HTMLElement } | HTMLElement | null>(null)
const paused = ref(false)
const flashing = ref(false)
let seam = 0
let raf = 0
let flashTimer: ReturnType<typeof setTimeout> | null = null

const scrollEl = (): HTMLElement | null => {
  const ref = listRef.value
  if (!ref) return null
  return '$el' in ref ? ref.$el : ref
}

const measureSeam = () => {
  const el = scrollEl()
  const seamEl = el?.querySelector('[data-seam="seam"]') as HTMLElement | null
  seam = seamEl ? seamEl.offsetTop : 0
}

const tick = () => {
  const el = scrollEl()
  if (el && !paused.value && seam > 0) {
    el.scrollTop += 0.35
    if (el.scrollTop >= seam) el.scrollTop -= seam
  }
  raf = requestAnimationFrame(tick)
}

watch(() => props.alarms, () => nextTick(measureSeam), { deep: false })

watch(() => props.alarms[0]?.id, (id, oldId) => {
  if (!id || id === oldId) return
  const newest = props.alarms[0]
  if (newest.level !== 'high') return
  flashing.value = false
  requestAnimationFrame(() => {
    flashing.value = true
    if (flashTimer) clearTimeout(flashTimer)
    flashTimer = setTimeout(() => (flashing.value = false), 1800)
  })
})

const stateMap = reactive<Record<string, 'pending' | 'resolved'>>({})

const btnText = (id: string) => {
  const s = stateMap[id]
  return s === 'pending' ? '处置中' : s === 'resolved' ? '已处置' : '一键处置'
}

const btnClass = (id: string) => {
  const s = stateMap[id]
  if (s === 'pending') return 'border-amber-300 bg-gradient-to-br from-amber-500 to-yellow-400 font-semibold text-[#020817] shadow-[0_0_12px_rgba(251,191,36,0.5)] cursor-wait'
  if (s === 'resolved') return 'border-green-500/45 bg-green-500/15 text-green-400 cursor-default'
  return 'border-red-500/50 bg-red-500/15 text-red-400 animate-[btn-pulse_1.5s_ease-in-out_infinite] hover:bg-red-500/30'
}

const onRespond = (event: AlarmEvent) => {
  if (stateMap[event.id]) return
  stateMap[event.id] = 'pending'
  emit('respond', event)
  setTimeout(() => (stateMap[event.id] = 'resolved'), 2000)
}

onMounted(async () => {
  await nextTick()
  measureSeam()
  raf = requestAnimationFrame(tick)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  if (flashTimer) clearTimeout(flashTimer)
})
</script>

<style scoped>
.alarm-enter-active {
  transition: all 0.45s ease;
}
.alarm-enter-from {
  opacity: 0;
  transform: translateX(-14px);
}
.alarm-leave-active {
  transition: all 0.3s ease;
  position: absolute;
}
.alarm-leave-to {
  opacity: 0;
}
.alarm-move {
  transition: transform 0.45s ease;
}

@keyframes badge-blink {
  0%, 100% { box-shadow: 0 0 4px rgba(239, 68, 68, 0.2); }
  50% { box-shadow: 0 0 12px rgba(239, 68, 68, 0.55); }
}
@keyframes btn-pulse {
  0%, 100% { box-shadow: 0 0 5px rgba(239, 68, 68, 0.3); }
  50% { box-shadow: 0 0 14px rgba(239, 68, 68, 0.7); }
}
</style>

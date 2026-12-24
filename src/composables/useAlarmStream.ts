import { ref, onUnmounted } from 'vue'

export type AlarmCategory = 'intrusion' | 'belt'
export type AlarmLevel = 'high' | 'medium'

export interface AlarmEvent {
  id: string
  category: AlarmCategory
  level: AlarmLevel
  time: string
  person: string
  workerId: string
  zone: string
  deviceId: string
  detail: string
  target: string
  confidence: number
  x: number
  y: number
  z: number
}

const personnel = ['人员01', '人员02', '人员03', '人员04', '人员05', '人员06', '人员07', '人员08', '人员09', '人员10', '人员11', '人员12']
const jobTypes = ['架子工', '电焊工', '钢筋工', '信号司索工', '砌筑工', '电工']
const beltViolations = ['未系安全带', '未高挂低用', '安全绳脱落', '安全带超期未检']
const zones = ['塔吊回转区', '基坑临边区', '高空作业平台', '卸料平台', '配电房', '综合管廊A段']
const intrusionDetails = ['无证闯入危险区域', '越界进入警戒区', '临边滞留超时']

const MAX_EVENTS = 24

const pad = (n: number) => n.toString().padStart(2, '0')

const timeByOffset = (offsetSec: number): string => {
  const d = new Date(Date.now() - offsetSec * 1000)
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

const rand = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

export const useAlarmStream = () => {
  const alarms = ref<AlarmEvent[]>([])
  let timer: ReturnType<typeof setTimeout> | null = null
  let seq = 0

  const buildEvent = (category: AlarmCategory, offsetSec: number): AlarmEvent => {
    const level: AlarmLevel = Math.random() > 0.45 ? 'high' : 'medium'
    const person = rand(personnel)
    const workerId = `W${pad(Math.floor(Math.random() * 20) + 1)}`
    const common = {
      id: `evt-${Date.now()}-${seq++}`,
      level,
      time: timeByOffset(offsetSec),
      person,
      workerId,
      confidence: 91 + Math.floor(Math.random() * 9),
      x: -50 + Math.random() * 70,
      y: Math.random() * 10,
      z: -25 + Math.random() * 50
    }

    if (category === 'intrusion') {
      const zone = rand(zones)
      return {
        ...common,
        category,
        zone,
        target: zone,
        detail: rand(intrusionDetails),
        deviceId: `TAG-${pad(Math.floor(Math.random() * 100) + 1)}`
      }
    }

    const jobType = rand(jobTypes)
    return {
      ...common,
      category,
      zone: '高空作业区',
      target: `${person} · ${jobType}`,
      detail: rand(beltViolations),
      jobType,
      deviceId: `BELT-${pad(Math.floor(Math.random() * 100) + 1)}`
    }
  }

  const seed = () => {
    const initial: AlarmEvent[] = []
    for (let i = 0; i < 8; i++) {
      const category: AlarmCategory = i % 2 === 0 ? 'intrusion' : 'belt'
      initial.push(buildEvent(category, (i + 1) * 90 + Math.floor(Math.random() * 60)))
    }
    initial.sort((a, b) => b.time.localeCompare(a.time))
    alarms.value = initial
  }

  const pushEvent = () => {
    const category: AlarmCategory = Math.random() > 0.5 ? 'intrusion' : 'belt'
    alarms.value.unshift(buildEvent(category, 0))
    if (alarms.value.length > MAX_EVENTS) alarms.value.length = MAX_EVENTS
  }

  const schedule = () => {
    timer = setTimeout(() => {
      pushEvent()
      schedule()
    }, 5000 + Math.random() * 4000)
  }

  const startSimulation = () => {
    if (alarms.value.length === 0) seed()
    if (!timer) schedule()
  }

  const stopSimulation = () => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  onUnmounted(stopSimulation)

  return { alarms, startSimulation, stopSimulation }
}

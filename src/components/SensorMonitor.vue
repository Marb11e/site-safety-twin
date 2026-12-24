<template>
  <el-dialog
    :model-value="visible"
    title=""
    width="92%"
    top="4vh"
    class="sensor-dialog"
    destroy-on-close
    @update:model-value="(v) => emit('update:visible', v)"
    @opened="initAll"
    @closed="destroyAll"
  >
    <div class="sensor-monitor">
      <!-- ============ 左侧：人体安全带状态示意图 ============ -->
      <div class="figure-panel">
        <div class="panel-tag" :class="anyAlarm ? 'alarm' : 'normal'">
          <i class="tag-dot"></i>{{ anyAlarm ? '报警中' : '监控中' }}
        </div>

        <h3 class="figure-title">人体安全带佩戴状态</h3>

        <div class="figure-wrap">
          <svg viewBox="0 0 220 330" class="body-svg">
            <!-- 安全绳（挂钩到头顶上方锚点） -->
            <line x1="110" y1="6" x2="110" y2="34" stroke="#00F0FF" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>

            <!-- 头部 -->
            <circle cx="110" cy="52" r="19" fill="rgba(0,240,255,0.06)" stroke="rgba(0,240,255,0.55)" stroke-width="1.8"/>
            <!-- 安全帽 -->
            <path d="M91 47 Q110 28 129 47" fill="none" stroke="#FFD666" stroke-width="2.4" stroke-linecap="round"/>
            <rect x="89" y="45" width="42" height="4.5" rx="2" fill="#FFD666" opacity="0.85"/>

            <!-- 躯干 -->
            <path d="M86 74 Q110 66 134 74 L140 168 Q110 176 80 168 Z"
                  fill="rgba(0,240,255,0.05)" stroke="rgba(0,240,255,0.45)" stroke-width="1.8"/>
            <!-- 手臂 -->
            <path d="M86 78 L66 128 L60 168" fill="none" stroke="rgba(0,240,255,0.4)" stroke-width="7" stroke-linecap="round"/>
            <path d="M134 78 L154 128 L160 168" fill="none" stroke="rgba(0,240,255,0.4)" stroke-width="7" stroke-linecap="round"/>
            <!-- 双腿 -->
            <path d="M96 172 L92 236 L88 300" fill="none" stroke="rgba(0,240,255,0.4)" stroke-width="9" stroke-linecap="round"/>
            <path d="M124 172 L128 236 L132 300" fill="none" stroke="rgba(0,240,255,0.4)" stroke-width="9" stroke-linecap="round"/>

            <!-- 安全带织带：肩带 -->
            <line x1="88" y1="76" x2="106" y2="150" stroke="#7A95FF" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
            <line x1="132" y1="76" x2="114" y2="150" stroke="#7A95FF" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
            <!-- 腰带 -->
            <rect x="80" y="150" width="60" height="9" rx="4" fill="none" stroke="#00F0FF" stroke-width="2.6"/>
            <!-- 腿带 -->
            <path d="M97 168 Q94 200 90 238" fill="none" stroke="#7A95FF" stroke-width="2.8" opacity="0.85"/>
            <path d="M123 168 Q126 200 130 238" fill="none" stroke="#7A95FF" stroke-width="2.8" opacity="0.85"/>
            <!-- 背部 D 环（挂绳点） -->
            <circle cx="110" cy="82" r="4.5" fill="none" stroke="#FFD666" stroke-width="2"/>

            <!-- 传感器节点 -->
            <g v-for="n in nodes" :key="n.key" class="node-group" :class="[n.status, { selected: selectedNode === n.key }]" @click="selectNode(n)">
              <circle :cx="n.cx" :cy="n.cy" r="13" class="node-halo"/>
              <circle :cx="n.cx" :cy="n.cy" r="7.5" class="node-core"/>
              <circle v-if="selectedNode === n.key" :cx="n.cx" :cy="n.cy" r="12" class="node-select-ring"/>
              <text :x="n.lx" :y="n.ly" class="node-label">{{ n.short }}</text>
            </g>
          </svg>
        </div>

        <!-- 节点图例列表 -->
        <div class="node-legend">
          <div
            v-for="n in nodes"
            :key="n.key"
            class="legend-item"
            :class="[n.status, { selected: selectedNode === n.key }]"
            @click="selectNode(n)"
          >
            <span class="legend-dot" :class="n.status"></span>
            <span class="legend-name">{{ n.name }}</span>
            <span class="legend-id">{{ n.deviceId }}</span>
            <span class="legend-state" :class="n.status">{{ statusText(n.status) }}</span>
          </div>
        </div>
      </div>

      <!-- ============ 右侧：实时波形面板 ============ -->
      <div class="wave-panel">
        <!-- 特征参数卡片栏 -->
        <div class="feat-bar">
          <div class="feat-card">
            <div class="feat-label">当前窗口</div>
            <div class="feat-value cyan">
              {{ windowSec }}s
              <el-switch
                v-model="windowShort"
                inline-prompt
                active-text="5s"
                inactive-text="15s"
                size="small"
                class="win-switch"
              />
            </div>
          </div>
          <div class="feat-card">
            <div class="feat-label">识别阶段</div>
            <div class="feat-value cyan">{{ stage }}</div>
          </div>
          <div class="feat-card">
            <div class="feat-label">G0 静止偏差</div>
            <div class="feat-value">{{ features.G0 }}<small>g</small></div>
          </div>
          <div class="feat-card">
            <div class="feat-label">GA 合加速度</div>
            <div class="feat-value" :class="features.GA > 1.6 ? 'red' : ''">{{ features.GA }}<small>g</small></div>
          </div>
          <div class="feat-card">
            <div class="feat-label">JA 合角速度</div>
            <div class="feat-value" :class="features.JA > 60 ? 'red' : ''">{{ features.JA }}<small>°/s</small></div>
          </div>
          <div class="feat-card" :class="anyAlarm ? 'feat-alarm' : 'feat-ok'">
            <div class="feat-label">防抖状态</div>
            <div class="feat-value alarm-txt">
              <i class="tag-dot" :class="anyAlarm ? 'red-dot' : 'green-dot'"></i>
              {{ anyAlarm ? '已报警' : '正常' }}
            </div>
          </div>

          <!-- 量纲切换 -->
          <div class="mode-switch">
            <button
              class="mode-btn"
              :class="{ active: mode === 'gyro' }"
              @click="switchMode('gyro')"
            >角速度 (°/s)</button>
            <button
              class="mode-btn"
              :class="{ active: mode === 'acc' }"
              @click="switchMode('acc')"
            >加速度 (g)</button>
          </div>
        </div>

        <!-- 波形图表 -->
        <div
          v-for="d in chartDevices"
          :key="d.key"
          class="wave-card"
          :class="{ highlight: selectedNode === d.nodeKey }"
          @click="selectedNode = d.nodeKey"
        >
          <div class="wave-head">
            <span class="wave-dot" :class="nodeStatus(d.nodeKey)"></span>
            <span class="wave-name">{{ d.name }}</span>
            <span class="wave-id tech-font">{{ d.deviceId }}_UDP</span>
            <span class="wave-mode">{{ mode === 'acc' ? '三轴加速度 / g' : '三轴角速度 / °/s' }}</span>
            <span class="wave-live"><i class="tag-dot green-dot"></i>实时</span>
          </div>
          <div :ref="(el) => setChartRef(d.key, el)" class="wave-chart"></div>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, computed, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  visible: { type: Boolean, default: false },
  device: { type: Object, default: null }
})
const emit = defineEmits(['update:visible'])

// ==================== 传感器节点定义（对应 CSV 列后缀 <DEVICE>_UDP） ====================
const nodes = reactive([
  { key: 'rope',      nodeKey: 'rope',      deviceId: 'WT5500005602', name: '安全绳钩头', short: '绳钩', cx: 110, cy: 26,  lx: 124, ly: 22,  status: 'normal' },
  { key: 'lShoulder', nodeKey: 'lShoulder', deviceId: '6831',        name: '左肩带',     short: '左肩', cx: 80,  cy: 92,  lx: 14,  ly: 88,  status: 'normal' },
  { key: 'rShoulder', nodeKey: 'rShoulder', deviceId: '6832',        name: '右肩带',     short: '右肩', cx: 140, cy: 92,  lx: 152, ly: 88,  status: 'normal' },
  { key: 'belt',      nodeKey: 'belt',      deviceId: 'WT5500006471', name: '腰带',      short: '腰带', cx: 110, cy: 158, lx: 124, ly: 162, status: 'normal' },
  { key: 'lLeg',      nodeKey: 'lLeg',      deviceId: '6849',        name: '左腿带',     short: '左腿', cx: 90,  cy: 252, lx: 18,  ly: 256, status: 'normal' },
  { key: 'rLeg',      nodeKey: 'rLeg',      deviceId: '6850',        name: '右腿带',     short: '右腿', cx: 130, cy: 252, lx: 148, ly: 256, status: 'normal' }
])

// 右侧波形图仅展示两个核心节点：安全绳 & 腰带
const chartDevices = [
  { key: 'rope', nodeKey: 'rope', deviceId: 'WT5500005602', name: '安全绳传感器' },
  { key: 'belt', nodeKey: 'belt', deviceId: 'WT5500006471', name: '腰带传感器' }
]

const selectedNode = ref('belt')
const mode = ref('acc')
const windowShort = ref(false)
const windowSec = computed(() => windowShort.value ? 5 : 15)
const SAMPLE_INTERVAL = 250          // 4Hz
const MAX_POINTS = 60                // 15s @4Hz
const stage = ref('Stage2')
const features = reactive({ G0: '0.028', GA: '1.02', JA: '4.6' })

const anyAlarm = computed(() => nodes.some((n) => n.status === 'alarm'))
const nodeStatus = (key) => nodes.find((n) => n.key === key)?.status || 'normal'
const statusText = (s) => s === 'alarm' ? '报警' : s === 'warn' ? '预警' : '正常'

const selectNode = (n) => { selectedNode.value = n.key }

// ==================== Mock 时序数据（模拟 CSV：加速度X(g)_<DEVICE>_UDP 等） ====================
const buffers = {}
nodes.forEach((n) => {
  buffers[n.key] = {
    times: [],
    acc: { x: [], y: [], z: [] },
    gyro: { x: [], y: [], z: [] },
    phase: Math.random() * Math.PI * 2,
    alarmUntil: 0,
    warnUntil: 0
  }
})

const rand = (amp) => (Math.random() - 0.5) * 2 * amp

const genSample = (key, t) => {
  const b = buffers[key]
  const now = Date.now()
  const alarming = now < b.alarmUntil
  const warning = now < b.warnUntil
  const move = 1 + 0.6 * Math.abs(Math.sin(t / 9 + b.phase))  // 作业动作强度

  // 加速度 (g)：静止时 z≈1g，作业时波动，报警时尖峰
  const spike = alarming ? (1.2 + Math.random() * 1.6) : warning ? 0.5 : 0
  const acc = {
    x: +(rand(0.04) + move * 0.09 * Math.sin(t / 3 + b.phase) + spike * (Math.random() - 0.3)).toFixed(3),
    y: +(rand(0.04) + move * 0.08 * Math.cos(t / 2.6 + b.phase) + spike * (Math.random() - 0.4)).toFixed(3),
    z: +(1.0 + rand(0.05) + move * 0.06 * Math.sin(t / 4.2 + b.phase * 1.3) - spike * 0.5).toFixed(3)
  }
  // 角速度 (°/s)
  const jSpike = alarming ? 90 + Math.random() * 70 : warning ? 30 : 0
  const gyro = {
    x: +(rand(2.5) + move * 9 * Math.sin(t / 2.2 + b.phase) + jSpike * (Math.random() - 0.5)).toFixed(1),
    y: +(rand(2.5) + move * 8 * Math.cos(t / 2.8 + b.phase * 0.8) + jSpike * (Math.random() - 0.5)).toFixed(1),
    z: +(rand(2) + move * 7 * Math.sin(t / 3.4 + b.phase * 1.6) + jSpike * (Math.random() - 0.5)).toFixed(1)
  }
  return { acc, gyro, alarming, warning }
}

const pushTick = () => {
  const t = Date.now() / 1000
  const d = new Date()
  const pad = (v) => v.toString().padStart(2, '0')
  const timeLabel = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`

  let gaSum = 0, jaSum = 0, g0Sum = 0
  nodes.forEach((n) => {
    const b = buffers[n.key]
    const { acc, gyro, alarming, warning } = genSample(n.key, t)

    b.times.push(timeLabel)
    b.acc.x.push(acc.x); b.acc.y.push(acc.y); b.acc.z.push(acc.z)
    b.gyro.x.push(gyro.x); b.gyro.y.push(gyro.y); b.gyro.z.push(gyro.z)
    if (b.times.length > MAX_POINTS) {
      b.times.shift()
      Object.values(b.acc).forEach((arr) => arr.shift())
      Object.values(b.gyro).forEach((arr) => arr.shift())
    }

    // 状态机：报警 > 预警 > 正常
    if (alarming) n.status = 'alarm'
    else if (warning) n.status = 'warn'
    else n.status = 'normal'

    gaSum += Math.hypot(acc.x, acc.y, acc.z)
    jaSum += Math.hypot(gyro.x, gyro.y, gyro.z)
    g0Sum += 0.02 + Math.abs(rand(0.008))
  })

  // 特征参数（取腰带节点口径，六节点均值平滑）
  const belt = buffers.belt
  const lastIdx = belt.times.length - 1
  features.GA = Math.hypot(belt.acc.x[lastIdx], belt.acc.y[lastIdx], belt.acc.z[lastIdx]).toFixed(2)
  features.JA = Math.round(Math.hypot(belt.gyro.x[lastIdx], belt.gyro.y[lastIdx], belt.gyro.z[lastIdx]) * 10) / 10
  features.G0 = (g0Sum / nodes.length).toFixed(3)
  stage.value = anyAlarm.value ? 'Stage3' : 'Stage2'

  renderCharts()
}

// 随机报警模拟：随机节点触发报警 3~7s，预警 2~5s
const scheduleAlarm = () => {
  const key = nodes[Math.floor(Math.random() * nodes.length)].key
  buffers[key].alarmUntil = Date.now() + 3000 + Math.random() * 4000
  setTimeout(scheduleAlarm, 6000 + Math.random() * 9000)
}
const scheduleWarn = () => {
  const key = nodes[Math.floor(Math.random() * nodes.length)].key
  buffers[key].warnUntil = Date.now() + 2000 + Math.random() * 3000
  setTimeout(scheduleWarn, 4000 + Math.random() * 6000)
}

// ==================== ECharts ====================
const chartEls = {}
const charts = {}
const setChartRef = (key, el) => { if (el) chartEls[key] = el }

const AXIS_COLORS = { x: '#3B82F6', y: '#00B42A', z: '#F53F3F' }
const AXIS_NAMES = { x: 'X轴', y: 'Y轴', z: 'Z轴' }

const buildOption = (key) => {
  const b = buffers[key]
  const win = windowShort.value ? 20 : MAX_POINTS
  const times = b.times.slice(-win)
  const src = mode.value === 'acc' ? b.acc : b.gyro
  return {
    animation: false,
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(3, 12, 34, 0.95)',
      borderColor: 'rgba(0, 240, 255, 0.3)',
      textStyle: { color: '#fff', fontSize: 11 },
      valueFormatter: (v) => mode.value === 'acc' ? `${v} g` : `${v} °/s`
    },
    legend: {
      data: ['X轴', 'Y轴', 'Z轴'],
      right: 10, top: 0,
      itemWidth: 14, itemHeight: 8,
      textStyle: { color: 'rgba(255,255,255,0.65)', fontSize: 11 }
    },
    grid: { left: '2%', right: '3%', top: 28, bottom: 42, containLabel: true },
    xAxis: {
      type: 'category',
      data: times,
      boundaryGap: false,
      axisLine: { lineStyle: { color: 'rgba(0,240,255,0.25)' } },
      axisLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 9 },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      scale: true,
      name: mode.value === 'acc' ? 'g' : '°/s',
      nameTextStyle: { color: 'rgba(0,240,255,0.6)', fontSize: 10 },
      axisLine: { show: false },
      axisLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 9 },
      splitLine: { lineStyle: { color: 'rgba(0,240,255,0.08)' } }
    },
    dataZoom: [
      {
        type: 'slider',
        height: 14, bottom: 6,
        start: 0, end: 100,
        borderColor: 'rgba(0,240,255,0.2)',
        backgroundColor: 'rgba(0,240,255,0.04)',
        fillerColor: 'rgba(0,240,255,0.15)',
        handleStyle: { color: '#00F0FF' },
        textStyle: { color: 'rgba(255,255,255,0.45)', fontSize: 9 }
      },
      { type: 'inside' }
    ],
    series: ['x', 'y', 'z'].map((ax) => ({
      name: AXIS_NAMES[ax],
      type: 'line',
      smooth: true,
      showSymbol: false,
      sampling: 'lttb',
      lineStyle: { width: 1.6, color: AXIS_COLORS[ax] },
      itemStyle: { color: AXIS_COLORS[ax] },
      data: src[ax].slice(-win)
    }))
  }
}

const renderCharts = () => {
  chartDevices.forEach((d) => {
    charts[d.key]?.setOption(buildOption(d.key))
  })
}

const switchMode = (m) => {
  mode.value = m
  renderCharts()
}

let tickTimer = null
let resizeHandler = null

const initAll = () => {
  chartDevices.forEach((d) => {
    if (chartEls[d.key] && !charts[d.key]) {
      charts[d.key] = echarts.init(chartEls[d.key])
    }
  })
  // 预填窗口数据
  for (let i = 0; i < MAX_POINTS; i++) pushTick()
  renderCharts()
  tickTimer = setInterval(pushTick, SAMPLE_INTERVAL)
  setTimeout(scheduleAlarm, 3500)
  setTimeout(scheduleWarn, 2000)
  resizeHandler = () => Object.values(charts).forEach((c) => c?.resize())
  window.addEventListener('resize', resizeHandler)
}

const destroyAll = () => {
  if (tickTimer) clearInterval(tickTimer)
  tickTimer = null
  if (resizeHandler) window.removeEventListener('resize', resizeHandler)
  Object.values(charts).forEach((c) => c?.dispose())
  Object.keys(charts).forEach((k) => delete charts[k])
  // 复位节点状态
  nodes.forEach((n) => { n.status = 'normal' })
}

onUnmounted(destroyAll)
</script>

<style scoped>
.sensor-dialog :deep(.el-dialog__body) {
  padding: 0;
  background: #020817;
}
.sensor-dialog :deep(.el-dialog) {
  background: linear-gradient(160deg, rgba(6, 20, 48, 0.96), rgba(3, 12, 34, 0.98));
  border: 1px solid rgba(0, 240, 255, 0.35);
  box-shadow: 0 0 40px rgba(0, 240, 255, 0.18);
  border-radius: 10px;
  overflow: hidden;
}
.sensor-dialog :deep(.el-dialog__headerbtn .el-dialog__close) { color: rgba(255,255,255,0.6); font-size: 18px; }
.sensor-dialog :deep(.el-dialog__headerbtn:hover .el-dialog__close) { color: #00F0FF; }

.sensor-monitor {
  display: flex;
  gap: 14px;
  padding: 18px;
  min-height: 620px;
  max-height: 86vh;
  background:
    radial-gradient(circle, rgba(0, 240, 255, 0.06) 1px, transparent 1px) 0 0 / 18px 18px,
    #020817;
}

/* ==================== 左侧示意图 ==================== */
.figure-panel {
  width: 340px;
  flex-shrink: 0;
  position: relative;
  background: rgba(6, 20, 48, 0.55);
  border: 1px solid rgba(0, 240, 255, 0.25);
  border-radius: 8px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(8px);
}

.panel-tag {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
}
.panel-tag.normal {
  color: #00B42A;
  background: rgba(0, 180, 42, 0.12);
  border: 1px solid rgba(0, 180, 42, 0.4);
}
.panel-tag.alarm {
  color: #F53F3F;
  background: rgba(245, 63, 63, 0.15);
  border: 1px solid rgba(245, 63, 63, 0.5);
  animation: tag-blink 0.8s ease-in-out infinite;
}
@keyframes tag-blink { 0%,100% { opacity: 1; } 50% { opacity: 0.55; } }

.tag-dot {
  width: 7px; height: 7px; border-radius: 50%;
  display: inline-block;
}
.green-dot { background: #00B42A; box-shadow: 0 0 6px #00B42A; animation: dot-breathe 2s ease-in-out infinite; }
.red-dot { background: #F53F3F; box-shadow: 0 0 8px #F53F3F; animation: dot-breathe 0.7s ease-in-out infinite; }
@keyframes dot-breathe { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }

.figure-title {
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  margin: 4px 0 8px;
  letter-spacing: 1px;
}

.figure-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
}
.body-svg {
  width: 100%;
  max-width: 260px;
  height: auto;
}

/* SVG 节点 */
.node-group { cursor: pointer; }
.node-halo {
  fill: rgba(0, 180, 42, 0.12);
  stroke: #00B42A;
  stroke-width: 1;
  transform-origin: center;
  transform-box: fill-box;
  animation: halo-green 2.2s ease-in-out infinite;
}
.node-core {
  fill: #00B42A;
  stroke: rgba(255,255,255,0.85);
  stroke-width: 1.2;
}
.node-group.warn .node-halo {
  fill: rgba(255, 125, 0, 0.15);
  stroke: #FF7D00;
  animation: halo-orange 1.3s ease-in-out infinite;
}
.node-group.warn .node-core { fill: #FF7D00; }
.node-group.alarm .node-halo {
  fill: rgba(245, 63, 63, 0.2);
  stroke: #F53F3F;
  stroke-width: 1.6;
  animation: halo-red 0.7s ease-in-out infinite;
}
.node-group.alarm .node-core { fill: #F53F3F; }
.node-select-ring {
  fill: none;
  stroke: #00F0FF;
  stroke-width: 2;
  stroke-dasharray: 4 3;
  animation: ring-rotate 6s linear infinite;
  transform-origin: center;
  transform-box: fill-box;
}
@keyframes halo-green {
  0%,100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.35); opacity: 0.25; }
}
@keyframes halo-orange {
  0%,100% { transform: scale(1); opacity: 0.95; }
  50% { transform: scale(1.5); opacity: 0.3; }
}
@keyframes halo-red {
  0%,100% { transform: scale(1.1); opacity: 1; }
  50% { transform: scale(1.75); opacity: 0.35; }
}
@keyframes ring-rotate { to { transform: rotate(360deg); } }

.node-label {
  fill: rgba(255,255,255,0.75);
  font-size: 10px;
  font-family: 'Microsoft YaHei', sans-serif;
}
.node-group.selected .node-label { fill: #00F0FF; font-weight: 700; }

/* 图例列表 */
.node-legend {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 6px;
  background: rgba(3, 12, 34, 0.7);
  border: 1px solid rgba(0, 240, 255, 0.12);
  cursor: pointer;
  transition: all 0.25s ease;
}
.legend-item:hover { border-color: rgba(0, 240, 255, 0.4); }
.legend-item.selected {
  border-color: #00F0FF;
  box-shadow: 0 0 12px rgba(0, 240, 255, 0.2);
  background: rgba(0, 240, 255, 0.08);
}
.legend-dot {
  width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
}
.legend-dot.normal { background: #00B42A; box-shadow: 0 0 6px #00B42A; }
.legend-dot.warn { background: #FF7D00; box-shadow: 0 0 6px #FF7D00; }
.legend-dot.alarm { background: #F53F3F; box-shadow: 0 0 8px #F53F3F; animation: dot-breathe 0.7s infinite; }
.legend-name { font-size: 12px; color: #fff; font-weight: 500; width: 64px; flex-shrink: 0; }
.legend-id {
  flex: 1;
  font-size: 11px;
  font-family: 'Consolas', monospace;
  color: rgba(0, 240, 255, 0.75);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.legend-state { font-size: 11px; font-weight: 600; flex-shrink: 0; }
.legend-state.normal { color: #00B42A; }
.legend-state.warn { color: #FF7D00; }
.legend-state.alarm { color: #F53F3F; }

/* ==================== 右侧波形面板 ==================== */
.wave-panel {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feat-bar {
  display: grid;
  grid-template-columns: repeat(6, 1fr) auto;
  gap: 8px;
  align-items: stretch;
}
.feat-card {
  padding: 9px 12px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(0, 240, 255, 0.18);
  backdrop-filter: blur(6px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  transition: all 0.3s ease;
}
.feat-card:hover { border-color: rgba(0, 240, 255, 0.45); }
.feat-label { font-size: 11px; color: rgba(255,255,255,0.5); letter-spacing: 0.5px; }
.feat-value {
  font-size: 19px;
  font-weight: 700;
  font-family: 'Orbitron', 'Consolas', monospace;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 5px;
  line-height: 1.1;
}
.feat-value small { font-size: 10px; font-weight: 400; color: rgba(255,255,255,0.5); }
.feat-value.cyan { color: #00F0FF; text-shadow: 0 0 8px rgba(0,240,255,0.35); }
.feat-value.red { color: #F53F3F; text-shadow: 0 0 8px rgba(245,63,63,0.4); }
.feat-value.alarm-txt { font-size: 16px; }
.feat-ok { border-color: rgba(0, 180, 42, 0.35); }
.feat-ok .alarm-txt { color: #00B42A; }
.feat-alarm {
  border-color: rgba(245, 63, 63, 0.55);
  background: rgba(245, 63, 63, 0.1);
  animation: tag-blink 0.9s ease-in-out infinite;
}
.feat-alarm .alarm-txt { color: #F53F3F; }

.win-switch { margin-left: 2px; }
.win-switch :deep(.el-switch__core) { min-width: 46px !important; height: 18px !important; }
.win-switch :deep(.el-switch__inner) { font-size: 9px; }

.mode-switch {
  display: flex;
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-radius: 7px;
  overflow: hidden;
  height: 100%;
}
.mode-btn {
  padding: 0 14px;
  border: none;
  background: rgba(0, 240, 255, 0.06);
  color: rgba(255,255,255,0.6);
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.25s ease;
}
.mode-btn + .mode-btn { border-left: 1px solid rgba(0, 240, 255, 0.2); }
.mode-btn:hover { color: #00F0FF; }
.mode-btn.active {
  background: linear-gradient(135deg, rgba(0, 240, 255, 0.3), rgba(0, 240, 255, 0.15));
  color: #020817;
  font-weight: 700;
}

/* 波形卡片 */
.wave-card {
  flex: 1;
  min-height: 230px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  padding: 10px 12px 6px;
  backdrop-filter: blur(6px);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}
.wave-card:hover { border-color: rgba(0, 240, 255, 0.45); }
.wave-card.highlight {
  border-color: #00F0FF;
  box-shadow: 0 0 18px rgba(0, 240, 255, 0.25), inset 0 0 18px rgba(0, 240, 255, 0.05);
}

.wave-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.wave-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.wave-dot.normal { background: #00B42A; box-shadow: 0 0 6px #00B42A; }
.wave-dot.warn { background: #FF7D00; box-shadow: 0 0 6px #FF7D00; }
.wave-dot.alarm { background: #F53F3F; box-shadow: 0 0 8px #F53F3F; animation: dot-breathe 0.7s infinite; }
.wave-name { font-size: 13px; font-weight: 600; color: #fff; }
.wave-id { font-size: 11px; color: #00F0FF; opacity: 0.8; }
.wave-mode {
  margin-left: auto;
  font-size: 11px;
  color: rgba(255,255,255,0.45);
}
.wave-live {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #00B42A;
  font-weight: 600;
}
.wave-chart {
  flex: 1;
  width: 100%;
  min-height: 190px;
}
</style>

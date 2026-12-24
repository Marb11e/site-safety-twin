<template>
  <div class="home-screen">
    <header class="screen-header">
      <div class="header-content">
        <div class="header-left">
          <div class="logo-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
              <path d="M12 12v8"/>
            </svg>
          </div>
          <h1 class="system-title">施工现场行为安全风险监控系统</h1>
        </div>
        <div class="header-right">
          <div class="time-display">{{ currentTime }}</div>
          <div class="status-indicator">
            <span class="status-dot"></span>
            <span>离线演示 · 模拟数据</span>
          </div>
        </div>
      </div>
    </header>

    <main class="screen-main">
      <!-- ==================== 顶部：核心指标 KPI 卡片栏 ==================== -->
      <section class="kpi-bar">
        <div class="kpi-card cyan">
          <div class="kpi-value">{{ complianceRate }}<small>%</small></div>
          <div class="kpi-label">实时安全合规率</div>
        </div>
        <div class="kpi-card red">
          <div class="kpi-value">{{ todayAlarmTotal }}<small>起</small></div>
          <div class="kpi-label">今日预警总数</div>
        </div>
        <div class="kpi-card green">
          <div class="kpi-value">{{ closureRate }}<small>%</small></div>
          <div class="kpi-label">已响应闭环率</div>
        </div>
        <div class="kpi-card blue">
          <div class="kpi-value">{{ onlineRate }}<small>%</small></div>
          <div class="kpi-label">设备在线率</div>
        </div>
        <div class="kpi-card purple">
          <div class="kpi-value">{{ personnelTotal }}<small>人</small></div>
          <div class="kpi-label">在场作业人员</div>
        </div>
      </section>

      <!-- ==================== 中部三栏 ==================== -->
      <div class="mid-row">
        <!-- 左：现场实景轮播 + 综合高危告警中心 -->
        <aside class="side-panel">
          <SitePhotoCarousel />
          <ComprehensiveAlarmCenter
            :alarms="riskEvents"
            @locate="locateAlarm"
            @respond="handleRespond"
          />
        </aside>

        <!-- 中：数字孪生视窗 -->
        <section class="center-panel">
          <div class="twin-container">
            <span class="corner tl"></span>
            <span class="corner tr"></span>
            <span class="corner bl"></span>
            <span class="corner br"></span>

            <iframe
              ref="bimIframeRef"
              :src="twinUrl"
              class="twin-iframe"
              title="数字孪生平台"
              sandbox="allow-same-origin allow-scripts"
              @load="onTwinLoad"
            ></iframe>
            <div v-if="!twinUrl" class="twin-placeholder">
              <div class="placeholder-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <div class="placeholder-text">数字孪生平台</div>
              <div class="placeholder-hint">请配置 iframe URL 以加载 BimBase OBV 浏览器</div>
            </div>
          </div>
        </section>

        <!-- 右：合规率仪表盘 + 违规类型分布横向条形图 -->
        <aside class="side-panel">
          <section class="panel-card">
            <div class="panel-header">
              <div class="header-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 3v18h18"/>
                  <path d="M7 14l4-4 4 3 5-6"/>
                </svg>
              </div>
              <h3 class="panel-title">实时安全合规率</h3>
              <span class="panel-badge">综合评分</span>
            </div>
            <div ref="gaugeChartRef" class="chart-container gauge-chart"></div>
            <div class="gauge-foot">
              今日环比 <span class="trend-up">↑ {{ complianceDelta }}%</span>
              <span class="gauge-dot"></span>实时评估中
            </div>
          </section>

          <section class="panel-card violation-card">
            <div class="panel-header">
              <div class="header-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
                  <path d="M22 12A10 10 0 0 0 12 2v10z"/>
                </svg>
              </div>
              <h3 class="panel-title">违规类型分布统计</h3>
              <span class="panel-badge">本周期</span>
            </div>
            <div ref="violationBarRef" class="chart-container violation-bar"></div>
          </section>
        </aside>
      </div>

      <!-- ==================== 底部全宽：24小时告警趋势双轴折线 ==================== -->
      <section class="panel-card bottom-panel">
        <div class="panel-header">
          <div class="header-icon warning">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <h3 class="panel-title">24小时告警趋势分析</h3>
          <span class="panel-badge">单位：起 / 2h</span>
        </div>
        <div ref="trendChartRef" class="chart-container trend-chart"></div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import { useDeviceData } from '@/hooks/useDeviceData'
import { useVoiceAgentStore } from '@/stores/voiceAgent'
import { sendBuzzerSignal } from '@/utils/buzzer'
import { useAlarmStream } from '@/composables/useAlarmStream'
import SitePhotoCarousel from '@/components/dashboard/SitePhotoCarousel.vue'
import ComprehensiveAlarmCenter from '@/components/dashboard/ComprehensiveAlarmCenter.vue'

const {
  alarms: riskEvents,
  startSimulation: startAlarmStream
} = useAlarmStream()

const {
  deviceStats,
  startSimulation: startDeviceSimulation
} = useDeviceData()

const va = useVoiceAgentStore()

const currentTime = ref('')
const personnelTotal = ref(128)
const twinUrl = ref('/bimbase-view.html?pureMode=true&autoRoam=true')
const bimIframeRef = ref(null)

const handleFlyToViolation = (x, y, z, workerId) => {
  if (x === undefined || x === null) return
  bimIframeRef.value?.contentWindow?.postMessage({
    type: 'FLY_TO_ALARM',
    payload: { x, y, z, workerId }
  }, window.location.origin)
}

const locateAlarm = (alarm) => {
  handleFlyToViolation(alarm.x, alarm.y, alarm.z, alarm.workerId)
}

// 向孪生视窗下发场景切换：manager-down | unworn | improper | unguarded | normal | full
const twinReady = ref(false)
const postTwinMessage = (type, payload) => {
  bimIframeRef.value?.contentWindow?.postMessage(
    payload ? { type, payload } : { type },
    window.location.origin
  )
}
const switchTwinScenario = (sceneType) => postTwinMessage('SWITCH_SCENARIO', { type: sceneType })
const onTwinLoad = () => postTwinMessage('TWIN_PING')

// 接收 iframe 内部 3D 视窗回传消息（就绪握手 / 飞行完成 / 场景切换完成）
const handleTwinMessage = (event) => {
  if (event.origin !== location.origin || event.source !== bimIframeRef.value?.contentWindow) return
  const data = event.data
  if (!data || data.source !== 'bimbase-v66') return
  if (data.type === 'TWIN_READY') twinReady.value = !!data.payload?.initialized
}

watch(
  () => va.flyTarget,
  (target) => {
    if (target) handleFlyToViolation(target.x, target.y, target.z, target.workerId)
  },
  { deep: true }
)

const updateTime = () => {
  const now = new Date()
  const pad = (n) => n.toString().padStart(2, '0')
  currentTime.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

const handleRespond = (event) => {
  respondedCount.value += 1
  sendBuzzerSignal(event.deviceId, event.category === 'intrusion'
    ? { frequency: 600, type: 'square', duration: 0.6 }
    : undefined)
  handleFlyToViolation(event.x, event.y, event.z, event.workerId)
}

// 今日预警总数：初始基线 + 事件流新告警累加
const todayAlarmTotal = ref(24)
const seenAlarmIds = new Set()

watch(riskEvents, (list) => {
  list.forEach((e) => {
    if (!seenAlarmIds.has(e.id)) {
      seenAlarmIds.add(e.id)
      if (seenAlarmIds.size > 8) todayAlarmTotal.value += 1
    }
  })
}, { immediate: true })

const respondedCount = ref(0)
const closureRate = computed(() => Math.min(99.8, 93.2 + respondedCount.value * 0.5).toFixed(1))

const onlineRate = computed(() => {
  const { online, total } = deviceStats.value
  return total ? Math.round((online / total) * 100) : 0
})

// ==================== ECharts 图表 ====================
const gaugeChartRef = ref(null)
const violationBarRef = ref(null)
const trendChartRef = ref(null)
let gaugeChart = null
let violationBarChart = null
let trendChart = null

const complianceRate = ref(98.2)
const complianceDelta = ref(1.2)

const tooltipDark = {
  backgroundColor: 'rgba(3, 12, 34, 0.95)',
  borderColor: 'rgba(0, 240, 255, 0.3)',
  textStyle: { color: '#fff', fontSize: 11 }
}

const violationTypeData = [
  { name: '未佩戴安全带', value: 42, color: '#F53F3F' },
  { name: '佩戴不规范', value: 28, color: '#FF7D00' },
  { name: '高空未挂扣', value: 19, color: '#F7BA1E' },
  { name: '越界/闯入危险区', value: 12, color: '#165DFF' }
]

const trendHours = ['02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00', '24:00']
const intrusionTrend = ref([0, 1, 1, 3, 6, 9, 7, 11, 13, 8, 4, 2])
const beltTrend = ref([1, 0, 2, 5, 10, 15, 12, 17, 14, 10, 6, 3])

const initGaugeChart = () => {
  gaugeChart = echarts.init(gaugeChartRef.value)
  gaugeChart.setOption({
    series: [
      {
        type: 'gauge',
        startAngle: 215,
        endAngle: -35,
        min: 0,
        max: 100,
        radius: '95%',
        center: ['50%', '62%'],
        progress: {
          show: true,
          width: 13,
          roundCap: true,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#00F0FF' },
              { offset: 0.6, color: '#34D399' },
              { offset: 1, color: '#00B42A' }
            ]),
            shadowBlur: 14,
            shadowColor: 'rgba(0, 240, 255, 0.55)'
          }
        },
        axisLine: {
          roundCap: true,
          lineStyle: { width: 13, color: [[1, 'rgba(0, 240, 255, 0.08)']] }
        },
        pointer: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        anchor: { show: false },
        title: {
          offsetCenter: [0, '34%'],
          color: 'rgba(255,255,255,0.5)',
          fontSize: 11
        },
        detail: {
          valueAnimation: true,
          offsetCenter: [0, '-8%'],
          formatter: (v) => `${v.toFixed(1)}%`,
          color: '#FFFFFF',
          fontSize: 30,
          fontWeight: 'bold',
          fontFamily: 'Orbitron, sans-serif'
        },
        data: [{ value: complianceRate.value, name: '安全合规率' }]
      }
    ]
  })
}

const initViolationBarChart = () => {
  violationBarChart = echarts.init(violationBarRef.value)
  // ECharts 类目轴自下而上排布，反转数组使「未佩戴安全带」显示在最上方
  const categories = violationTypeData.map((d) => d.name).reverse()
  const colors = violationTypeData.map((d) => d.color).reverse()
  const values = violationTypeData.map((d) => d.value).reverse()
  violationBarChart.setOption({
    backgroundColor: 'transparent',
    grid: { left: 4, right: 40, top: 12, bottom: 4, containLabel: true },
    tooltip: {
      ...tooltipDark,
      trigger: 'axis',
      axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(0, 240, 255, 0.06)' } },
      formatter: (params) => `${params[0].name}<br/>违规 <b style="color:#00F0FF">${params[0].value}</b> 次`
    },
    xAxis: {
      type: 'value',
      max: 50,
      axisLabel: { color: '#DCE6F3', fontSize: 10 },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: 'rgba(220, 230, 243, 0.12)', type: 'dashed' } }
    },
    yAxis: {
      type: 'category',
      data: categories,
      axisLabel: { color: '#DCE6F3', fontSize: 11 },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    series: [
      {
        type: 'bar',
        barWidth: 12,
        data: values.map((value, i) => ({
          value,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: `${colors[i]}4D` },
              { offset: 1, color: colors[i] }
            ]),
            borderRadius: [0, 4, 4, 0],
            shadowColor: `${colors[i]}59`,
            shadowBlur: 8
          }
        })),
        label: {
          show: true,
          position: 'right',
          distance: 6,
          color: '#DCE6F3',
          fontSize: 10,
          fontFamily: 'Orbitron, sans-serif',
          formatter: '{c} 次'
        }
      }
    ]
  })
}

const initTrendChart = () => {
  trendChart = echarts.init(trendChartRef.value)
  trendChart.setOption({
    tooltip: { trigger: 'axis', ...tooltipDark },
    legend: {
      top: 2,
      right: 10,
      itemWidth: 14,
      itemHeight: 8,
      itemGap: 18,
      textStyle: { color: 'rgba(255,255,255,0.7)', fontSize: 10 },
      data: ['危险区域入侵', '安全带违规']
    },
    grid: { left: '2.5%', right: '3%', bottom: '2%', top: '24%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: trendHours,
      axisLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.25)' } },
      axisLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 9, interval: 0 },
      axisTick: { show: false }
    },
    yAxis: [
      {
        type: 'value',
        name: '入侵频次',
        nameTextStyle: { color: 'rgba(255, 125, 0, 0.75)', fontSize: 9, padding: [0, 0, 0, -20] },
        axisLine: { show: false },
        axisLabel: { color: 'rgba(255, 125, 0, 0.75)', fontSize: 9 },
        splitLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.07)' } }
      },
      {
        type: 'value',
        name: '违规频次',
        nameTextStyle: { color: 'rgba(0, 240, 255, 0.75)', fontSize: 9, padding: [0, -20, 0, 0] },
        axisLine: { show: false },
        axisLabel: { color: 'rgba(0, 240, 255, 0.75)', fontSize: 9 },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: '危险区域入侵',
        type: 'line',
        yAxisIndex: 0,
        smooth: true,
        symbol: 'circle',
        symbolSize: 5,
        lineStyle: { width: 2.5, color: '#FF7D00' },
        itemStyle: { color: '#FF7D00', borderColor: '#020817', borderWidth: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255, 125, 0, 0.38)' },
            { offset: 1, color: 'rgba(255, 125, 0, 0.02)' }
          ])
        },
        data: intrusionTrend.value
      },
      {
        name: '安全带违规',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        symbol: 'circle',
        symbolSize: 5,
        lineStyle: { width: 2.5, color: '#00F0FF' },
        itemStyle: { color: '#00F0FF', borderColor: '#020817', borderWidth: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 240, 255, 0.35)' },
            { offset: 1, color: 'rgba(0, 240, 255, 0.02)' }
          ])
        },
        data: beltTrend.value
      }
    ]
  })
}

const handleResize = () => {
  gaugeChart?.resize()
  violationBarChart?.resize()
  trendChart?.resize()
}

let timeTimer = null
let mockTimer = null

onMounted(() => {
  window.__VA_FLY_TO__ = handleFlyToViolation
  window.__VA_SCENARIO__ = switchTwinScenario
  window.addEventListener('message', handleTwinMessage)
  updateTime()
  timeTimer = setInterval(updateTime, 1000)
  startAlarmStream()
  startDeviceSimulation()

  nextTick(() => {
    initGaugeChart()
    initViolationBarChart()
    initTrendChart()
  })
  window.addEventListener('resize', handleResize)

  mockTimer = setInterval(() => {
    complianceRate.value = +(97.2 + Math.random() * 2).toFixed(1)
    complianceDelta.value = +(0.6 + Math.random() * 1.4).toFixed(1)
    gaugeChart?.setOption({ series: [{ data: [{ value: complianceRate.value, name: '安全合规率' }] }] })

    intrusionTrend.value = intrusionTrend.value.map((v, i) =>
      i >= 9 ? Math.max(0, v + Math.floor(Math.random() * 5) - 2) : v
    )
    beltTrend.value = beltTrend.value.map((v, i) =>
      i >= 9 ? Math.max(0, v + Math.floor(Math.random() * 5) - 2) : v
    )
    trendChart?.setOption({
      series: [{ data: intrusionTrend.value }, { data: beltTrend.value }]
    })
  }, 5000)
})

onUnmounted(() => {
  if (timeTimer) clearInterval(timeTimer)
  if (mockTimer) clearInterval(mockTimer)
  if (window.__VA_FLY_TO__) delete window.__VA_FLY_TO__
  if (window.__VA_SCENARIO__) delete window.__VA_SCENARIO__
  window.removeEventListener('message', handleTwinMessage)
  window.removeEventListener('resize', handleResize)
  gaugeChart?.dispose()
  violationBarChart?.dispose()
  trendChart?.dispose()
})
</script>

<style scoped>
.home-screen {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #020817;
  background-image: radial-gradient(circle, rgba(0, 240, 255, 0.08) 1px, transparent 1px);
  background-size: 20px 20px;
  overflow: hidden;
}

.screen-header {
  padding: 14px 24px;
  background: linear-gradient(180deg, rgba(6, 20, 48, 0.95), rgba(3, 12, 34, 0.8));
  border-bottom: 1px solid rgba(0, 240, 255, 0.2);
  box-shadow: 0 2px 20px rgba(0, 240, 255, 0.1);
  flex-shrink: 0;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo-icon {
  color: var(--color-primary);
  filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.5));
}

.system-title {
  font-size: 22px;
  font-weight: bold;
  font-family: var(--font-tech);
  background: linear-gradient(90deg, var(--color-primary), var(--color-success));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 2px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.time-display {
  font-size: 16px;
  color: var(--text-primary);
  font-family: var(--font-tech);
  padding: 6px 16px;
  background: rgba(0, 240, 255, 0.1);
  border-radius: 6px;
  border: 1px solid rgba(0, 240, 255, 0.2);
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(0, 255, 157, 0.1);
  border-radius: 20px;
  border: 1px solid rgba(0, 255, 157, 0.2);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-success);
  box-shadow: 0 0 8px var(--color-success);
  animation: status-pulse 2s ease-in-out infinite;
}

@keyframes status-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.status-indicator span {
  font-size: 13px;
  color: var(--color-success);
}

/* ==================== 主布局：KPI + 中部三栏 + 底部趋势 ==================== */
.screen-main {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  overflow: hidden;
}

.kpi-bar {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  flex-shrink: 0;
  height: 80px;
}

.kpi-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 10px 18px;
  border-radius: 4px;
  background: rgba(6, 20, 48, 0.7);
  border: 1px solid rgba(0, 240, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 0 12px rgba(0, 240, 255, 0.08), inset 0 0 12px rgba(0, 240, 255, 0.04);
  overflow: hidden;
  transition: all 0.3s ease;
}

.kpi-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
}

.kpi-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 240, 255, 0.18);
}

.kpi-value {
  font-size: 26px;
  font-weight: 700;
  font-family: var(--font-tech);
  line-height: 1.15;
}

.kpi-value small {
  font-size: 12px;
  font-weight: 400;
  margin-left: 3px;
  font-family: var(--font-body);
}

.kpi-label {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 4px;
  letter-spacing: 1px;
  white-space: nowrap;
}

.kpi-card.cyan { color: var(--color-primary); border-color: rgba(0, 240, 255, 0.4); }
.kpi-card.red { color: var(--color-danger); border-color: rgba(245, 63, 63, 0.4); }
.kpi-card.green { color: var(--color-success); border-color: rgba(0, 180, 42, 0.4); }
.kpi-card.blue { color: #7A95FF; border-color: rgba(122, 149, 255, 0.4); }
.kpi-card.purple { color: #C084FC; border-color: rgba(192, 132, 252, 0.4); }

.mid-row {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 24fr 52fr 24fr;
  grid-template-rows: minmax(0, 1fr);
  gap: 12px;
}

.side-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.center-panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.bottom-panel {
  flex-shrink: 0;
  height: 178px;
  display: flex;
  flex-direction: column;
}

/* ==================== 通用面板卡片 ==================== */
.panel-card {
  background: rgba(6, 20, 48, 0.7);
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-radius: 4px;
  overflow: hidden;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.1), inset 0 0 15px rgba(0, 240, 255, 0.05);
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  background: linear-gradient(90deg, rgba(0, 240, 255, 0.1), transparent);
  border-bottom: 1px solid rgba(0, 240, 255, 0.15);
  flex-shrink: 0;
}

.header-icon {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 240, 255, 0.12);
  color: var(--color-primary);
  flex-shrink: 0;
}

.header-icon.warning {
  background: rgba(255, 125, 0, 0.15);
  color: var(--color-warning);
}

.panel-title {
  flex: 1;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
}

.panel-badge {
  padding: 1px 8px;
  background: rgba(0, 240, 255, 0.12);
  border-radius: 10px;
  font-size: 10px;
  font-family: var(--font-tech);
  color: var(--color-primary);
  border: 1px solid rgba(0, 240, 255, 0.3);
  white-space: nowrap;
}

/* ==================== 中央数字孪生 ==================== */
.twin-container {
  position: relative;
  flex: 1;
  background: #020817;
  border-radius: 4px;
  overflow: hidden;
}

.corner {
  position: absolute;
  width: 18px;
  height: 18px;
  z-index: 10;
  pointer-events: none;
}

.corner.tl {
  top: 0;
  left: 0;
  border-top: 2px solid var(--color-primary);
  border-left: 2px solid var(--color-primary);
  box-shadow: -1px -1px 8px rgba(0, 240, 255, 0.4);
}

.corner.tr {
  top: 0;
  right: 0;
  border-top: 2px solid var(--color-primary);
  border-right: 2px solid var(--color-primary);
  box-shadow: 1px -1px 8px rgba(0, 240, 255, 0.4);
}

.corner.bl {
  bottom: 0;
  left: 0;
  border-bottom: 2px solid var(--color-primary);
  border-left: 2px solid var(--color-primary);
  box-shadow: -1px 1px 8px rgba(0, 240, 255, 0.4);
}

.corner.br {
  bottom: 0;
  right: 0;
  border-bottom: 2px solid var(--color-primary);
  border-right: 2px solid var(--color-primary);
  box-shadow: 1px 1px 8px rgba(0, 240, 255, 0.4);
}

.twin-iframe {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: block;
  background: #020817;
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-radius: 4px;
  box-shadow:
    0 0 20px rgba(0, 240, 255, 0.25),
    inset 0 0 20px rgba(0, 240, 255, 0.05);
}

.twin-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(3, 12, 34, 0.9), rgba(6, 20, 48, 0.9));
}

.placeholder-icon {
  color: rgba(0, 240, 255, 0.3);
  margin-bottom: 16px;
}

.placeholder-text {
  font-size: 18px;
  font-weight: 600;
  font-family: var(--font-tech);
  color: var(--text-primary);
  margin-bottom: 8px;
}

.placeholder-hint {
  font-size: 13px;
  color: var(--text-muted);
}

/* ==================== 图表容器 ==================== */
.chart-container {
  width: 100%;
}

.gauge-chart {
  height: 172px;
  flex-shrink: 0;
}

.gauge-foot {
  text-align: center;
  font-size: 11px;
  color: var(--text-muted);
  padding: 0 0 10px;
  letter-spacing: 1px;
}

.trend-up {
  color: var(--color-success);
  font-family: var(--font-tech);
  font-weight: 700;
  margin: 0 2px;
}

.gauge-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-primary);
  box-shadow: 0 0 6px var(--color-primary);
  margin: 0 6px;
  animation: status-pulse 1.2s ease-in-out infinite;
}

.violation-card {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.violation-bar {
  flex: 1;
  min-height: 0;
}

.trend-chart {
  flex: 1;
  min-height: 0;
}

@media screen and (max-width: 1440px) {
  .system-title {
    font-size: 18px;
  }
}
</style>

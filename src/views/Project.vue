<template>
  <div class="project-page">
    <!-- 顶部标题条 -->
    <header class="page-header">
      <div class="header-left">
        <div class="icon-wrap">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <div class="title-block">
          <h1 class="page-title">项目管理 · 三维空间标定</h1>
          <p class="page-sub">Project Spatial Calibration · 施工区域 & 电子围栏三维坐标配置</p>
        </div>
      </div>
      <div class="header-right">
        <div class="status-chip ok">
          <span class="dot"></span>
          3D视窗已连接
        </div>
        <div class="status-chip">
          当前工程：<b>{{ projectInfo.name }}</b>
        </div>
      </div>
    </header>

    <!-- 双栏布局 -->
    <main class="page-body">
      <!-- ========== 左侧表单配置区 ========== -->
      <section class="left-panel">
        <!-- 卡片 1：项目信息管理 -->
        <div class="tech-card">
          <div class="card-head">
            <div class="card-title">
              <span class="title-bar"></span>
              <span class="icon">📋</span>
              项目信息管理
            </div>
            <span class="card-badge">必填</span>
          </div>
          <div class="card-body form-grid">
            <div class="form-item full">
              <label>项目名称</label>
              <el-input v-model="projectInfo.name" placeholder="请输入项目名称" size="default" />
            </div>
            <div class="form-item">
              <label>安全负责人</label>
              <el-input v-model="projectInfo.safetyManager" placeholder="负责人姓名" size="default" />
            </div>
            <div class="form-item">
              <label>联系电话</label>
              <el-input v-model="projectInfo.phone" placeholder="联系方式" size="default" />
            </div>
            <div class="form-item full">
              <label>工程概况</label>
              <el-input
                v-model="projectInfo.overview"
                type="textarea"
                :rows="4"
                placeholder="请简要描述工程范围、建筑面积、分期情况及安全管控重点..."
                size="default"
              />
            </div>
            <div class="form-actions full">
              <el-button type="primary" class="tech-btn primary" @click="saveProjectInfo">
                <el-icon><Check /></el-icon>保存项目信息
              </el-button>
              <el-button class="tech-btn" @click="resetProjectInfo">
                <el-icon><Refresh /></el-icon>重置
              </el-button>
            </div>
          </div>
        </div>

        <!-- 卡片 2：危险区域与电子围栏三维空间配置 -->
        <div class="tech-card zone-card">
          <div class="card-head">
            <div class="card-title">
              <span class="title-bar danger"></span>
              <span class="icon">🧭</span>
              危险区域与电子围栏三维空间配置
            </div>
            <span class="card-badge danger">Tab切换</span>
          </div>

          <!-- Tab 切换 4 个区域 -->
          <div class="zone-tabs">
            <div
              v-for="(z, id) in zoneConfigs"
              :key="id"
              class="zone-tab"
              :class="{ active: activeZone === id, [z.id.toLowerCase()]: true }"
              @click="activeZone = id"
            >
              <span class="tab-dot"></span>
              <span class="tab-text">{{ shortName(id) }}</span>
            </div>
          </div>

          <div class="card-body">
            <div class="zone-desc">
              <div class="zone-name">{{ current.name }}</div>
              <div class="zone-note">
                <el-icon :size="14"><InfoFilled /></el-icon>
                {{ current.note }}
              </div>
            </div>

            <div class="coord-layout">
              <!-- 起点坐标 -->
              <div class="coord-box">
                <div class="coord-title">
                  <span class="p1">● 角点 P1 （起点）</span>
                  <span class="hint">范围最小点</span>
                </div>
                <div class="coord-row">
                  <div class="coord-item">
                    <label>X<sub>1</sub></label>
                    <el-input-number
                      v-model="current.X1"
                      :precision="3"
                      :step="0.5"
                      size="small"
                      controls-position="right"
                      class="coord-input"
                    />
                  </div>
                  <div class="coord-item">
                    <label>Y<sub>1</sub></label>
                    <el-input-number
                      v-model="current.Y1"
                      :precision="3"
                      :step="0.5"
                      size="small"
                      controls-position="right"
                      class="coord-input"
                    />
                  </div>
                  <div class="coord-item">
                    <label>Z<sub>1</sub></label>
                    <el-input-number
                      v-model="current.Z1"
                      :precision="3"
                      :step="0.5"
                      size="small"
                      controls-position="right"
                      class="coord-input"
                    />
                  </div>
                </div>
              </div>

              <!-- 终点坐标 -->
              <div class="coord-box">
                <div class="coord-title">
                  <span class="p2">● 角点 P2 （终点）</span>
                  <span class="hint">范围最大点</span>
                </div>
                <div class="coord-row">
                  <div class="coord-item">
                    <label>X<sub>2</sub></label>
                    <el-input-number
                      v-model="current.X2"
                      :precision="3"
                      :step="0.5"
                      size="small"
                      controls-position="right"
                      class="coord-input"
                    />
                  </div>
                  <div class="coord-item">
                    <label>Y<sub>2</sub></label>
                    <el-input-number
                      v-model="current.Y2"
                      :precision="3"
                      :step="0.5"
                      size="small"
                      controls-position="right"
                      class="coord-input"
                    />
                  </div>
                  <div class="coord-item">
                    <label>Z<sub>2</sub></label>
                    <el-input-number
                      v-model="current.Z2"
                      :precision="3"
                      :step="0.5"
                      size="small"
                      controls-position="right"
                      class="coord-input"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- 尺寸计算 -->
            <div class="dim-box">
              <div class="dim-item">
                <label>长 (X)</label>
                <span class="tech-font">{{ size.x.toFixed(2) }} m</span>
              </div>
              <div class="dim-item">
                <label>高 (Y)</label>
                <span class="tech-font">{{ size.y.toFixed(2) }} m</span>
              </div>
              <div class="dim-item">
                <label>宽 (Z)</label>
                <span class="tech-font">{{ size.z.toFixed(2) }} m</span>
              </div>
              <div class="dim-item">
                <label>体积</label>
                <span class="tech-font">{{ (size.x*size.y*size.z).toFixed(2) }} m³</span>
              </div>
              <div class="dim-item">
                <label>优先级</label>
                <span class="priority-badge" :class="`p${current.priority}`">
                  {{ ['基础','提示','检测','驱离'][current.priority] }}
                </span>
              </div>
            </div>

            <!-- 操作按钮 -->
            <div class="form-actions">
              <el-button type="primary" class="tech-btn primary" @click="saveZoneConfig">
                <el-icon><DocumentChecked /></el-icon>保存标定参数
              </el-button>
              <el-button type="success" class="tech-btn success" @click="syncTo3D">
                <el-icon><Promotion /></el-icon>同步至3D视窗
              </el-button>
              <el-button class="tech-btn" @click="resetCurrentZone">
                <el-icon><RefreshRight /></el-icon>恢复默认
              </el-button>
            </div>
          </div>
        </div>
      </section>

      <!-- ========== 右侧 3D 可视化预览区 ========== -->
      <section class="right-panel">
        <div class="preview-card">
          <div class="card-head">
            <div class="card-title">
              <span class="title-bar success"></span>
              <span class="icon">🏗️</span>
              三维空间标定实时预览
            </div>
            <div class="head-actions">
              <span class="live-tag"><span class="blink"></span>LIVE</span>
              <el-button size="small" class="tech-btn" @click="reloadPreview">
                <el-icon><Refresh /></el-icon>刷新预览
              </el-button>
              <el-button size="small" class="tech-btn primary" @click="flyToCurrentZone">
                <el-icon><Aim /></el-icon>飞到当前区
              </el-button>
            </div>
          </div>
          <div class="iframe-wrap">
            <span class="corner tl"></span>
            <span class="corner tr"></span>
            <span class="corner bl"></span>
            <span class="corner br"></span>
            <iframe
              ref="previewIframeRef"
              :src="previewSrc"
              class="preview-frame"
              title="三维空间标定预览"
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
            ></iframe>
          </div>

          <!-- 预览底栏 -->
          <div class="preview-footer">
            <div class="pf-item">
              <label>当前场景</label>
              <span>施工区域 A 地块</span>
            </div>
            <div class="pf-item">
              <label>标定区域数</label>
              <span class="tech-font">{{ Object.keys(zoneConfigs).length }}</span>
            </div>
            <div class="pf-item">
              <label>活跃区</label>
              <span :class="`zone-${activeZone.toLowerCase()}`">{{ shortName(activeZone) }}</span>
            </div>
            <div class="pf-item">
              <label>最后同步</label>
              <span class="tech-font">{{ lastSyncTime || '暂未同步' }}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Check, Refresh, RefreshRight, InfoFilled, DocumentChecked, Promotion, Aim
} from '@element-plus/icons-vue'
import { useVoiceAgentStore } from '@/stores/voiceAgent'

const va = useVoiceAgentStore()

// ==================== 项目信息（与 VoiceAgent Store 双向绑定） ====================
const projectInfo = reactive({ ...va.projectInfo })
// 回写 store
watch(projectInfo, (v) => { Object.assign(va.projectInfo, v) }, { deep: true })
// 保持与 store 同步
watch(() => va.projectInfo, (v) => { Object.assign(projectInfo, v) }, { deep: true })

const saveProjectInfo = () => {
  ElMessage({
    type: 'success',
    message: `✅ 项目信息已保存 · 负责人：${projectInfo.safetyManager}`,
    grouping: true
  })
}
const resetProjectInfo = () => {
  projectInfo.name = '示例工地 A'
  projectInfo.safetyManager = '人员03'
  projectInfo.phone = '未公开'
  projectInfo.overview = '总建筑面积约 28 万㎡，包含 2 栋超高层塔楼（58F/46F）、4 层商业裙房及 3 层地下车库。采用智慧工地平台，集成 UWB 高精度人员定位、AI 视频行为分析、电子围栏驱离等系统。'
}

// ==================== 区域标定配置 ====================
const zoneConfigs = reactive({ ...va.zoneConfigs })
// 监听 store 变化（来自语音 Agent 的远程修改）
watch(() => va.zoneConfigs, (newVal) => {
  for (const k in newVal) {
    if (zoneConfigs[k]) Object.assign(zoneConfigs[k], newVal[k])
  }
}, { deep: true })
// 本地修改同步到 store
watch(zoneConfigs, (newVal) => {
  for (const k in newVal) {
    if (va.zoneConfigs[k]) Object.assign(va.zoneConfigs[k], newVal[k])
  }
}, { deep: true })

const activeZone = ref('SITE')
const current = computed(() => zoneConfigs[activeZone.value])

const shortName = (id) => {
  return {
    SITE: 'SITE 施工区',
    HIGH: 'HIGH 高空区',
    GUARDED: 'GUARDED 有护栏临边',
    UNGUARDED: 'UNGUARDED 无护栏临边'
  }[id] || id
}

const size = computed(() => {
  const c = current.value
  return {
    x: Math.abs(c.X2 - c.X1),
    y: Math.abs(c.Y2 - c.Y1),
    z: Math.abs(c.Z2 - c.Z1)
  }
})

const saveZoneConfig = () => {
  ElMessage({
    type: 'success',
    message: `✅ 区域 [${shortName(activeZone.value)}] 标定参数已保存`,
    grouping: true
  })
}

const resetCurrentZone = () => {
  const defaults = {
    SITE:  { X1: -53.263, Y1: 0,  Z1: -39.281, X2: 24.757, Y2: 20, Z2: 19.964 },
    HIGH:  { X1: -37.7,   Y1: 0,  Z1: -27.4,   X2: 9.2,    Y2: 15, Z2: 8.1 },
    GUARDED: { X1: -49.4, Y1: 0,  Z1: -39.281, X2: 20.9,   Y2: 5,  Z2: -30.4 },
    UNGUARDED: { X1: -49.4, Y1: 0, Z1: 11.1,   X2: 20.9,   Y2: 5,  Z2: 19.964 }
  }
  Object.assign(zoneConfigs[activeZone.value], defaults[activeZone.value])
  ElMessage.info(`已恢复 ${shortName(activeZone.value)} 默认值`)
}

// ==================== 3D 预览 ====================
const previewSrc = ref('/bimbase-view.html?pureMode=true')
const previewIframeRef = ref(null)
const lastSyncTime = ref('')

const syncTo3D = () => {
  if (previewIframeRef.value && previewIframeRef.value.contentWindow) {
    try {
      // 下发全量区域配置消息（自定义消息格式，model html 中已有 postMessage 监听）
      previewIframeRef.value.contentWindow.postMessage({
        type: 'UPDATE_ZONE_CONFIG',
        payload: { zones: JSON.parse(JSON.stringify(zoneConfigs)) }
      }, '*')
    } catch (_) {}
  }
  const now = new Date()
  lastSyncTime.value = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`
  ElMessage({
    type: 'success',
    message: '📡 4 个区域坐标已同步发送至 3D 视窗',
    grouping: true
  })
}

const flyToCurrentZone = () => {
  const c = current.value
  const cx = (c.X1 + c.X2) / 2
  const cy = (c.Y1 + c.Y2) / 2
  const cz = (c.Z1 + c.Z2) / 2
  if (previewIframeRef.value && previewIframeRef.value.contentWindow) {
    try {
      previewIframeRef.value.contentWindow.postMessage({
        type: 'FLY_TO_ALARM',
        payload: { x: cx, y: cy, z: cz, workerId: 'SYSTEM' }
      }, '*')
    } catch (_) {}
  }
  ElMessage.info(`✈️ 视角飞行至 ${shortName(activeZone.value)} 中心 (${cx.toFixed(2)},${cy.toFixed(2)},${cz.toFixed(2)})`)
}

const reloadPreview = () => {
  const iframe = previewIframeRef.value
  if (iframe) iframe.src = iframe.src
  ElMessage.success('预览视窗已刷新')
}

// ==================== Voice Agent 回调广播 ====================
onMounted(() => {
  va.onCommandExecuted((ev) => {
    // 当语音修改坐标或项目信息，ElMessage 已在 store 内自动弹出
    // 这里可以做额外的同步逻辑，比如联动 iframe 更新
    if (ev.msg && (ev.msg.includes('更新区域') || ev.msg.includes('更新项目'))) {
      lastSyncTime.value = '语音已更改'
    }
  })
  // 初始同步一次到 iframe（延迟等待 iframe 加载）
  setTimeout(syncTo3D, 2500)
})
</script>

<style scoped>
.project-page {
  width: 100%;
  min-height: 100%;
  padding: 18px 22px;
  background-color: var(--bg-primary);
  background-image: radial-gradient(circle, rgba(0, 240, 255, 0.06) 1px, transparent 1px);
  background-size: 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ========== 顶部条 ========== */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 22px;
  background: linear-gradient(90deg, rgba(6, 20, 48, 0.95), rgba(3, 12, 34, 0.8));
  border: var(--border-glow);
  border-radius: 6px;
  backdrop-filter: blur(8px);
  box-shadow: 0 0 18px rgba(0, 240, 255, 0.12), inset 0 0 15px rgba(0, 240, 255, 0.06);
}
.header-left { display: flex; align-items: center; gap: 14px; }
.icon-wrap {
  width: 44px; height: 44px;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, rgba(0,240,255,0.15), rgba(0,240,255,0.05));
  border: 1px solid rgba(0,240,255,0.4);
  border-radius: 10px;
  color: var(--color-primary);
  filter: drop-shadow(0 0 6px rgba(0,240,255,0.4));
}
.title-block .page-title {
  font-size: 20px;
  font-weight: 700;
  font-family: var(--font-tech);
  background: linear-gradient(90deg, #00F0FF, #00B42A);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 1px;
  margin: 0;
}
.title-block .page-sub {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 2px;
  letter-spacing: 0.5px;
}
.header-right { display: flex; align-items: center; gap: 14px; }
.status-chip {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 14px;
  background: rgba(0,240,255,0.08);
  border: 1px solid rgba(0,240,255,0.3);
  border-radius: 20px;
  font-size: 12px;
  color: var(--text-secondary);
}
.status-chip.ok {
  border-color: rgba(0,180,42,0.4);
  background: rgba(0,180,42,0.08);
  color: var(--color-success);
}
.status-chip .dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--color-success);
  box-shadow: 0 0 8px var(--color-success);
  animation: s-pulse 1.6s ease-in-out infinite;
}
@keyframes s-pulse { 50% { opacity: 0.4; } }
.status-chip b { color: var(--color-primary); font-weight: 600; }

/* ========== 主体双栏 ========== */
.page-body {
  flex: 1;
  display: grid;
  grid-template-columns: 440px 1fr;
  gap: 16px;
  min-height: 0;
}
.left-panel { display: flex; flex-direction: column; gap: 16px; overflow-y: auto; padding-right: 4px; }
.right-panel { min-width: 0; display: flex; flex-direction: column; }

/* 滚动条 */
.left-panel::-webkit-scrollbar { width: 5px; }
.left-panel::-webkit-scrollbar-track { background: rgba(0,240,255,0.05); }
.left-panel::-webkit-scrollbar-thumb { background: rgba(0,240,255,0.3); border-radius: 3px; }

/* ========== 科技卡片容器 ========== */
.tech-card {
  background: rgba(6, 20, 48, 0.72);
  border: var(--border-glow);
  border-radius: 6px;
  backdrop-filter: blur(10px);
  box-shadow: 0 0 16px rgba(0,240,255,0.1), inset 0 0 16px rgba(0,240,255,0.05);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.card-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 18px;
  background: linear-gradient(90deg, rgba(0,240,255,0.12), transparent);
  border-bottom: 1px solid rgba(0,240,255,0.15);
}
.card-title {
  display: flex; align-items: center; gap: 10px;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
}
.title-bar {
  width: 4px; height: 16px; border-radius: 2px;
  background: linear-gradient(180deg, var(--color-primary), rgba(0,240,255,0.2));
  box-shadow: 0 0 6px var(--color-primary);
}
.title-bar.danger { background: linear-gradient(180deg, var(--color-danger), rgba(245,63,63,0.2)); box-shadow: 0 0 6px var(--color-danger); }
.title-bar.success { background: linear-gradient(180deg, var(--color-success), rgba(0,180,42,0.2)); box-shadow: 0 0 6px var(--color-success); }
.card-badge {
  padding: 3px 10px;
  background: rgba(0,240,255,0.1);
  border: 1px solid rgba(0,240,255,0.4);
  border-radius: 10px;
  font-size: 11px;
  color: var(--color-primary);
}
.card-badge.danger {
  background: rgba(245,63,63,0.1);
  border-color: rgba(245,63,63,0.4);
  color: var(--color-danger);
}
.card-body { padding: 16px 18px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 14px; }
.form-item.full { grid-column: 1 / -1; }
.form-item label {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 6px;
  font-weight: 500;
}
.form-actions { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 4px; }
.form-actions.full { grid-column: 1 / -1; }

/* Element Plus 输入框深色主题覆盖 */
:deep(.el-input__wrapper),
:deep(.el-textarea__inner),
:deep(.el-input-number) {
  background: rgba(3, 12, 34, 0.8) !important;
  box-shadow: 0 0 0 1px rgba(0,240,255,0.3) inset !important;
  border: none !important;
}
:deep(.el-input__wrapper:hover),
:deep(.el-textarea__inner:hover),
:deep(.el-input-number:hover) {
  box-shadow: 0 0 0 1px rgba(0,240,255,0.55) inset !important;
}
:deep(.el-input.is-focus .el-input__wrapper),
:deep(.el-textarea__inner:focus),
:deep(.el-input-number.is-focus) {
  box-shadow: 0 0 0 1px var(--color-primary) inset, 0 0 12px rgba(0,240,255,0.25) !important;
}
:deep(.el-input__inner),
:deep(.el-textarea__inner) {
  color: var(--text-primary) !important;
  font-size: 13px !important;
}
:deep(.el-input-number .el-input__inner) {
  text-align: left;
}

/* 按钮科技风 */
.tech-btn {
  background: rgba(0,240,255,0.06) !important;
  border: 1px solid rgba(0,240,255,0.35) !important;
  color: var(--color-primary) !important;
  border-radius: 5px !important;
  font-weight: 500;
  transition: all 0.3s ease !important;
}
.tech-btn:hover {
  background: rgba(0,240,255,0.18) !important;
  border-color: rgba(0,240,255,0.7) !important;
  box-shadow: 0 0 14px rgba(0,240,255,0.3) !important;
  transform: translateY(-1px);
}
.tech-btn.primary {
  background: linear-gradient(135deg, rgba(0,240,255,0.25), rgba(0,240,255,0.1)) !important;
  border-color: var(--color-primary) !important;
  color: #fff !important;
  text-shadow: 0 0 6px rgba(0,240,255,0.5);
}
.tech-btn.success {
  background: linear-gradient(135deg, rgba(0,180,42,0.25), rgba(0,180,42,0.1)) !important;
  border-color: var(--color-success) !important;
  color: #fff !important;
}
.tech-btn.success:hover {
  box-shadow: 0 0 14px rgba(0,180,42,0.35) !important;
}

/* ========== 区域 Tab 切换 ========== */
.zone-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 12px 18px 0;
}
.zone-tab {
  display: flex; align-items: center; gap: 6px;
  padding: 9px 10px;
  background: rgba(3, 12, 34, 0.6);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 5px;
  cursor: pointer;
  font-size: 12px;
  color: var(--text-secondary);
  transition: all 0.25s ease;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.zone-tab:hover {
  border-color: rgba(0,240,255,0.4);
  background: rgba(0,240,255,0.08);
  color: var(--text-primary);
}
.zone-tab .tab-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: rgba(255,255,255,0.3);
  flex-shrink: 0;
}
.zone-tab.active {
  background: linear-gradient(135deg, rgba(0,240,255,0.2), rgba(0,240,255,0.06));
  border-color: var(--color-primary);
  color: var(--color-primary);
  box-shadow: 0 0 10px rgba(0,240,255,0.2), inset 0 0 8px rgba(0,240,255,0.08);
  font-weight: 600;
}
.zone-tab.site.active .tab-dot,
.zone-tab.site .tab-dot { background: var(--color-primary); box-shadow: 0 0 6px var(--color-primary); }
.zone-tab.high.active .tab-dot,
.zone-tab.high .tab-dot { background: var(--color-success); box-shadow: 0 0 6px var(--color-success); }
.zone-tab.guarded.active .tab-dot,
.zone-tab.guarded .tab-dot { background: #8B5CF6; box-shadow: 0 0 6px #8B5CF6; }
.zone-tab.unguarded.active .tab-dot,
.zone-tab.unguarded .tab-dot { background: var(--color-danger); box-shadow: 0 0 6px var(--color-danger); }
.zone-tab.unguarded.active {
  background: linear-gradient(135deg, rgba(245,63,63,0.2), rgba(245,63,63,0.06));
  border-color: var(--color-danger);
  color: var(--color-danger);
  box-shadow: 0 0 10px rgba(245,63,63,0.2), inset 0 0 8px rgba(245,63,63,0.08);
}

/* ========== 坐标配置区 ========== */
.zone-desc {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 12px;
  margin-bottom: 12px;
  background: rgba(3,12,34,0.7);
  border-left: 3px solid var(--color-primary);
  border-radius: 4px;
}
.zone-desc .zone-name { font-size: 14px; font-weight: 700; color: var(--color-primary); }
.zone-desc .zone-note {
  display: flex; align-items: center; gap: 6px;
  font-size: 12px; color: var(--text-secondary);
  max-width: 60%;
  text-align: right;
  line-height: 1.5;
}
.coord-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.coord-box {
  border: 1px solid rgba(0,240,255,0.2);
  border-radius: 5px;
  padding: 10px 12px;
  background: rgba(3,12,34,0.5);
}
.coord-title {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 10px;
  font-size: 12px;
  color: var(--text-secondary);
}
.coord-title .p1 { color: var(--color-primary); font-weight: 600; }
.coord-title .p2 { color: var(--color-warning); font-weight: 600; }
.coord-title .hint { font-size: 11px; color: var(--text-muted); }
.coord-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.coord-item label {
  display: block;
  font-size: 11px;
  color: var(--text-muted);
  margin-bottom: 5px;
  font-family: var(--font-tech);
  font-weight: 600;
}
.coord-input { width: 100%; }
:deep(.el-input-number) { width: 100%; }
:deep(.el-input-number .el-input__wrapper) { padding: 0 8px; }

/* 尺寸计算 */
.dim-box {
  margin: 14px 0;
  padding: 12px;
  background: linear-gradient(135deg, rgba(0,240,255,0.08), rgba(0,180,42,0.04));
  border: 1px dashed rgba(0,240,255,0.3);
  border-radius: 5px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}
.dim-item {
  display: flex; flex-direction: column; gap: 4px; align-items: center;
  padding: 6px 4px;
  background: rgba(3,12,34,0.5);
  border-radius: 4px;
}
.dim-item label { font-size: 11px; color: var(--text-muted); }
.dim-item .tech-font {
  font-size: 14px;
  color: var(--color-primary);
  font-weight: 700;
  text-shadow: 0 0 4px rgba(0,240,255,0.3);
}
.priority-badge {
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 700;
}
.priority-badge.p0 { background: rgba(0,240,255,0.12); color: var(--color-primary); border: 1px solid rgba(0,240,255,0.3); }
.priority-badge.p1 { background: rgba(255,125,0,0.12); color: var(--color-warning); border: 1px solid rgba(255,125,0,0.3); }
.priority-badge.p2 { background: rgba(0,180,42,0.12); color: var(--color-success); border: 1px solid rgba(0,180,42,0.3); }
.priority-badge.p3 { background: rgba(245,63,63,0.12); color: var(--color-danger); border: 1px solid rgba(245,63,63,0.3); box-shadow: 0 0 8px rgba(245,63,63,0.2); }

/* ========== 右侧 3D 预览 ========== */
.preview-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: rgba(6, 20, 48, 0.72);
  border: var(--border-glow);
  border-radius: 6px;
  backdrop-filter: blur(10px);
  box-shadow: 0 0 16px rgba(0,240,255,0.1), inset 0 0 16px rgba(0,240,255,0.05);
  overflow: hidden;
  min-height: 0;
}
.head-actions { display: flex; align-items: center; gap: 10px; }
.live-tag {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 3px 10px;
  background: rgba(245,63,63,0.15);
  border: 1px solid rgba(245,63,63,0.4);
  border-radius: 12px;
  color: var(--color-danger);
  font-size: 11px;
  font-weight: 700;
  font-family: var(--font-tech);
  letter-spacing: 1px;
}
.live-tag .blink {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--color-danger);
  box-shadow: 0 0 6px var(--color-danger);
  animation: blink 1.2s infinite;
}
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }

.iframe-wrap {
  flex: 1;
  position: relative;
  background: #0a1628;
  min-height: 0;
  overflow: hidden;
}
.preview-frame {
  width: 100%;
  height: 100%;
  border: 1px solid rgba(0,240,255,0.3);
  background: #020817;
  box-shadow: inset 0 0 20px rgba(0,240,255,0.12);
}
.corner {
  position: absolute;
  width: 18px; height: 18px;
  border-color: var(--color-primary);
  border-style: solid;
  z-index: 10;
  pointer-events: none;
}
.corner.tl { top: 6px; left: 6px; border-width: 2px 0 0 2px; }
.corner.tr { top: 6px; right: 6px; border-width: 2px 2px 0 0; }
.corner.bl { bottom: 6px; left: 6px; border-width: 0 0 2px 2px; }
.corner.br { bottom: 6px; right: 6px; border-width: 0 2px 2px 0; }

.preview-footer {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 10px 14px;
  background: linear-gradient(90deg, rgba(3,12,34,0.9), rgba(6,20,48,0.9));
  border-top: 1px solid rgba(0,240,255,0.15);
  gap: 10px;
}
.pf-item {
  display: flex; flex-direction: column; gap: 3px; align-items: center;
  padding: 6px;
  border-right: 1px dashed rgba(0,240,255,0.15);
}
.pf-item:last-child { border-right: none; }
.pf-item label { font-size: 11px; color: var(--text-muted); }
.pf-item > span:not(label) {
  font-size: 13px; color: var(--text-primary); font-weight: 600;
  font-family: var(--font-tech);
}
.pf-item .tech-font { color: var(--color-primary); letter-spacing: 0.5px; }
.zone-site { color: var(--color-primary) !important; }
.zone-high { color: var(--color-success) !important; }
.zone-guarded { color: #8B5CF6 !important; }
.zone-unguarded { color: var(--color-danger) !important; }

@media (max-width: 1360px) {
  .page-body { grid-template-columns: 400px 1fr; }
  .coord-layout { grid-template-columns: 1fr; }
  .dim-box { grid-template-columns: repeat(3, 1fr); }
}
</style>

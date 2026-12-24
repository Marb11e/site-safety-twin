<template>
  <div class="ai-page">
    <!-- 顶部标题条 -->
    <header class="page-header">
      <div class="header-left">
        <div class="icon-wrap">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-.66 3.76 2.5 2.5 0 0 0 3.76.66 2.5 2.5 0 0 0 .66-3.76 2.5 2.5 0 0 0-.84-.92z"/>
            <path d="M12 19.5a2.5 2.5 0 0 0 4.96.46 2.5 2.5 0 0 0 .66-3.76 2.5 2.5 0 0 0-3.76-.66 2.5 2.5 0 0 0-.66 3.76 2.5 2.5 0 0 0 .84.92z"/>
            <path d="M15.5 8.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-.66 3.76 2.5 2.5 0 0 0 3.76.66 2.5 2.5 0 0 0 .66-3.76 2.5 2.5 0 0 0-.84-.92z"/>
            <path d="M8.5 15.5a2.5 2.5 0 0 0 4.96.46 2.5 2.5 0 0 0 .66-3.76 2.5 2.5 0 0 0-3.76-.66 2.5 2.5 0 0 0-.66 3.76 2.5 2.5 0 0 0 .84.92z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </div>
        <div class="title-block">
          <h1 class="page-title">AI 安全行为分析中心</h1>
          <p class="page-sub">AI Safety Intelligence · 人员画像 · 周度风险评估 · 智能预警建议</p>
        </div>
      </div>
      <div class="header-right">
        <div class="status-chip ok">
          <span class="dot"></span>
          AI 模型服务已就绪
        </div>
        <div class="status-chip">
          报告周期：<b>{{ reportWeek }}</b>
        </div>
      </div>
    </header>

    <!-- ========== 4 个 KPI 卡片 ========== -->
    <section class="kpi-section">
      <div class="kpi-card kpi-primary">
        <div class="kpi-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">本周日志总数</div>
          <div class="kpi-value tech-font">{{ kpi.logs }}</div>
          <div class="kpi-trend up">
            <svg width="10" height="10" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
            较上周 +12.8%
          </div>
        </div>
        <div class="kpi-orb orb-primary"></div>
      </div>

      <div class="kpi-card kpi-danger">
        <div class="kpi-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">未系安全带高发</div>
          <div class="kpi-value tech-font danger-color">{{ kpi.unworn }}</div>
          <div class="kpi-trend down">
            <svg width="10" height="10" viewBox="0 0 24 24"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
            较上周 -8.4%
          </div>
        </div>
        <div class="kpi-orb orb-danger"></div>
      </div>

      <div class="kpi-card kpi-warning">
        <div class="kpi-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">临边闯入次数</div>
          <div class="kpi-value tech-font warning-color">{{ kpi.intrusions }}</div>
          <div class="kpi-trend up warn">
            <svg width="10" height="10" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
            较上周 +4.6%
          </div>
        </div>
        <div class="kpi-orb orb-warning"></div>
      </div>

      <div class="kpi-card kpi-success">
        <div class="kpi-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">平均响应耗时</div>
          <div class="kpi-value tech-font success-color">{{ kpi.avgResp }}<span class="kpi-unit">s</span></div>
          <div class="kpi-trend down">
            <svg width="10" height="10" viewBox="0 0 24 24"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
            较上周 快 2.1s
          </div>
        </div>
        <div class="kpi-orb orb-success"></div>
      </div>
    </section>

    <!-- ========== 双栏主体 ========== -->
    <main class="ai-body">
      <!-- 左侧：施工人员 AI 安全行为画像 -->
      <section class="left-panel">
        <div class="tech-card profile-card">
          <div class="card-head">
            <div class="card-title">
              <span class="title-bar"></span>
              <span class="icon">👥</span>
              施工人员 AI 安全行为画像
            </div>
            <el-select v-model="selectedProfile" size="small" class="profile-select">
              <el-option v-for="p in profiles" :key="p.id" :label="p.name" :value="p.id" />
            </el-select>
          </div>

          <div v-if="currentProfile" class="card-body">
            <!-- 个人概览 -->
            <div class="profile-head">
              <div class="avatar" :class="`lv-${currentProfile.safetyLevel}`">
                <span class="avatar-text">{{ currentProfile.name.charAt(0) }}</span>
                <span class="avatar-ring"></span>
              </div>
              <div class="profile-meta">
                <div class="name-row">
                  <h3 class="name">{{ currentProfile.name }}</h3>
                  <span class="role-tag" :class="currentProfile.role">
                    {{ currentProfile.role === 'worker' ? '作业人员' : '管理人员' }}
                  </span>
                  <span class="level-tag" :class="`lv-${currentProfile.safetyLevel}`">
                    {{ levelText(currentProfile.safetyLevel) }}
                  </span>
                </div>
                <div class="meta-row">
                  <div class="meta-item"><label>工号</label><span class="tech-font">{{ currentProfile.id }}</span></div>
                  <div class="meta-item"><label>关联设备</label><span class="tech-font">{{ currentProfile.device }}</span></div>
                  <div class="meta-item"><label>班组</label><span>{{ currentProfile.team }}</span></div>
                  <div class="meta-item"><label>入场天数</label><span class="tech-font">{{ currentProfile.days }} d</span></div>
                </div>
              </div>
            </div>

            <!-- 安全评分大圆环 -->
            <div class="score-section">
              <div class="score-ring-wrap">
                <svg class="score-ring" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(0,240,255,0.1)" stroke-width="8"/>
                  <circle
                    cx="60" cy="60" r="52" fill="none"
                    :stroke="scoreColor(currentProfile.score)"
                    stroke-width="8"
                    stroke-linecap="round"
                    :stroke-dasharray="`${currentProfile.score * 3.26} 326`"
                    transform="rotate(-90 60 60)"
                    class="ring-progress"
                    :class="{ animating: reportAnimating }"
                  />
                </svg>
                <div class="score-center">
                  <div class="score-number tech-font" :style="{color: scoreColor(currentProfile.score)}">
                    {{ currentProfile.score }}
                  </div>
                  <div class="score-label">安全评分</div>
                </div>
              </div>
              <div class="score-dims">
                <div v-for="(d,idx) in currentProfile.dims" :key="idx" class="dim-row">
                  <div class="dim-top">
                    <span class="dim-name">{{ d.name }}</span>
                    <span class="dim-val tech-font">{{ d.val }}/100</span>
                  </div>
                  <div class="dim-bar"><div class="dim-fill" :style="{width: d.val + '%', background: d.color}"></div></div>
                </div>
              </div>
            </div>

            <!-- 危险标签（AI 识别的行为特征） -->
            <div class="tags-section">
              <div class="sec-title">
                <span class="sec-bar danger"></span>
                AI 识别危险标签
              </div>
              <div class="danger-tags">
                <span
                  v-for="(t, i) in currentProfile.dangerTags"
                  :key="i"
                  class="danger-tag"
                  :class="t.level"
                >
                  <span class="dt-dot"></span>{{ t.text }}
                </span>
                <span v-if="!currentProfile.dangerTags.length" class="empty-tags">暂无风险标签</span>
              </div>
            </div>

            <!-- AI 专家评语 -->
            <div class="ai-comment-section">
              <div class="sec-title">
                <span class="sec-bar"></span>
                AI 安全专家评语
              </div>
              <div class="ai-comment">
                <div class="ai-avatar">🧠</div>
                <div class="ai-bubble">
                  <div class="ai-name">安全AI助手 · SafetyBot</div>
                  <div class="ai-text">{{ currentProfile.comment }}</div>
                  <div class="ai-time">生成于 {{ generateTime }} · 置信度 {{ currentProfile.confidence }}%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 右侧：AI 自动化安全评估报告 -->
      <section class="right-panel">
        <div class="tech-card report-card">
          <div class="card-head">
            <div class="card-title">
              <span class="title-bar success"></span>
              <span class="icon">📊</span>
              AI 自动化安全评估报告
            </div>
            <div class="head-actions">
              <span class="report-chip" v-if="!reportAnimating">
                <el-icon :size="12" :color="'#00B42A'"><CircleCheck /></el-icon>
                最新版本
              </span>
              <el-button
                class="tech-btn primary"
                :loading="reportAnimating"
                @click="generateReport"
              >
                <el-icon><Refresh /></el-icon>
                {{ reportAnimating ? 'AI分析中...' : '重新一键生成报告' }}
              </el-button>
            </div>
          </div>

          <div class="card-body">
            <!-- 报告摘要头 -->
            <div class="report-hero" :class="{ fadeAnim: reportAnimating }">
              <div class="hero-risk">
                <div class="risk-title">综合风险等级</div>
                <div class="risk-badge" :class="`risk-${report.overall}`">
                  <span class="rb-dot"></span>
                  {{ riskText(report.overall) }}
                </div>
              </div>
              <div class="hero-stats">
                <div class="hs-item">
                  <label>评估周期</label>
                  <span>{{ reportWeek }}</span>
                </div>
                <div class="hs-item">
                  <label>报告编号</label>
                  <span class="tech-font">{{ report.id }}</span>
                </div>
                <div class="hs-item">
                  <label>生成时间</label>
                  <span class="tech-font">{{ report.createdAt }}</span>
                </div>
              </div>
            </div>

            <!-- 隐患集中点识别 -->
            <section class="report-section" :class="{ fadeAnim: reportAnimating }">
              <div class="sec-title no-bar">
                <span class="num-badge">1</span>
                隐患集中点识别 · Hazard Hotspots
              </div>
              <div class="hotspots">
                <div
                  v-for="(h, i) in report.hotspots"
                  :key="i"
                  class="hotspot-item"
                  :class="`lv-${h.level}`"
                >
                  <div class="hs-idx tech-font">{{ i + 1 }}</div>
                  <div class="hs-body">
                    <div class="hs-top">
                      <span class="hs-name">{{ h.zone }}</span>
                      <span class="hs-level">{{ levelText(h.level) }}</span>
                    </div>
                    <div class="hs-desc">{{ h.desc }}</div>
                    <div class="hs-meta">
                      <span>📍 相关违规 <b>{{ h.count }}</b> 起</span>
                      <span>👷 涉及 <b>{{ h.workers }}</b> 人</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- 处置效率分析 -->
            <section class="report-section" :class="{ fadeAnim: reportAnimating }">
              <div class="sec-title no-bar">
                <span class="num-badge">2</span>
                处置效率与闭环响应 · Response Efficiency
              </div>
              <div class="resp-wrap">
                <div class="resp-stats">
                  <div class="resp-row">
                    <label>平均响应时间</label>
                    <div class="resp-bar"><div class="resp-fill r1" style="width: 72%"></div></div>
                    <span class="tech-font">14.3s</span>
                  </div>
                  <div class="resp-row">
                    <label>闭环处置率</label>
                    <div class="resp-bar"><div class="resp-fill r2" style="width: 94%"></div></div>
                    <span class="tech-font">94.2%</span>
                  </div>
                  <div class="resp-row">
                    <label>超时处置率</label>
                    <div class="resp-bar"><div class="resp-fill r3" style="width: 8%"></div></div>
                    <span class="tech-font">8.1%</span>
                  </div>
                  <div class="resp-row">
                    <label>未响应告警</label>
                    <div class="resp-bar"><div class="resp-fill r4" style="width: 3%"></div></div>
                    <span class="tech-font">3 起</span>
                  </div>
                </div>
                <div class="resp-highlights">
                  <div class="hl-item good">
                    <div class="hl-icon">🎉</div>
                    <div class="hl-title">最佳班组</div>
                    <div class="hl-val">第 3 班组</div>
                    <div class="hl-desc">响应率 98.7% · 零超时</div>
                  </div>
                  <div class="hl-item bad">
                    <div class="hl-icon">⚠️</div>
                    <div class="hl-title">需改进</div>
                    <div class="hl-val">第 5 班组</div>
                    <div class="hl-desc">平均响应超时 45%</div>
                  </div>
                </div>
              </div>
            </section>

            <!-- 整改建议 -->
            <section class="report-section" :class="{ fadeAnim: reportAnimating }">
              <div class="sec-title no-bar">
                <span class="num-badge">3</span>
                AI 整改建议与行动项 · AI Recommendations
              </div>
              <div class="recommendations">
                <div v-for="(r, i) in report.recommendations" :key="i" class="rec-item">
                  <div class="rec-prio" :class="r.priority">{{ ['低','中','高','紧急'][r.priority] }}</div>
                  <div class="rec-body">
                    <div class="rec-title">{{ r.title }}</div>
                    <div class="rec-desc">{{ r.desc }}</div>
                    <div class="rec-meta">
                      <span><el-icon :size="12"><User /></el-icon> 责任：{{ r.owner }}</span>
                      <span><el-icon :size="12"><Timer /></el-icon> 时限：{{ r.deadline }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div class="report-footer">
              <div class="footer-left">
                🛡️ 本报告由 AI 自动生成 · 最终安全责任由安全管理人确认
              </div>
              <div class="footer-right">
                <el-button size="small" class="tech-btn">
                  <el-icon><Download /></el-icon>
                  导出 PDF
                </el-button>
                <el-button size="small" class="tech-btn primary">
                  <el-icon><Share /></el-icon>
                  发送给安全负责人
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Refresh, CircleCheck, Download, Share, User, Timer
} from '@element-plus/icons-vue'

const reportWeek = '2026年 第 32 周 (08/03 - 08/09)'
const generateTime = new Date().toLocaleString('zh-CN')

// ==================== KPI ====================
const kpi = ref({
  logs: 1284,
  unworn: 47,
  intrusions: 23,
  avgResp: 14.3
})

// ==================== 人员画像 ====================
const profiles = ref([
  {
    id: 'W002', name: '李建国', role: 'worker', team: '第2班组·主体结构',
    device: 'BELT-002 · 86%', days: 47, safetyLevel: 'C',
    score: 62, confidence: 96,
    dims: [
      { name: '安全带佩戴规范', val: 58, color: '#F53F3F' },
      { name: '区域合规性', val: 72, color: '#FF7D00' },
      { name: '响应处置速度', val: 66, color: '#FF7D00' },
      { name: '历史行为稳定性', val: 55, color: '#F53F3F' }
    ],
    dangerTags: [
      { text: '习惯性未系安全带', level: 'danger' },
      { text: '高频进入无护栏临边', level: 'danger' },
      { text: '响应速度偏慢', level: 'warning' },
      { text: '安全带佩戴不规范', level: 'warning' }
    ],
    comment: '该作业人员过去连续 3 周出现 12 次安全带未佩戴行为，主要集中在 09:00-10:30 高空作业阶段。建议：① 进场前由班组长开展专项谈话；② 升级该人员安全带预警阈值（连续 60s 触发驱离）；③ 绑定 1 对 1 导师制进行行为干预。'
  },
  {
    id: 'W001', name: '人员03', role: 'manager', team: '安全管理部',
    device: 'MGR-001 · 99%', days: 126, safetyLevel: 'A',
    score: 95, confidence: 98,
    dims: [
      { name: '区域管理合规', val: 97, color: '#00B42A' },
      { name: '人员监督频次', val: 94, color: '#00B42A' },
      { name: '响应处置速度', val: 92, color: '#00B42A' },
      { name: '报告提交质量', val: 98, color: '#00B42A' }
    ],
    dangerTags: [
      { text: '有护栏临边提示响应及时', level: 'good' },
      { text: '驱离处置闭环率高', level: 'good' }
    ],
    comment: '该管理人员表现优异，连续 8 周驱离处置闭环率达 99.2%，平均响应时间仅 6.8s，远优于团队平均（14.3s）。建议作为安全管理标兵在安全例会上分享经验，并逐步纳入晋升通道评估池。'
  },
  {
    id: 'W003', name: '王大力', role: 'worker', team: '第1班组·钢筋',
    device: 'BELT-003 · 92%', days: 83, safetyLevel: 'B',
    score: 78, confidence: 95,
    dims: [
      { name: '安全带佩戴规范', val: 82, color: '#00B42A' },
      { name: '区域合规性', val: 75, color: '#FF7D00' },
      { name: '响应处置速度', val: 79, color: '#00F0FF' },
      { name: '历史行为稳定性', val: 76, color: '#FF7D00' }
    ],
    dangerTags: [
      { text: '偶有佩戴不规范', level: 'warning' },
      { text: '偶尔误闯有护栏区', level: 'warning' }
    ],
    comment: '该人员整体安全行为良好，仅存在 2 次偶发的安全带低挂高用与 3 次临时护栏穿越行为，均在提醒后 30s 内自行改正。建议：周期性复盘视频案例（约每月 1 次），保持良好习惯。'
  }
])

const selectedProfile = ref('W002')
const currentProfile = computed(() => profiles.value.find(p => p.id === selectedProfile.value))

const levelText = (l) => ({ A: 'A·优秀', B: 'B·良好', C: 'C·需关注', D: 'D·高危' }[l] || l)
const scoreColor = (s) => s >= 90 ? '#00B42A' : s >= 75 ? '#00F0FF' : s >= 60 ? '#FF7D00' : '#F53F3F'

// ==================== AI 安全评估报告 ====================
const reportAnimating = ref(false)
const report = ref({
  id: 'RPT-2026-W32-0473',
  createdAt: '2026-08-08 08:23:14',
  overall: 'B',
  hotspots: [
    { zone: '1号楼 东北立面无护栏临边', level: 'D', desc: '该区域连续 7 天发生闯入事件，且存在 3 次连续人员停留 > 180s 未被驱离的情况，可能围栏标定容差偏小或设备信号弱。', count: 11, workers: 5 },
    { zone: '2号楼 58F 高空作业区 · 西北角', level: 'C', desc: '高空安全带检测超时 3 次集中于西北角吊篮作业面，疑似工人存在解开临时挂钩行为，需 AI 视频二次核验。', count: 6, workers: 3 },
    { zone: '现场钢筋加工区 · 夜间时段', level: 'B', desc: '非计划施工时间检测到 4 起未佩戴安全带进入加工区，已由夜班巡场处置，需加强门禁管理。', count: 4, workers: 2 }
  ],
  recommendations: [
    { priority: 3, title: '紧急校准 1#楼东北立面围栏坐标', desc: '将 UNGUARDED 区 X2 由当前 20.9 外扩至 24.0，同步增设声光联动报警柱，并复核 UWB 信号覆盖强度。', owner: '安全负责人 · 人员03', deadline: '今日 18:00 前' },
    { priority: 2, title: '约谈 3 名安全带低挂高用人员', desc: '调取 58F 吊篮作业面 AI 视频，开展 1 对 1 谈话；同时设置该作业面安全带预警阈值为连续 30s 即强制驱离。', owner: '第2班组长 · 人员09', deadline: '08月10日前' },
    { priority: 2, title: '升级高空区安全带 AI 检测算法至 V52', desc: '启用多帧时序识别+安全帽佩戴状态联合判断，预计误报率可下降 45% 以上。', owner: 'AI算法负责人 · 系统', deadline: '08月12日前' },
    { priority: 1, title: '建立"班组响应红黑榜"周度公示机制', desc: '按处置响应率、超时率、闭环率三个维度计算综合分数；末位班组负责人需参加周度安全例会专项述职。', owner: '项目安全总监', deadline: '08月15日前' }
  ]
})

const riskText = (r) => ({ A: '低风险 · 可控', B: '中低风险 · 需关注', C: '中高风险 · 需干预', D: '高危风险 · 立即处置' }[r] || r)

const generateReport = () => {
  if (reportAnimating.value) return
  reportAnimating.value = true

  // 模拟 AI 分析动画，逐步提升分数与数据
  const startKpi = { logs: 0, unworn: 0, intrusions: 0, avgResp: 30.0 }
  const endKpi = JSON.parse(JSON.stringify(kpi.value))
  const duration = 1800
  const startT = Date.now()

  const animTimer = setInterval(() => {
    const p = Math.min(1, (Date.now() - startT) / duration)
    const ease = 1 - Math.pow(1 - p, 3)
    kpi.value.logs = Math.round(startKpi.logs + (endKpi.logs - startKpi.logs) * ease)
    kpi.value.unworn = Math.round(startKpi.unworn + (endKpi.unworn - startKpi.unworn) * ease)
    kpi.value.intrusions = Math.round(startKpi.intrusions + (endKpi.intrusions - startKpi.intrusions) * ease)
    kpi.value.avgResp = +(startKpi.avgResp + (endKpi.avgResp - startKpi.avgResp) * ease).toFixed(1)
  }, 30)

  setTimeout(() => {
    clearInterval(animTimer)
    reportAnimating.value = false
    // 更新报告生成时间
    report.value.id = `RPT-2026-W32-${1000 + Math.floor(Math.random()*8000)}`
    report.value.createdAt = new Date().toLocaleString('zh-CN')
    ElMessage({
      type: 'success',
      message: '🤖 AI 周度安全评估报告已重新生成（置信度 97.2%）',
      grouping: true
    })
  }, duration + 100)
}

onMounted(() => {
  // 初始页面载入时先执行一次动画，让页面更有科技感
  setTimeout(generateReport, 600)
})
</script>

<style scoped>
.ai-page {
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

/* ========== 顶部条（复用 project 风格） ========== */
.page-header {
  display: flex; justify-content: space-between; align-items: center;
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
  background: linear-gradient(135deg, rgba(0,240,255,0.15), rgba(0,180,42,0.08));
  border: 1px solid rgba(0,240,255,0.4);
  border-radius: 10px;
  color: var(--color-primary);
  filter: drop-shadow(0 0 6px rgba(0,240,255,0.4));
}
.title-block .page-title {
  font-size: 20px; font-weight: 700; font-family: var(--font-tech);
  background: linear-gradient(90deg, #00F0FF, #00B42A);
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  letter-spacing: 1px; margin: 0;
}
.title-block .page-sub { font-size: 12px; color: var(--text-muted); margin-top: 2px; letter-spacing: 0.5px; }
.header-right { display: flex; align-items: center; gap: 14px; }
.status-chip {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 14px;
  background: rgba(0,240,255,0.08);
  border: 1px solid rgba(0,240,255,0.3);
  border-radius: 20px;
  font-size: 12px; color: var(--text-secondary);
}
.status-chip.ok { border-color: rgba(0,180,42,0.4); background: rgba(0,180,42,0.08); color: var(--color-success); }
.status-chip .dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--color-success); box-shadow: 0 0 8px var(--color-success);
  animation: s-pulse 1.6s ease-in-out infinite;
}
@keyframes s-pulse { 50% { opacity: 0.4; } }
.status-chip b { color: var(--color-primary); font-weight: 600; }

/* ========== KPI 4 卡片 ========== */
.kpi-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}
.kpi-card {
  position: relative;
  display: flex; align-items: center; gap: 14px;
  padding: 16px 20px;
  background: rgba(6, 20, 48, 0.72);
  border: var(--border-glow);
  border-radius: 6px;
  backdrop-filter: blur(10px);
  overflow: hidden;
  box-shadow: 0 0 14px rgba(0,240,255,0.08), inset 0 0 14px rgba(0,240,255,0.04);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.kpi-card:hover { transform: translateY(-2px); box-shadow: 0 0 22px rgba(0,240,255,0.18), inset 0 0 18px rgba(0,240,255,0.08); }
.kpi-icon {
  width: 50px; height: 50px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  border-radius: 12px;
  color: #fff;
  filter: drop-shadow(0 0 8px currentColor);
}
.kpi-primary .kpi-icon { background: linear-gradient(135deg, rgba(0,240,255,0.4), rgba(0,240,255,0.15)); color: var(--color-primary); }
.kpi-danger .kpi-icon { background: linear-gradient(135deg, rgba(245,63,63,0.4), rgba(245,63,63,0.15)); color: var(--color-danger); }
.kpi-warning .kpi-icon { background: linear-gradient(135deg, rgba(255,125,0,0.4), rgba(255,125,0,0.15)); color: var(--color-warning); }
.kpi-success .kpi-icon { background: linear-gradient(135deg, rgba(0,180,42,0.4), rgba(0,180,42,0.15)); color: var(--color-success); }
.kpi-info { flex: 1; min-width: 0; }
.kpi-label { font-size: 12px; color: var(--text-secondary); margin-bottom: 6px; }
.kpi-value { font-size: 28px; font-weight: 800; color: var(--color-primary); line-height: 1; letter-spacing: 1px; }
.danger-color { color: var(--color-danger) !important; }
.warning-color { color: var(--color-warning) !important; }
.success-color { color: var(--color-success) !important; }
.kpi-unit { font-size: 16px; font-weight: 600; margin-left: 3px; opacity: 0.75; }
.kpi-trend {
  display: inline-flex; align-items: center; gap: 4px;
  margin-top: 6px;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
}
.kpi-trend.up { background: rgba(245,63,63,0.1); color: var(--color-danger); border: 1px solid rgba(245,63,63,0.25); }
.kpi-trend.up.warn { background: rgba(255,125,0,0.1); color: var(--color-warning); border-color: rgba(255,125,0,0.25); }
.kpi-trend.down { background: rgba(0,180,42,0.1); color: var(--color-success); border: 1px solid rgba(0,180,42,0.25); }
.kpi-trend svg { vertical-align: -1px; }

.kpi-orb {
  position: absolute; right: -30px; bottom: -30px;
  width: 140px; height: 140px; border-radius: 50%;
  filter: blur(40px);
  opacity: 0.35; pointer-events: none;
}
.orb-primary { background: var(--color-primary); }
.orb-danger { background: var(--color-danger); }
.orb-warning { background: var(--color-warning); }
.orb-success { background: var(--color-success); }

/* ========== 双栏主体 ========== */
.ai-body {
  flex: 1;
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 16px;
  min-height: 0;
}
.left-panel { display: flex; flex-direction: column; overflow-y: auto; padding-right: 4px; }
.right-panel { min-width: 0; display: flex; flex-direction: column; }
.left-panel::-webkit-scrollbar { width: 5px; }
.left-panel::-webkit-scrollbar-track { background: rgba(0,240,255,0.05); }
.left-panel::-webkit-scrollbar-thumb { background: rgba(0,240,255,0.3); border-radius: 3px; }

/* ========== 复用科技卡片容器 ========== */
.tech-card {
  background: rgba(6, 20, 48, 0.72);
  border: var(--border-glow);
  border-radius: 6px;
  backdrop-filter: blur(10px);
  box-shadow: 0 0 16px rgba(0,240,255,0.1), inset 0 0 16px rgba(0,240,255,0.05);
  overflow: hidden;
  display: flex; flex-direction: column;
  flex: 1;
  min-height: 0;
}
.card-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 18px;
  background: linear-gradient(90deg, rgba(0,240,255,0.12), transparent);
  border-bottom: 1px solid rgba(0,240,255,0.15);
}
.card-title {
  display: flex; align-items: center; gap: 10px;
  font-size: 15px; font-weight: 700; color: var(--text-primary);
}
.title-bar {
  width: 4px; height: 16px; border-radius: 2px;
  background: linear-gradient(180deg, var(--color-primary), rgba(0,240,255,0.2));
  box-shadow: 0 0 6px var(--color-primary);
}
.title-bar.danger { background: linear-gradient(180deg, var(--color-danger), rgba(245,63,63,0.2)); box-shadow: 0 0 6px var(--color-danger); }
.title-bar.success { background: linear-gradient(180deg, var(--color-success), rgba(0,180,42,0.2)); box-shadow: 0 0 6px var(--color-success); }
.head-actions { display: flex; align-items: center; gap: 10px; }
.card-body { padding: 18px; flex: 1; overflow-y: auto; }
.card-body::-webkit-scrollbar { width: 5px; }
.card-body::-webkit-scrollbar-track { background: rgba(0,240,255,0.04); }
.card-body::-webkit-scrollbar-thumb { background: rgba(0,240,255,0.28); border-radius: 3px; }

:deep(.el-select .el-input__wrapper) {
  background: rgba(3, 12, 34, 0.8) !important;
  box-shadow: 0 0 0 1px rgba(0,240,255,0.3) inset !important;
}
:deep(.el-select .el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px rgba(0,240,255,0.6) inset !important;
}
.profile-select { width: 180px; }

/* 按钮科技风（复用 project） */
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
.report-chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 10px; font-size: 11px;
  background: rgba(0,180,42,0.1); border: 1px solid rgba(0,180,42,0.35);
  border-radius: 10px; color: var(--color-success);
}

/* ========== 人员画像左侧 ========== */
.profile-head {
  display: flex; gap: 14px; align-items: center;
  padding: 12px; margin-bottom: 14px;
  background: linear-gradient(135deg, rgba(3,12,34,0.9), rgba(6,20,48,0.7));
  border: 1px solid rgba(0,240,255,0.2);
  border-radius: 6px;
}
.avatar {
  position: relative;
  width: 64px; height: 64px; flex-shrink: 0;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 28px; font-weight: 800; color: #fff;
  font-family: var(--font-tech);
  background: linear-gradient(135deg, rgba(0,240,255,0.5), rgba(0,180,42,0.3));
}
.avatar.lv-A { background: linear-gradient(135deg, #00B42A, rgba(0,180,42,0.4)); }
.avatar.lv-B { background: linear-gradient(135deg, #00F0FF, rgba(0,240,255,0.4)); }
.avatar.lv-C { background: linear-gradient(135deg, #FF7D00, rgba(255,125,0,0.4)); }
.avatar.lv-D { background: linear-gradient(135deg, #F53F3F, rgba(245,63,63,0.4)); box-shadow: 0 0 14px rgba(245,63,63,0.4); }
.avatar-ring {
  position: absolute; inset: -4px; border-radius: 50%;
  border: 2px dashed rgba(0,240,255,0.4);
  animation: ring-rot 12s linear infinite;
}
@keyframes ring-rot { to { transform: rotate(360deg); } }

.profile-meta { flex: 1; min-width: 0; }
.name-row { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; flex-wrap: wrap; }
.name { font-size: 18px; font-weight: 700; color: var(--text-primary); margin: 0; }
.role-tag, .level-tag {
  padding: 2px 9px; font-size: 11px; font-weight: 600;
  border-radius: 10px;
}
.role-tag.worker { background: rgba(0,240,255,0.12); color: var(--color-primary); border: 1px solid rgba(0,240,255,0.3); }
.role-tag.manager { background: rgba(139,92,246,0.12); color: #8B5CF6; border: 1px solid rgba(139,92,246,0.3); }
.level-tag.lv-A { background: rgba(0,180,42,0.12); color: var(--color-success); border: 1px solid rgba(0,180,42,0.3); }
.level-tag.lv-B { background: rgba(0,240,255,0.12); color: var(--color-primary); border: 1px solid rgba(0,240,255,0.3); }
.level-tag.lv-C { background: rgba(255,125,0,0.12); color: var(--color-warning); border: 1px solid rgba(255,125,0,0.3); }
.level-tag.lv-D { background: rgba(245,63,63,0.12); color: var(--color-danger); border: 1px solid rgba(245,63,63,0.3); }
.meta-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 12px; }
.meta-item { display: flex; justify-content: space-between; font-size: 12px; }
.meta-item label { color: var(--text-muted); }
.meta-item span { color: var(--text-secondary); }

/* 安全评分 */
.score-section {
  display: grid; grid-template-columns: 170px 1fr; gap: 16px; align-items: center;
  margin-bottom: 18px;
  padding: 14px;
  background: rgba(3,12,34,0.55);
  border: 1px dashed rgba(0,240,255,0.2);
  border-radius: 6px;
}
.score-ring-wrap { position: relative; width: 140px; height: 140px; margin: 0 auto; }
.score-ring { width: 100%; height: 100%; }
.ring-progress.animating { animation: ring-draw 1.8s ease-out; }
@keyframes ring-draw { from { stroke-dasharray: 0 326; } }
.score-center {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.score-number { font-size: 40px; font-weight: 800; line-height: 1; letter-spacing: 2px; }
.score-label { font-size: 11px; color: var(--text-muted); margin-top: 4px; letter-spacing: 1px; }

.score-dims { display: flex; flex-direction: column; gap: 10px; }
.dim-row {}
.dim-top { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 5px; }
.dim-name { color: var(--text-secondary); }
.dim-val { color: var(--text-primary); }
.dim-bar {
  height: 6px;
  background: rgba(0,240,255,0.08);
  border-radius: 3px;
  overflow: hidden;
}
.dim-fill {
  height: 100%; border-radius: 3px;
  transition: width 1.2s ease;
  box-shadow: 0 0 8px currentColor;
}

/* 通用 section 标题 */
.sec-title {
  display: flex; align-items: center; gap: 8px;
  font-size: 13px; font-weight: 700; color: var(--text-primary);
  margin: 16px 0 10px;
}
.sec-title.no-bar { font-size: 14px; margin-top: 0; }
.sec-bar {
  width: 4px; height: 14px; border-radius: 2px;
  background: linear-gradient(180deg, var(--color-primary), rgba(0,240,255,0.2));
}
.sec-bar.danger { background: linear-gradient(180deg, var(--color-danger), rgba(245,63,63,0.2)); }
.num-badge {
  width: 22px; height: 22px; border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), rgba(0,180,42,0.5));
  color: #fff;
  display: inline-flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; font-family: var(--font-tech);
  box-shadow: 0 0 8px rgba(0,240,255,0.3);
}

/* 危险标签 */
.danger-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.danger-tag {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 10px;
  font-size: 12px; font-weight: 600;
  border-radius: 14px;
  border: 1px solid;
}
.dt-dot { width: 6px; height: 6px; border-radius: 50%; }
.danger-tag.danger {
  background: rgba(245,63,63,0.12); color: var(--color-danger); border-color: rgba(245,63,63,0.35);
}
.danger-tag.danger .dt-dot { background: var(--color-danger); box-shadow: 0 0 6px var(--color-danger); animation: s-pulse 1.6s infinite; }
.danger-tag.warning {
  background: rgba(255,125,0,0.12); color: var(--color-warning); border-color: rgba(255,125,0,0.35);
}
.danger-tag.warning .dt-dot { background: var(--color-warning); box-shadow: 0 0 6px var(--color-warning); }
.danger-tag.good {
  background: rgba(0,180,42,0.12); color: var(--color-success); border-color: rgba(0,180,42,0.35);
}
.danger-tag.good .dt-dot { background: var(--color-success); box-shadow: 0 0 6px var(--color-success); }
.empty-tags { font-size: 12px; color: var(--text-muted); padding: 4px 0; }

/* AI 专家评语 */
.ai-comment {
  display: flex; gap: 12px; align-items: flex-start;
}
.ai-avatar {
  width: 40px; height: 40px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, rgba(139,92,246,0.4), rgba(0,240,255,0.3));
  border: 1px solid rgba(139,92,246,0.4);
  border-radius: 12px; font-size: 20px;
  filter: drop-shadow(0 0 6px rgba(139,92,246,0.4));
}
.ai-bubble {
  flex: 1;
  padding: 12px 14px;
  background: linear-gradient(135deg, rgba(3,12,34,0.95), rgba(6,20,48,0.85));
  border: 1px solid rgba(139,92,246,0.35);
  border-radius: 0 12px 12px 12px;
  position: relative;
}
.ai-bubble::before {
  content: ''; position: absolute; top: 14px; left: -8px;
  width: 0; height: 0;
  border-top: 8px solid transparent;
  border-right: 8px solid rgba(139,92,246,0.35);
  border-bottom: 8px solid transparent;
}
.ai-name { font-size: 12px; color: #8B5CF6; font-weight: 700; margin-bottom: 6px; }
.ai-text { font-size: 13px; color: var(--text-secondary); line-height: 1.7; }
.ai-time { margin-top: 8px; font-size: 11px; color: var(--text-muted); font-family: var(--font-tech); }

/* ========== 右侧报告卡片 ========== */
.report-card .card-body { padding-bottom: 14px; }

.report-hero {
  display: grid; grid-template-columns: 240px 1fr; gap: 16px;
  padding: 16px; margin-bottom: 16px;
  background: linear-gradient(135deg, rgba(0,240,255,0.1), rgba(0,180,42,0.06));
  border: 1px solid rgba(0,240,255,0.3);
  border-radius: 6px;
}
.hero-risk {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 10px;
  padding: 10px;
  border-right: 1px dashed rgba(0,240,255,0.2);
}
.risk-title { font-size: 12px; color: var(--text-secondary); }
.risk-badge {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 10px 20px;
  border-radius: 24px;
  font-size: 18px; font-weight: 800; letter-spacing: 1px;
  font-family: var(--font-tech);
}
.rb-dot { width: 10px; height: 10px; border-radius: 50%; animation: s-pulse 1.6s infinite; }
.risk-badge.risk-A { background: rgba(0,180,42,0.15); border: 2px solid var(--color-success); color: var(--color-success); box-shadow: 0 0 18px rgba(0,180,42,0.25); }
.risk-badge.risk-A .rb-dot { background: var(--color-success); box-shadow: 0 0 8px var(--color-success); }
.risk-badge.risk-B { background: rgba(0,240,255,0.15); border: 2px solid var(--color-primary); color: var(--color-primary); box-shadow: 0 0 18px rgba(0,240,255,0.25); }
.risk-badge.risk-B .rb-dot { background: var(--color-primary); box-shadow: 0 0 8px var(--color-primary); }
.risk-badge.risk-C { background: rgba(255,125,0,0.15); border: 2px solid var(--color-warning); color: var(--color-warning); box-shadow: 0 0 18px rgba(255,125,0,0.25); }
.risk-badge.risk-C .rb-dot { background: var(--color-warning); box-shadow: 0 0 8px var(--color-warning); }
.risk-badge.risk-D { background: rgba(245,63,63,0.15); border: 2px solid var(--color-danger); color: var(--color-danger); box-shadow: 0 0 22px rgba(245,63,63,0.3); }
.risk-badge.risk-D .rb-dot { background: var(--color-danger); box-shadow: 0 0 10px var(--color-danger); }

.hero-stats {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; align-items: center;
}
.hs-item {
  display: flex; flex-direction: column; gap: 5px;
  padding: 8px 10px;
  background: rgba(3,12,34,0.6);
  border-radius: 5px;
}
.hs-item label { font-size: 11px; color: var(--text-muted); }
.hs-item > span:not(label) { font-size: 13px; color: var(--text-primary); font-weight: 600; }
.hs-item .tech-font { color: var(--color-primary); letter-spacing: 0.5px; }

.fadeAnim { opacity: 0.4; filter: blur(0.4px); transition: all 0.4s ease; }

/* 报告分节 */
.report-section { margin-bottom: 22px; }
.report-section .sec-title { margin: 12px 0; }

/* 隐患集中点 */
.hotspots { display: flex; flex-direction: column; gap: 10px; }
.hotspot-item {
  display: flex; gap: 12px; align-items: flex-start;
  padding: 12px 14px;
  background: rgba(3,12,34,0.6);
  border-radius: 6px;
  border-left: 4px solid;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.hotspot-item:hover { transform: translateX(3px); box-shadow: -4px 0 14px rgba(0,0,0,0.25); }
.hotspot-item.lv-D { border-color: var(--color-danger); background: rgba(245,63,63,0.07); }
.hotspot-item.lv-C { border-color: var(--color-warning); background: rgba(255,125,0,0.07); }
.hotspot-item.lv-B { border-color: var(--color-primary); background: rgba(0,240,255,0.06); }
.hotspot-item.lv-A { border-color: var(--color-success); background: rgba(0,180,42,0.06); }
.hs-idx {
  width: 28px; height: 28px; flex-shrink: 0;
  border-radius: 6px;
  background: rgba(0,240,255,0.15);
  color: var(--color-primary);
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 800;
}
.hs-body { flex: 1; }
.hs-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.hs-name { font-size: 13px; font-weight: 700; color: var(--text-primary); }
.hs-level {
  padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 700;
  background: rgba(245,63,63,0.12); color: var(--color-danger); border: 1px solid rgba(245,63,63,0.3);
}
.hotspot-item.lv-C .hs-level { background: rgba(255,125,0,0.12); color: var(--color-warning); border-color: rgba(255,125,0,0.3); }
.hotspot-item.lv-B .hs-level { background: rgba(0,240,255,0.12); color: var(--color-primary); border-color: rgba(0,240,255,0.3); }
.hs-desc { font-size: 12px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 6px; }
.hs-meta { display: flex; gap: 14px; font-size: 11px; color: var(--text-muted); }
.hs-meta b { color: var(--color-primary); font-weight: 700; font-family: var(--font-tech); }

/* 处置效率 */
.resp-wrap {
  display: grid; grid-template-columns: 1fr 240px; gap: 16px;
  padding: 14px;
  background: rgba(3,12,34,0.55);
  border-radius: 6px;
}
.resp-stats { display: flex; flex-direction: column; gap: 12px; justify-content: center; }
.resp-row {
  display: grid; grid-template-columns: 96px 1fr 72px; gap: 10px; align-items: center;
  font-size: 12px;
}
.resp-row label { color: var(--text-secondary); }
.resp-bar {
  height: 8px; border-radius: 4px; background: rgba(0,240,255,0.08); overflow: hidden;
}
.resp-fill {
  height: 100%; border-radius: 4px;
  transition: width 1.2s ease;
  box-shadow: 0 0 10px currentColor;
}
.resp-fill.r1 { width: 0; background: #00F0FF; color: #00F0FF; }
.resp-fill.r2 { background: #00B42A; color: #00B42A; }
.resp-fill.r3 { background: #FF7D00; color: #FF7D00; }
.resp-fill.r4 { background: #F53F3F; color: #F53F3F; }
.resp-row > span:last-child { text-align: right; color: var(--text-primary); font-weight: 700; }
.resp-highlights { display: flex; flex-direction: column; gap: 10px; }
.hl-item {
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center;
}
.hl-icon { font-size: 24px; margin-bottom: 4px; }
.hl-title { font-size: 11px; color: var(--text-muted); }
.hl-val { font-size: 14px; font-weight: 700; margin: 2px 0; }
.hl-desc { font-size: 11px; color: var(--text-secondary); }
.hl-item.good { background: rgba(0,180,42,0.08); border-color: rgba(0,180,42,0.3); color: var(--color-success); }
.hl-item.bad { background: rgba(245,63,63,0.08); border-color: rgba(245,63,63,0.3); color: var(--color-danger); }
.hl-item.good .hl-val { color: var(--color-success); }
.hl-item.bad .hl-val { color: var(--color-danger); }

/* 整改建议 */
.recommendations { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }
.rec-item {
  display: grid; grid-template-columns: 60px 1fr; gap: 12px;
  padding: 12px 14px;
  background: rgba(3,12,34,0.6);
  border: 1px solid rgba(0,240,255,0.2);
  border-radius: 6px;
}
.rec-prio {
  display: flex; align-items: center; justify-content: center;
  padding: 4px 0; border-radius: 4px;
  font-size: 11px; font-weight: 700;
  height: fit-content;
  align-self: center;
}
.rec-prio.priority-3 { background: rgba(245,63,63,0.15); color: var(--color-danger); border: 1px solid rgba(245,63,63,0.4); }
.rec-prio.priority-2 { background: rgba(255,125,0,0.15); color: var(--color-warning); border: 1px solid rgba(255,125,0,0.4); }
.rec-prio.priority-1 { background: rgba(0,240,255,0.15); color: var(--color-primary); border: 1px solid rgba(0,240,255,0.4); }
.rec-prio.priority-0 { background: rgba(0,180,42,0.15); color: var(--color-success); border: 1px solid rgba(0,180,42,0.4); }
.rec-title { font-size: 14px; font-weight: 700; color: var(--text-primary); margin-bottom: 5px; }
.rec-desc { font-size: 12px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 7px; }
.rec-meta {
  display: flex; gap: 16px; flex-wrap: wrap;
  font-size: 11px; color: var(--text-muted);
}
.rec-meta > span { display: inline-flex; align-items: center; gap: 4px; }

.report-footer {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 14px; margin-top: 8px;
  border-top: 1px dashed rgba(0,240,255,0.2);
}
.footer-left { font-size: 11px; color: var(--text-muted); }
.footer-right { display: flex; gap: 8px; }

@media (max-width: 1500px) {
  .kpi-section { grid-template-columns: repeat(2, 1fr); }
  .ai-body { grid-template-columns: 380px 1fr; }
  .score-section { grid-template-columns: 140px 1fr; }
  .report-hero { grid-template-columns: 1fr; }
  .hero-risk { border-right: none; border-bottom: 1px dashed rgba(0,240,255,0.2); padding-bottom: 12px; }
  .resp-wrap { grid-template-columns: 1fr; }
}
</style>

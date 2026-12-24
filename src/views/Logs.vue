<template>
  <div class="logs-page">
    <!-- ===== 头部 ===== -->
    <header class="page-head">
      <div class="head-left">
        <div class="head-crumbs">
          <span class="crumb">HOME</span>
          <span class="crumb-sep">/</span>
          <span class="crumb active">工程日志</span>
        </div>
        <h1 class="page-title tech-font">
          <span class="title-bar"></span><span class="title-icon">📋</span>
          工程违规日志中心
        </h1>
        <p class="head-sub">ENGINEERING LOGS · 安全带违规 &amp; 危险区域闯入 全量日志与闭环处置管理</p>
      </div>
      <div class="head-right">
        <el-button type="primary" size="large" @click="handleExport('both')" class="export-btn">
          <el-icon><Download /></el-icon>
          导出日志报表
        </el-button>
      </div>
    </header>

    <!-- ===== KPI 卡片条（根据 Tab 动态切换显示的数据源） ===== -->
    <section class="kpi-bar">
      <div class="kpi-card kpi-primary">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">日志总量</div>
          <div class="kpi-value tech-font">{{ curStats.total }}</div>
          <div class="kpi-sub">今日新增 {{ curStats.today }} 条</div>
        </div>
      </div>
      <div class="kpi-card kpi-danger">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M12 9v4M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="m10.29 3.86-8.06 14a2 2 0 0 0 1.72 3h16.1a2 2 0 0 0 1.72-3l-8.06-14a2 2 0 0 0-3.42 0Z" stroke="currentColor" stroke-width="1.6"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">待处置</div>
          <div class="kpi-value tech-font danger-pulse">{{ curStats.pending }}</div>
          <div class="kpi-sub">需人工介入闭环</div>
        </div>
      </div>
      <div class="kpi-card kpi-warning">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M12 2 3 7v6c0 5 3.8 9.3 9 10 5.2-.7 9-5 9-10V7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">高危记录</div>
          <div class="kpi-value tech-font">{{ curStats.critical }}</div>
          <div class="kpi-sub">严重 / 极高风险</div>
        </div>
      </div>
      <div class="kpi-card kpi-success">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M3 3v18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="m7 15 4-4 4 4 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">处置闭环率</div>
          <div class="kpi-value tech-font">{{ curStats.rate }}<span class="unit">%</span></div>
          <div class="kpi-sub">已闭环 / 总量</div>
          <div class="kpi-bar-mini"><div class="kpi-bar-fill" :style="{ width: curStats.rate + '%' }"></div></div>
        </div>
      </div>
      <div class="kpi-card kpi-info2">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" stroke-width="2"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">当前视图</div>
          <div class="kpi-value tech-font small-view">{{ activeTab === 'belt' ? '安全带违规' : '区域闯入' }}</div>
          <div class="kpi-sub">
            {{ activeTab === 'belt' ? 'AI视频识别 + 传感器' : 'UWB定位 + 电子围栏' }}
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 主体：Tabs + 筛选 + 表格 ===== -->
    <section class="body-wrap tech-card">
      <el-tabs v-model="activeTab" class="logs-tabs">
        <!-- ============ Tab 1: 安全带违规 ============ -->
        <el-tab-pane name="belt">
          <template #label>
            <span class="tab-label">
              <span class="tab-ico">🦺</span>
              安全带佩戴不合格违规记录
              <el-badge :value="ls.beltStats.pending" :hidden="!ls.beltStats.pending" class="tab-badge" type="danger" />
            </span>
          </template>

          <div class="filter-bar">
            <div class="filter-group">
              <div class="filter-item">
                <label>时间范围</label>
                <el-date-picker
                  v-model="ls.dateRange"
                  type="daterange"
                  range-separator="→"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  value-format="YYYY-MM-DD"
                  size="default"
                  style="width:300px"
                  clearable
                />
              </div>
              <div class="filter-item">
                <label>人员姓名 / 工号</label>
                <el-input
                  v-model="ls.searchName"
                  placeholder="输入姓名或工号，如：人员01 / EMP-2026001"
                  clearable
                  size="default"
                  style="width:260px"
                >
                  <template #prefix><el-icon><Search /></el-icon></template>
                </el-input>
              </div>
              <div class="filter-item">
                <label>处置状态</label>
                <el-select v-model="ls.filterStatus" placeholder="全部" clearable size="default" style="width:160px">
                  <el-option label="未处置" value="pending" />
                  <el-option label="已警报提醒" value="alarmed" />
                  <el-option label="人工处置" value="manual" />
                  <el-option label="已忽略" value="ignored" />
                  <el-option label="复核通过" value="reviewed" />
                </el-select>
              </div>
              <div class="filter-item">
                <label>严重程度</label>
                <el-select v-model="ls.filterSeverity" placeholder="全部" clearable size="default" style="width:140px">
                  <el-option label="低" value="low" />
                  <el-option label="中" value="medium" />
                  <el-option label="高" value="high" />
                  <el-option label="极高" value="critical" />
                </el-select>
              </div>
            </div>
            <div class="filter-actions">
              <el-button size="default" @click="ls.resetFilters()"><el-icon><RefreshRight /></el-icon>重置</el-button>
              <el-button size="default" type="warning" @click="handleExport('belt')"><el-icon><Download /></el-icon>导出本类</el-button>
            </div>
          </div>

          <!-- 安全带违规表格 -->
          <el-table :data="ls.filteredBeltLogs" stripe class="logs-table" height="440" style="width:100%" @row-click="handleRowPreview">
            <el-table-column label="时间戳" prop="time" width="170" fixed="left">
              <template #default="{ row }">
                <span class="time-col">
                  <span class="time-date">{{ row.time.split(' ')[0] }}</span>
                  <span class="time-clock tech-font mono">{{ row.time.split(' ')[1] }}</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="人员信息" width="160">
              <template #default="{ row }">
                <div class="person-cell">
                  <div class="mini-avatar" :class="severityClass(row.severity)">{{ row.name.charAt(0) }}</div>
                  <div class="p-info">
                    <div class="p-name">{{ row.name }}</div>
                    <div class="p-id tech-font mono">{{ row.employeeId }}</div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="关联设备ID" prop="deviceId" width="110">
              <template #default="{ row }"><span class="tech-font mono id-text primary">{{ row.deviceId }}</span></template>
            </el-table-column>
            <el-table-column label="违规地点 / 区域" min-width="200" show-overflow-tooltip>
              <template #default="{ row }">
                <div class="loc-wrap">
                  <div class="loc-main">📍 {{ row.location }}</div>
                  <div class="loc-sub">🔲 {{ row.zone }}</div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="严重等级" width="100" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="ls.getSeverityMeta(row.severity).type" effect="dark">
                  <span v-if="ls.getSeverityMeta(row.severity).pulse" class="sev-dot pulse"></span>
                  {{ ls.getSeverityMeta(row.severity).text }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="区域示意" width="90" align="center">
              <template #default="{ row }">
                <div class="capture-wrap" @click.stop="previewImage(row)">
                  <el-image
                    :src="row.image"
                    fit="cover"
                    class="capture-thumb"
                    :preview-src-list="[row.image]"
                    :initial-index="0"
                    preview-teleported
                  >
                    <template #error>
                      <div class="capture-fallback">
                        <el-icon :size="16"><Picture /></el-icon>
                      </div>
                    </template>
                  </el-image>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="处置状态" width="120" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="ls.getStatusMeta(row.status).type" effect="dark">
                  <span v-if="ls.getStatusMeta(row.status).dot" class="stat-dot blink"></span>
                  {{ ls.getStatusMeta(row.status).text }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="处置详情" min-width="220" show-overflow-tooltip>
              <template #default="{ row }">
                <div v-if="row.disposalAt" class="dispose-info">
                  <div class="dispose-remark">💬 {{ row.disposalRemark || '(无备注)' }}</div>
                  <div class="dispose-meta">👤 {{ row.disposalBy }} · <span class="tech-font mono">{{ row.disposalAt }}</span></div>
                </div>
                <el-tag v-else size="small" type="danger" effect="plain" class="pending-tag">
                  <span class="stat-dot blink"></span>待闭环
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" fixed="right" align="center">
              <template #default="{ row }">
                <el-button size="small" type="primary" @click="handleDispose(row, 'belt')">
                  <el-icon><EditPen /></el-icon>处置
                </el-button>
                <el-button size="small" type="warning" plain @click.stop="previewImage(row)">
                  <el-icon><ZoomIn /></el-icon>查看
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- ============ Tab 2: 危险区域闯入 ============ -->
        <el-tab-pane name="intrusion">
          <template #label>
            <span class="tab-label">
              <span class="tab-ico">🚧</span>
              危险区域闯入违规记录
              <el-badge :value="ls.intrusionStats.pending" :hidden="!ls.intrusionStats.pending" class="tab-badge" type="danger" />
            </span>
          </template>

          <div class="filter-bar">
            <div class="filter-group">
              <div class="filter-item">
                <label>时间范围</label>
                <el-date-picker
                  v-model="ls.dateRange"
                  type="daterange"
                  range-separator="→"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  value-format="YYYY-MM-DD"
                  size="default"
                  style="width:300px"
                  clearable
                />
              </div>
              <div class="filter-item">
                <label>人员姓名 / 工号</label>
                <el-input
                  v-model="ls.searchName"
                  placeholder="输入姓名或工号"
                  clearable
                  size="default"
                  style="width:260px"
                >
                  <template #prefix><el-icon><Search /></el-icon></template>
                </el-input>
              </div>
              <div class="filter-item">
                <label>处置状态</label>
                <el-select v-model="ls.filterStatus" placeholder="全部" clearable size="default" style="width:160px">
                  <el-option label="未处置" value="pending" />
                  <el-option label="已警报提醒" value="alarmed" />
                  <el-option label="人工处置" value="manual" />
                  <el-option label="已忽略" value="ignored" />
                  <el-option label="复核通过" value="reviewed" />
                </el-select>
              </div>
              <div class="filter-item">
                <label>严重程度</label>
                <el-select v-model="ls.filterSeverity" placeholder="全部" clearable size="default" style="width:140px">
                  <el-option label="低" value="low" />
                  <el-option label="中" value="medium" />
                  <el-option label="高" value="high" />
                  <el-option label="极高" value="critical" />
                </el-select>
              </div>
            </div>
            <div class="filter-actions">
              <el-button size="default" @click="ls.resetFilters()"><el-icon><RefreshRight /></el-icon>重置</el-button>
              <el-button size="default" type="warning" @click="handleExport('intrusion')"><el-icon><Download /></el-icon>导出本类</el-button>
            </div>
          </div>

          <!-- 危险区域闯入表格 -->
          <el-table :data="ls.filteredIntrusionLogs" stripe class="logs-table" height="440" style="width:100%">
            <el-table-column label="时间戳" prop="time" width="170" fixed="left">
              <template #default="{ row }">
                <span class="time-col">
                  <span class="time-date">{{ row.time.split(' ')[0] }}</span>
                  <span class="time-clock tech-font mono">{{ row.time.split(' ')[1] }}</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="人员信息" width="160">
              <template #default="{ row }">
                <div class="person-cell">
                  <div class="mini-avatar" :class="severityClass(row.severity)">{{ row.name.charAt(0) }}</div>
                  <div class="p-info">
                    <div class="p-name">{{ row.name }}</div>
                    <div class="p-id tech-font mono">{{ row.employeeId }}</div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="关联设备ID" prop="deviceId" width="110">
              <template #default="{ row }"><span class="tech-font mono id-text primary">{{ row.deviceId }}</span></template>
            </el-table-column>
            <el-table-column label="危险区域" width="150">
              <template #default="{ row }">
                <div class="zone-cell">
                  <el-tag size="small" :type="zoneLevelTag(row.zoneLevel)" effect="dark">
                    {{ zoneLevelText(row.zoneLevel) }}
                  </el-tag>
                  <span class="zone-name">{{ row.zone }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="闯入位置" min-width="200" show-overflow-tooltip>
              <template #default="{ row }">
                <div class="loc-wrap">
                  <div class="loc-main">📍 {{ row.location }}</div>
                  <div class="loc-sub breach-detect">⚠️ 电子围栏触发</div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="严重等级" width="100" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="ls.getSeverityMeta(row.severity).type" effect="dark">
                  <span v-if="ls.getSeverityMeta(row.severity).pulse" class="sev-dot pulse"></span>
                  {{ ls.getSeverityMeta(row.severity).text }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="区域示意" width="90" align="center">
              <template #default="{ row }">
                <div class="capture-wrap" @click.stop="previewImage(row)">
                  <el-image
                    :src="row.image"
                    fit="cover"
                    class="capture-thumb"
                    :preview-src-list="[row.image]"
                    preview-teleported
                  >
                    <template #error>
                      <div class="capture-fallback"><el-icon :size="16"><Picture /></el-icon></div>
                    </template>
                  </el-image>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="处置状态" width="120" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="ls.getStatusMeta(row.status).type" effect="dark">
                  <span v-if="ls.getStatusMeta(row.status).dot" class="stat-dot blink"></span>
                  {{ ls.getStatusMeta(row.status).text }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="处置详情" min-width="220" show-overflow-tooltip>
              <template #default="{ row }">
                <div v-if="row.disposalAt" class="dispose-info">
                  <div class="dispose-remark">💬 {{ row.disposalRemark || '(无备注)' }}</div>
                  <div class="dispose-meta">👤 {{ row.disposalBy }} · <span class="tech-font mono">{{ row.disposalAt }}</span></div>
                </div>
                <el-tag v-else size="small" type="danger" effect="plain" class="pending-tag">
                  <span class="stat-dot blink"></span>待闭环
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" fixed="right" align="center">
              <template #default="{ row }">
                <el-button size="small" type="primary" @click="handleDispose(row, 'intrusion')">
                  <el-icon><EditPen /></el-icon>处置
                </el-button>
                <el-button size="small" type="warning" plain @click.stop="previewImage(row)">
                  <el-icon><ZoomIn /></el-icon>查看
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </section>

    <!-- ===== 处置闭环 弹窗 ===== -->
    <el-dialog v-model="disposeDialogVisible" width="620px" :close-on-click-modal="false">
      <template #header>
        <div class="dlg-head">
          <div class="dlg-title">🔒 违规记录闭环处置</div>
          <div class="dlg-sub tech-font">LOG #{{ String(currentLog?.id || '').padStart(4,'0') }} · {{ activeTab === 'belt' ? '安全带违规' : '区域闯入' }}</div>
        </div>
      </template>

      <div v-if="currentLog" class="dispose-summary">
        <div class="sum-row">
          <div class="sum-item half">
            <label>违规人员</label>
            <div class="sum-val bold">{{ currentLog.name }} <span class="tech-font mono muted">({{ currentLog.employeeId }})</span></div>
          </div>
          <div class="sum-item half">
            <label>关联设备</label>
            <div class="sum-val primary tech-font mono">{{ currentLog.deviceId }}</div>
          </div>
        </div>
        <div class="sum-row">
          <div class="sum-item half">
            <label>发生时间</label>
            <div class="sum-val tech-font mono">{{ currentLog.time }}</div>
          </div>
          <div class="sum-item half">
            <label>严重程度</label>
            <div class="sum-val">
              <el-tag size="small" :type="ls.getSeverityMeta(currentLog.severity).type" effect="dark">
                {{ ls.getSeverityMeta(currentLog.severity).text }}
              </el-tag>
            </div>
          </div>
        </div>
        <div class="sum-row">
          <div class="sum-item full">
            <label>{{ activeTab === 'belt' ? '违规地点' : '危险区域' }}</label>
            <div class="sum-val">{{ activeTab === 'belt' ? currentLog.location : (currentLog.zone + ' — ' + currentLog.location) }}</div>
          </div>
        </div>
      </div>

      <el-form :model="disposeForm" :rules="disposeRules" ref="disposeFormRef" label-width="110px" style="margin-top: 18px;">
        <el-form-item label="处置方式" prop="status">
          <el-radio-group v-model="disposeForm.status" class="radio-row">
            <el-radio-button value="alarmed">🔔 已警报提醒</el-radio-button>
            <el-radio-button value="manual">🧑‍🚒 人工处置</el-radio-button>
            <el-radio-button value="ignored">🙅 已忽略</el-radio-button>
            <el-radio-button value="reviewed">✅ 复核通过</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="处置人员" prop="by">
          <el-input v-model="disposeForm.by" placeholder="请输入处置人姓名（如：张工-安全员）" />
        </el-form-item>
        <el-form-item label="处置备注" prop="remark">
          <el-input v-model="disposeForm.remark" type="textarea" :rows="4" placeholder="请详细描述处置经过、现场情况、整改措施等闭环信息..." maxlength="500" show-word-limit />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="disposeDialogVisible = false">取消</el-button>
        <el-button type="primary" size="default" @click="submitDispose">
          <el-icon><Check /></el-icon>确认提交闭环
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onBeforeUnmount } from 'vue'
import { ElMessage } from 'element-plus'
import { Download, Search, RefreshRight, EditPen, ZoomIn, Check, Picture } from '@element-plus/icons-vue'
import { useLogsStore, DISPOSE_STATUS } from '@/stores/useLogsStore'

const ls = useLogsStore()

const activeTab = ref('belt')
const curStats = computed(() => activeTab.value === 'belt' ? ls.beltStats : ls.intrusionStats)

// ========== 辅助函数 ==========
const zoneLevelTag = (l) => l === 'high' ? 'danger' : l === 'medium' ? 'warning' : 'info'
const zoneLevelText = (l) => l === 'high' ? '高危区' : l === 'medium' ? '中危区' : '低危区'
const severityClass = (s) => s === 'critical' ? 'crit' : s === 'high' ? 'danger' : s === 'medium' ? 'warn' : 'info'

// ========== 导出 ==========
const handleExport = (type) => {
  try {
    ls.exportLogs(type)
    ElMessage.success({
      message: type === 'both' ? '📤 全部日志报表导出成功' : `📤 ${type === 'belt' ? '安全带违规' : '区域闯入'}日志导出成功`,
      duration: 2500
    })
  } catch (e) {
    ElMessage.error('导出失败：' + e.message)
  }
}

// ========== 图片预览 ==========
const previewImage = (row) => {
  // el-image 已支持 preview-teleported，点击缩略图即可放大
  if (row.image) {
    const w = window.open('', '_blank', 'width=960,height=720')
    if (w) {
      w.document.write(`<title>区域示意 - ${row.name}</title><body style="margin:0;background:#020817;display:flex;align-items:center;justify-content:center;height:100vh;"><img src="${row.image}" style="max-width:95vw;max-height:95vh;border-radius:8px;box-shadow:0 0 40px rgba(0,240,255,0.25);border:1px solid rgba(0,240,255,0.3);"/></body>`)
    }
  }
}
const handleRowPreview = (row) => previewImage(row)

// ========== 处置弹窗 ==========
const disposeDialogVisible = ref(false)
const currentLog = ref(null)
const disposeFormRef = ref(null)
const disposeForm = reactive({
  status: DISPOSE_STATUS.MANUAL,
  by: '',
  remark: ''
})
const disposeRules = {
  status: [{ required: true, message: '请选择处置方式', trigger: 'change' }],
  by: [{ required: true, message: '请输入处置人员', trigger: 'blur' }],
  remark: [{ required: true, message: '请填写处置备注', trigger: 'blur' }]
}

const handleDispose = (row, tabType) => {
  currentLog.value = { ...row, _tab: tabType }
  disposeForm.status = row.status === DISPOSE_STATUS.PENDING ? DISPOSE_STATUS.MANUAL : row.status
  disposeForm.by = ''
  disposeForm.remark = ''
  disposeDialogVisible.value = true
  setTimeout(() => disposeFormRef.value?.clearValidate?.(), 50)
}

const submitDispose = () => {
  disposeFormRef.value?.validate((ok) => {
    if (!ok) return
    const ok2 = ls.updateLogStatus(
      currentLog.value.id,
      disposeForm.status,
      { by: disposeForm.by, remark: disposeForm.remark },
      currentLog.value._tab || activeTab.value
    )
    if (ok2) {
      ElMessage.success('✅ 违规记录已成功闭环处置')
      disposeDialogVisible.value = false
    } else {
      ElMessage.error('处置失败：未找到该日志记录')
    }
  })
}

// ========== 暴露给 VoiceAgent 的 Tab 切换（通过 window event） ==========
const __setTab = (t) => {
  if (t === 'belt' || t === 'intrusion') activeTab.value = t
}
// 绑定到 store 中 setFilterParams 的 logTab 使用
const __listenFilter = () => {}
onBeforeUnmount(__listenFilter)

// 暴露到 window 供语音 Agent 直接操作
if (typeof window !== 'undefined') {
  window.__VA_LOGS_UI__ = { setTab: __setTab, handleExport, getActiveTab: () => activeTab.value }
}
</script>

<style scoped>
.logs-page {
  min-height: 100%;
  padding: 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 头部 */
.page-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-bottom: 4px;
  border-bottom: 1px solid rgba(0, 240, 255, 0.15);
}
.head-crumbs { font-size: 12px; color: var(--text-muted); margin-bottom: 6px; letter-spacing: 1px; }
.crumb-sep { margin: 0 6px; opacity: 0.5; }
.crumb.active { color: var(--color-primary); }
.page-title {
  font-size: 26px; font-weight: 700; color: #fff;
  display: flex; align-items: center; gap: 10px;
  letter-spacing: 1px; margin: 0;
}
.title-bar {
  width: 4px; height: 22px;
  background: linear-gradient(180deg, #00F0FF, #7A95FF);
  border-radius: 2px;
  box-shadow: 0 0 8px #00F0FF;
}
.title-icon { font-size: 22px; }
.head-sub { margin: 6px 0 10px; font-size: 12px; color: var(--text-muted); letter-spacing: 2px; }

.export-btn {
  padding: 12px 22px;
  font-size: 14px;
  letter-spacing: 0.5px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

/* KPI 卡 */
.kpi-bar { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.kpi-card {
  position: relative;
  padding: 16px 18px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(6, 20, 48, 0.85), rgba(10, 28, 62, 0.7));
  border: 1px solid rgba(0, 240, 255, 0.25);
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.1), inset 0 0 20px rgba(0, 240, 255, 0.04);
  display: flex; align-items: center; gap: 14px;
  overflow: hidden; backdrop-filter: blur(8px);
  transition: all 0.3s ease;
}
.kpi-card:hover { transform: translateY(-3px); box-shadow: 0 0 25px rgba(0, 240, 255, 0.2); }
.kpi-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, var(--accent-color, #00F0FF), transparent);
}
.kpi-primary { --accent-color: #00F0FF; }
.kpi-success { --accent-color: #00B42A; }
.kpi-danger  { --accent-color: #F53F3F; }
.kpi-warning { --accent-color: #FF7D00; }
.kpi-info2   { --accent-color: #7A95FF; }

.kpi-icon {
  width: 48px; height: 48px; flex-shrink: 0; border-radius: 10px;
  background: color-mix(in srgb, var(--accent-color, #00F0FF) 15%, transparent);
  color: var(--accent-color, #00F0FF);
  display: flex; align-items: center; justify-content: center;
  border: 1px solid color-mix(in srgb, var(--accent-color, #00F0FF) 35%, transparent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent-color, #00F0FF) 25%, transparent);
}
.kpi-icon svg { width: 24px; height: 24px; }
.kpi-info { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.kpi-label { font-size: 12px; color: var(--text-muted); letter-spacing: 0.5px; }
.kpi-value { font-size: 28px; font-weight: 700; color: #fff; line-height: 1.1; letter-spacing: 1px; }
.kpi-value .unit { font-size: 16px; opacity: 0.7; margin-left: 2px; }
.kpi-value.small-view { font-size: 18px; letter-spacing: 0; }
.kpi-sub { font-size: 11px; color: var(--text-secondary); opacity: 0.75; }
.kpi-bar-mini {
  margin-top: 6px; height: 4px; width: 100%;
  background: rgba(0, 240, 255, 0.1);
  border-radius: 999px; overflow: hidden;
}
.kpi-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #00B42A, #00F0FF);
  border-radius: 999px;
  box-shadow: 0 0 6px #00F0FF;
  transition: width 0.6s ease;
}
.danger-pulse { animation: dangerPulse 1.2s ease-in-out infinite; color: #F53F3F !important; text-shadow: 0 0 8px rgba(245, 63, 63, 0.5); }
@keyframes dangerPulse { 0%,100%{opacity:1;} 50%{opacity:0.55;} }

/* Tabs */
.body-wrap { padding: 0; overflow: hidden; }
.logs-tabs { padding: 0; }
.logs-tabs :deep(.el-tabs__header) {
  padding: 14px 24px 0; margin: 0;
  background: linear-gradient(90deg, rgba(0, 240, 255, 0.06), transparent 60%);
}
.logs-tabs :deep(.el-tabs__nav-wrap::after) { left: 24px; right: 24px; width: auto; }
.logs-tabs :deep(.el-tabs__content) { padding: 18px 24px 24px; }
.logs-tabs :deep(.el-tabs__item) {
  padding: 0 22px; font-size: 14px; font-weight: 600;
  height: 40px; line-height: 40px;
}
.logs-tabs :deep(.el-tabs__item.is-active) { font-size: 15px; }
.tab-label {
  display: inline-flex; align-items: center; gap: 8px;
}
.tab-ico { font-size: 16px; }
.tab-badge { margin-left: 2px; }

/* 筛选栏 */
.filter-bar {
  display: flex; justify-content: space-between; align-items: flex-end;
  gap: 16px; flex-wrap: wrap;
  padding: 16px 18px;
  background: linear-gradient(135deg, rgba(0, 240, 255, 0.04), rgba(10, 25, 56, 0.4));
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 10px;
  margin-bottom: 18px;
}
.filter-group { display: flex; gap: 16px; flex-wrap: wrap; align-items: flex-end; }
.filter-item { display: flex; flex-direction: column; gap: 6px; }
.filter-item label { font-size: 12px; color: var(--text-muted); letter-spacing: 0.5px; margin-left: 2px; }
.filter-actions { display: flex; gap: 10px; }

/* 表格 */
.logs-table { background: transparent; }
.tech-font.mono { font-family: 'Consolas', 'Monaco', monospace; }
.id-text { font-size: 12px; }
.id-text.primary { color: var(--color-primary); }

.time-col { display: flex; flex-direction: column; gap: 2px; }
.time-date { font-size: 11px; color: var(--text-secondary); }
.time-clock { font-size: 13px; color: #fff; }

.person-cell { display: flex; align-items: center; gap: 10px; }
.mini-avatar {
  width: 32px; height: 32px; border-radius: 50%;
  background: linear-gradient(135deg, #00F0FF, #7A95FF);
  color: #020817; font-weight: 700; font-size: 12px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  border: 1px solid rgba(0, 240, 255, 0.5);
}
.mini-avatar.danger { background: linear-gradient(135deg, #F53F3F, #FF7D00); color: #fff; border-color: rgba(245, 63, 63, 0.6); }
.mini-avatar.crit   { background: linear-gradient(135deg, #F53F3F, #9E1F1F); color: #fff; border-color: #F53F3F; animation: shake 0.6s ease-in-out infinite; }
.mini-avatar.warn   { background: linear-gradient(135deg, #FF7D00, #FFB300); color: #020817; border-color: rgba(255, 125, 0, 0.6); }
.mini-avatar.info   { background: linear-gradient(135deg, #7A95FF, #4E6EF2); color: #fff; }
@keyframes shake {
  0%,100%{transform:translateX(0);}
  25%{transform:translateX(-1.5px) rotate(-1deg);}
  75%{transform:translateX(1.5px) rotate(1deg);}
}
.p-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.p-name { font-size: 13px; color: #fff; font-weight: 500; }
.p-id { font-size: 11px; color: var(--text-secondary); }

.loc-wrap { display: flex; flex-direction: column; gap: 3px; }
.loc-main { font-size: 13px; color: #fff; }
.loc-sub { font-size: 11px; color: var(--text-secondary); }
.loc-sub.breach-detect { color: #FF7D00; font-weight: 500; }

.zone-cell { display: flex; flex-direction: column; gap: 5px; }
.zone-name { font-size: 13px; color: #fff; font-weight: 500; }

/* 抓拍 */
.capture-wrap {
  display: inline-block;
  cursor: zoom-in;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(0, 240, 255, 0.3);
  transition: all 0.3s ease;
}
.capture-wrap:hover {
  border-color: #00F0FF;
  box-shadow: 0 0 12px rgba(0, 240, 255, 0.4);
  transform: scale(1.05);
}
.capture-thumb { width: 56px; height: 56px; display: block; }
.capture-fallback {
  width: 56px; height: 56px;
  background: rgba(0, 240, 255, 0.08);
  color: var(--color-primary);
  display: flex; align-items: center; justify-content: center;
}

/* 状态点 */
.stat-dot {
  display: inline-block; width: 6px; height: 6px; border-radius: 50%;
  background: #F53F3F;
  box-shadow: 0 0 4px #F53F3F;
  margin-right: 5px;
  vertical-align: middle;
}
.stat-dot.blink { animation: blink 1s ease-in-out infinite; }
.sev-dot {
  display: inline-block; width: 6px; height: 6px; border-radius: 50%;
  background: #F53F3F;
  margin-right: 4px;
  vertical-align: middle;
}
.sev-dot.pulse { animation: blink 0.6s ease-in-out infinite; box-shadow: 0 0 6px #F53F3F; }
@keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0.35;} }

.pending-tag { display: inline-flex; align-items: center; }

.dispose-info { display: flex; flex-direction: column; gap: 3px; }
.dispose-remark { font-size: 12px; color: #fff; line-height: 1.4; }
.dispose-meta { font-size: 11px; color: var(--text-secondary); }

/* 处置弹窗 */
.dlg-head { display: flex; flex-direction: column; gap: 4px; }
.dlg-title { font-size: 17px; font-weight: 700; color: #fff; letter-spacing: 0.5px; }
.dlg-sub { font-size: 12px; color: var(--color-primary); letter-spacing: 1px; }

.dispose-summary {
  padding: 14px 16px;
  background: linear-gradient(135deg, rgba(0, 240, 255, 0.05), rgba(10, 25, 56, 0.6));
  border: 1px dashed rgba(0, 240, 255, 0.25);
  border-radius: 8px;
  display: flex; flex-direction: column; gap: 12px;
}
.sum-row { display: flex; gap: 20px; }
.sum-item { display: flex; flex-direction: column; gap: 4px; }
.sum-item.half { flex: 1; }
.sum-item.full { flex: 1; width: 100%; }
.sum-item label {
  font-size: 11px; color: var(--text-muted);
  letter-spacing: 0.5px; text-transform: uppercase;
}
.sum-val { font-size: 14px; color: #fff; }
.sum-val.bold { font-weight: 600; }
.sum-val.primary { color: var(--color-primary); }
.sum-val .muted { color: var(--text-secondary); font-weight: 400; font-size: 12px; }

.radio-row { display: flex; gap: 0; flex-wrap: wrap; }
.radio-row :deep(.el-radio-button__inner) {
  background: #0A1938 !important;
  color: #A6ADC8 !important;
  border-color: #1E3A6E !important;
  border-right: 1px solid #1E3A6E !important;
  font-weight: 500;
}
.radio-row :deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
  background: linear-gradient(135deg, #00C8E6, #00F0FF) !important;
  color: #020817 !important;
  border-color: #00F0FF !important;
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.3) !important;
  font-weight: 700;
}
.radio-row :deep(.el-radio-button:first-child .el-radio-button__inner) { border-radius: 6px 0 0 6px; }
.radio-row :deep(.el-radio-button:last-child  .el-radio-button__inner) { border-radius: 0 6px 6px 0; }
</style>

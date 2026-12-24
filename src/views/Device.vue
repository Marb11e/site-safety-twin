<template>
  <div class="device-page">
    <!-- ===== 头部 ===== -->
    <header class="page-head">
      <div class="head-left">
        <div class="head-crumbs">
          <span class="crumb">HOME</span>
          <span class="crumb-sep">/</span>
          <span class="crumb active">设备管理</span>
        </div>
        <h1 class="page-title tech-font">
          <span class="title-bar"></span><span class="title-icon">📡</span>
          设备管理台
        </h1>
        <p class="head-sub">DEVICE MANAGEMENT · UWB定位标签 & 智能安全带传感器 全生命周期管理</p>
      </div>
    </header>

    <!-- ===== KPI 卡片条 ===== -->
    <section class="kpi-bar">
      <div class="kpi-card kpi-primary">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M4 7a8 8 0 0 1 16 0M7 11a5 5 0 0 1 10 0M10 15a2 2 0 0 1 4 0M12 19h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">设备总数</div>
          <div class="kpi-value tech-font">{{ ds.deviceStats.total }}</div>
          <div class="kpi-sub">安全带 {{ ds.deviceStats.belt }} · UWB {{ ds.deviceStats.uwb }}</div>
        </div>
      </div>
      <div class="kpi-card kpi-success">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">在线设备</div>
          <div class="kpi-value tech-font">{{ ds.deviceStats.online }}</div>
          <div class="kpi-sub">在线率 {{ onlineRate }}%</div>
        </div>
      </div>
      <div class="kpi-card kpi-danger">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M12 9v4M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="m10.29 3.86-8.06 14a2 2 0 0 0 1.72 3h16.1a2 2 0 0 0 1.72-3l-8.06-14a2 2 0 0 0-3.42 0Z" stroke="currentColor" stroke-width="1.6"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">报警设备</div>
          <div class="kpi-value tech-font">{{ ds.deviceStats.alarm }}</div>
          <div class="kpi-sub">需立即处理</div>
        </div>
      </div>
      <div class="kpi-card kpi-warning">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M6 9h12M6 13h12M6 17h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="2"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">离线设备</div>
          <div class="kpi-value tech-font">{{ ds.deviceStats.offline }}</div>
          <div class="kpi-sub">已绑定 {{ ds.deviceStats.bound }} 台</div>
        </div>
      </div>
      <div class="kpi-card kpi-info2">
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="11" rx="2" stroke="currentColor" stroke-width="2"/><path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2M6 18v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1M11 2h2M11 22h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
        <div class="kpi-info">
          <div class="kpi-label">低电量告警</div>
          <div class="kpi-value tech-font">{{ ds.deviceStats.lowBattery }}</div>
          <div class="kpi-sub">电量 &lt; 20%</div>
        </div>
      </div>
    </section>

    <!-- ===== Tabs ===== -->
    <section class="tabs-wrap tech-card">
      <el-tabs v-model="activeTab" class="device-tabs">
        <!-- ========== Tab 1: 设备台账 ========== -->
        <el-tab-pane label="📡 设备台账" name="devices">
          <!-- 筛选栏 -->
          <div class="filter-grid">
            <div class="filter-item">
              <label>设备ID / 名称</label>
              <el-input v-model="keyword" placeholder="搜索设备编号或名称" clearable size="default" @input="applyFilters" />
            </div>
            <div class="filter-item">
              <label>设备类型</label>
              <el-select v-model="filterType" placeholder="全部" clearable size="default" @change="applyFilters" style="width:100%">
                <el-option label="智能安全带传感器" value="belt" />
                <el-option label="UWB定位标签" value="uwb" />
              </el-select>
            </div>
            <div class="filter-item">
              <label>在线状态</label>
              <el-select v-model="filterStatus" placeholder="全部" clearable size="default" @change="applyFilters" style="width:100%">
                <el-option label="在线" value="online" />
                <el-option label="离线" value="offline" />
                <el-option label="报警" value="alarm" />
              </el-select>
            </div>
            <div class="filter-actions">
              <el-button size="default" @click="resetFilters"><el-icon><RefreshRight /></el-icon>重置</el-button>
              <el-button type="primary" size="default" @click="openAddDialog"><el-icon><Plus /></el-icon>新增设备</el-button>
            </div>
          </div>

          <!-- 设备表格 -->
          <div style="margin-top: 18px;">
            <el-table :data="ds.filteredDevices" stripe class="device-table" height="460" style="width:100%">
              <el-table-column label="设备编号" width="110" fixed="left">
                <template #default="{ row }">
                  <span class="tech-font mono id-text">{{ row.id }}</span>
                </template>
              </el-table-column>
              <el-table-column label="设备名称 / 类型" width="220">
                <template #default="{ row }">
                  <div class="device-cell">
                    <div class="d-icon" :class="row.type">
                      {{ row.type === 'belt' ? '🦺' : '📶' }}
                    </div>
                    <div class="d-info">
                      <div class="d-name">{{ row.name }}</div>
                      <div class="d-tag-row">
                        <el-tag size="small" :type="row.type === 'belt' ? 'primary' : 'success'">
                          {{ row.type === 'belt' ? '安全带传感器' : 'UWB标签' }}
                        </el-tag>
                      </div>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="绑定人员" width="130">
                <template #default="{ row }">
                  <span v-if="row.personnelName" class="bind-name">
                    <i class="bind-dot"></i>{{ row.personnelName }}
                  </span>
                  <el-tag v-else size="small" type="info" effect="plain">未绑定</el-tag>
                </template>
              </el-table-column>
              <el-table-column label="电池电量" width="170">
                <template #default="{ row }">
                  <div class="battery-wrap">
                    <div class="battery-icon" :class="batLevel(row.battery)">
                      <div class="b-body">
                        <div class="b-fill" :style="{ width: row.battery + '%', background: batColor(row.battery) }"></div>
                      </div>
                      <div class="b-tip"></div>
                    </div>
                    <div class="bat-info">
                      <div class="bat-row1">
                        <el-progress
                          :percentage="row.battery"
                          :color="batColor(row.battery)"
                          :stroke-width="6"
                          :show-text="false"
                          style="width: 80px;"
                        />
                        <span class="bat-num" :class="{ low: row.battery < 20 }">{{ row.battery }}%</span>
                      </div>
                      <span v-if="row.battery < 20" class="low-badge">⚠️ 低电量</span>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="在线状态" width="110">
                <template #default="{ row }">
                  <el-tag size="small" :type="statusType(row.status)">
                    <span class="s-dot" :class="row.status"></span>
                    {{ statusText(row.status) }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="最后报文时间" prop="lastSync" width="150">
                <template #default="{ row }">
                  <span class="last-sync">{{ row.lastSync }}</span>
                </template>
              </el-table-column>
              <el-table-column label="最近报警信息" min-width="180" show-overflow-tooltip>
                <template #default="{ row }">
                  <span v-if="row.lastAlarmType" class="alarm-txt">{{ row.lastAlarmType }}</span>
                  <span v-else class="ok-txt">✓ 无异常</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="320" fixed="right" align="center">
                <template #default="{ row }">
                  <el-button v-if="row.type === 'belt'" size="small" type="primary" @click="openMonitor(row)">
                    <el-icon><DataLine /></el-icon>波形监控
                  </el-button>
                  <el-button size="small" type="primary" plain @click="openEditDialog(row)">编辑</el-button>
                  <el-button
                    v-if="row.personnelId"
                    size="small"
                    type="warning"
                    plain
                    @click="handleUnbind(row)"
                  >解绑</el-button>
                  <el-button
                    v-else
                    size="small"
                    type="success"
                    plain
                    @click="openBindDialog(row)"
                  >配对</el-button>
                  <el-button size="small" type="danger" plain @click="handleDelete(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>

        <!-- ========== Tab 2: 配对历史记录 ========== -->
        <el-tab-pane label="🔗 配对历史记录" name="history">
          <el-table :data="ds.pairingHistory" stripe class="device-table" height="460" style="width:100%">
            <el-table-column label="记录ID" width="80">
              <template #default="{ $index }"><span class="tech-font mono small">#{{ String($index+1).padStart(3,'0') }}</span></template>
            </el-table-column>
            <el-table-column label="设备编号" prop="deviceId" width="110">
              <template #default="{ row }"><span class="tech-font mono id-text">{{ row.deviceId }}</span></template>
            </el-table-column>
            <el-table-column label="绑定人员" width="150">
              <template #default="{ row }">
                <div class="person-cell">
                  <div class="mini-avatar">{{ row.personnelName.charAt(0) }}</div>
                  <div class="p-info">
                    <div class="p-name">{{ row.personnelName }}</div>
                    <div class="p-id" style="font-size:11px;color:var(--text-muted)">{{ row.personnelId }}</div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="绑定时间" prop="bindTime" width="170" />
            <el-table-column label="解绑时间" width="170">
              <template #default="{ row }">
                <span v-if="row.unbindTime">{{ row.unbindTime }}</span>
                <el-tag v-else size="small" type="success">
                  <span class="s-dot online"></span>绑定中
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="绑定时长" width="140">
              <template #default="{ row }">
                <span class="duration">{{ calcDuration(row.bindTime, row.unbindTime) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="120">
              <template #default="{ row }">
                <el-tag size="small" :type="row.unbindTime ? 'info' : 'success'">
                  {{ row.unbindTime ? '已解绑' : '绑定中' }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </section>

    <!-- ===== 新增 / 编辑设备 弹窗 ===== -->
    <el-dialog :title="isEdit ? '编辑设备信息' : '新增设备'" v-model="dialogVisible" width="560px" @close="resetForm">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px" label-position="right">
        <div class="form-row">
          <el-form-item label="设备编号" prop="id" style="flex:1">
            <el-input v-model="form.id" :disabled="isEdit" placeholder="如：BELT-013 / TAG-013" />
          </el-form-item>
          <el-form-item label="设备类型" prop="type" style="flex:1">
            <el-select v-model="form.type" placeholder="请选择类型" style="width:100%">
              <el-option label="智能安全带传感器" value="belt" />
              <el-option label="UWB定位标签" value="uwb" />
            </el-select>
          </el-form-item>
        </div>
        <div class="form-row">
          <el-form-item label="设备名称" prop="name" style="flex:1">
            <el-input v-model="form.name" placeholder="请输入设备显示名称" />
          </el-form-item>
          <el-form-item label="在线状态" prop="status" style="flex:1">
            <el-select v-model="form.status" style="width:100%">
              <el-option label="在线" value="online" />
              <el-option label="离线" value="offline" />
              <el-option label="报警" value="alarm" />
            </el-select>
          </el-form-item>
        </div>
        <div class="form-row">
          <el-form-item label="电池电量(%)" prop="battery" style="flex:1">
            <el-input-number v-model="form.battery" :min="0" :max="100" style="width:100%" />
          </el-form-item>
          <el-form-item label="使用时长(h)" prop="usageHours" style="flex:1">
            <el-input-number v-model="form.usageHours" :min="0" style="width:100%" />
          </el-form-item>
        </div>
        <div class="form-row">
          <el-form-item label="坐标 X" style="flex:1">
            <el-input-number v-model="form.coordinates.x" :precision="4" :step="0.0001" style="width:100%" />
          </el-form-item>
          <el-form-item label="坐标 Y" style="flex:1">
            <el-input-number v-model="form.coordinates.y" :precision="4" :step="0.0001" style="width:100%" />
          </el-form-item>
        </div>
        <div class="form-row">
          <el-form-item label="坐标 Z (m)" style="flex:1">
            <el-input-number v-model="form.coordinates.z" :precision="2" :step="0.5" style="width:100%" />
          </el-form-item>
          <el-form-item label="最后报警类型" style="flex:1">
            <el-input v-model="form.lastAlarmType" placeholder="无报警则留空" clearable />
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit"><el-icon><Check /></el-icon>{{ isEdit ? '保存修改' : '确认新增' }}</el-button>
      </template>
    </el-dialog>

    <!-- ===== 配对人员 弹窗 ===== -->
    <el-dialog title="设备 - 人员配对绑定" v-model="bindDialogVisible" width="500px">
      <div class="bind-summary">
        <div class="bind-row"><label>设备编号：</label><span class="tech-font mono primary">{{ form.id }}</span></div>
        <div class="bind-row"><label>设备名称：</label><span>{{ form.name }}</span></div>
        <div class="bind-row"><label>当前状态：</label>
          <el-tag size="small" :type="statusType(form.status)">{{ statusText(form.status) }}</el-tag>
        </div>
      </div>
      <el-form label-width="110px" style="margin-top:16px">
        <el-form-item label="选择人员">
          <el-select v-model="bindPersonnelId" placeholder="请选择未绑定设备的人员" filterable style="width:100%">
            <el-option
              v-for="p in ps.unboundPersonnel"
              :key="p.id"
              :label="`${p.name} (${p.employeeId}) · ${p.workType}`"
              :value="p.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="bindDialogVisible = false">取消</el-button>
        <el-button type="primary" :disabled="!bindPersonnelId" @click="handleBind"><el-icon><Link /></el-icon>确认配对</el-button>
      </template>
    </el-dialog>

    <SensorMonitor v-model:visible="monitorVisible" :device="monitorDevice" />
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, RefreshRight, Check, Link, DataLine } from '@element-plus/icons-vue'
import { useDeviceStore } from '@/stores/useDeviceStore'
import { usePersonnelStore } from '@/stores/usePersonnelStore'
import SensorMonitor from '@/components/SensorMonitor.vue'

const ds = useDeviceStore()
const ps = usePersonnelStore()

const activeTab = ref('devices')
const onlineRate = computed(() => ds.deviceStats.total ? Math.round(ds.deviceStats.online / ds.deviceStats.total * 100) : 0)

// ========== 筛选 ==========
const keyword = ref('')
const filterType = ref('')
const filterStatus = ref('')

const applyFilters = () => ds.setFilters({ type: filterType.value, status: filterStatus.value, keyword: keyword.value })
const resetFilters = () => { keyword.value = ''; filterType.value = ''; filterStatus.value = ''; ds.resetFilters() }

// ========== 状态辅助函数 ==========
const statusType = (s) => s === 'online' ? 'success' : s === 'offline' ? 'info' : 'danger'
const statusText = (s) => s === 'online' ? '在线' : s === 'offline' ? '离线' : '报警'

const batColor = (b) => b < 20 ? '#F53F3F' : b < 50 ? '#FF7D00' : '#00B42A'
const batLevel = (b) => b < 20 ? 'crit' : b < 50 ? 'low' : b < 80 ? 'mid' : 'high'

// ========== 新增/编辑弹窗 ==========
const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const form = reactive({
  id: '', name: '', type: 'belt', status: 'online', battery: 100,
  usageHours: 0, coordinates: { x: 120.1230, y: 30.5670, z: 0 },
  lastAlarmType: ''
})
const rules = {
  id: [{ required: true, message: '请输入设备编号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入设备名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择设备类型', trigger: 'change' }],
  battery: [{ required: true, message: '请输入电池电量', trigger: 'blur' }],
  usageHours: [{ required: true, message: '请输入使用时长', trigger: 'blur' }]
}

const openAddDialog = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}
const openEditDialog = (row) => {
  isEdit.value = true
  Object.assign(form, { ...row, coordinates: { ...row.coordinates } })
  dialogVisible.value = true
}
const resetForm = () => {
  Object.assign(form, {
    id: '', name: '', type: 'belt', status: 'online', battery: 100,
    usageHours: 0, coordinates: { x: 120.1230, y: 30.5670, z: 0 },
    lastAlarmType: ''
  })
  formRef.value?.resetFields()
}
const handleSubmit = () => {
  formRef.value?.validate((valid) => {
    if (!valid) return
    if (isEdit.value) {
      ds.updateDevice(form.id, {
        name: form.name, type: form.type, status: form.status,
        battery: form.battery, usageHours: form.usageHours,
        coordinates: { ...form.coordinates }, lastAlarmType: form.lastAlarmType
      })
      ElMessage.success('[设备管理] 设备信息更新成功')
    } else {
      ds.addDevice({
        id: form.id, name: form.name, type: form.type,
        battery: form.battery, usageHours: form.usageHours,
        coordinates: { ...form.coordinates }
      })
      ElMessage.success('[设备管理] 新增设备成功')
    }
    dialogVisible.value = false
  })
}

const handleDelete = (row) => {
  ElMessageBox.confirm(
    `确定要删除设备【${row.id}】吗？\n此操作将同步解除该设备的人员绑定。`,
    '⚠️ 删除确认',
    { confirmButtonText: '确定删除', cancelButtonText: '取消', type: 'warning' }
  ).then(() => {
    if (row.personnelId) ps.unbindDevice(row.personnelId)
    ds.deleteDevice(row.id)
    ElMessage.success('删除成功')
  }).catch(() => ElMessage.info('已取消删除'))
}

// ========== 配对弹窗 ==========
const bindDialogVisible = ref(false)
const bindPersonnelId = ref('')

const openBindDialog = (row) => {
  Object.assign(form, { ...row, coordinates: { ...row.coordinates } })
  bindPersonnelId.value = ''
  bindDialogVisible.value = true
}
const handleBind = () => {
  if (!bindPersonnelId.value) { ElMessage.warning('请选择要绑定的人员'); return }
  const p = ps.getPersonnelById(bindPersonnelId.value)
  if (!p) { ElMessage.error('未找到该人员'); return }
  ds.bindPersonnel(form.id, bindPersonnelId.value, p.name)
  ps.bindDevice(bindPersonnelId.value, form.id)
  ElMessage.success(`✅ 设备 ${form.id} 已成功绑定给 ${p.name}`)
  bindDialogVisible.value = false
}

// ========== 传感器实时波形监控 弹窗 ==========
const monitorVisible = ref(false)
const monitorDevice = ref(null)

const openMonitor = (row) => {
  monitorDevice.value = row
  monitorVisible.value = true
}

const handleUnbind = (row) => {
  ElMessageBox.confirm(
    `确定要解除设备【${row.id}】与【${row.personnelName}】的绑定吗？`,
    '解绑确认',
    { confirmButtonText: '确认解绑', cancelButtonText: '取消', type: 'warning' }
  ).then(() => {
    ps.unbindDevice(row.personnelId)
    ds.unbindPersonnel(row.id)
    ElMessage.success('解绑成功')
  }).catch(() => ElMessage.info('已取消解绑'))
}

// ========== 配对历史时长计算 ==========
const calcDuration = (bindTime, unbindTime) => {
  const start = new Date(bindTime.replace(' ', 'T')).getTime()
  const end = unbindTime
    ? new Date(unbindTime.replace(' ', 'T')).getTime()
    : Date.now()
  const diff = Math.max(0, Math.floor((end - start) / 60000))
  if (diff < 60) return `${diff} 分钟`
  const h = Math.floor(diff / 60), m = diff % 60
  if (h < 48) return `${h} 小时 ${m} 分`
  const d = Math.floor(h / 24)
  return `${d} 天 ${h % 24} 小时`
}
</script>

<style scoped>
.device-page {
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
  font-size: 26px;
  font-weight: 700;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 10px;
  letter-spacing: 1px;
  margin: 0;
}
.title-bar {
  width: 4px; height: 22px;
  background: linear-gradient(180deg, #00F0FF, #7A95FF);
  border-radius: 2px;
  box-shadow: 0 0 8px #00F0FF;
}
.title-icon { font-size: 22px; }
.head-sub {
  margin: 6px 0 10px;
  font-size: 12px;
  color: var(--text-muted);
  letter-spacing: 2px;
}

/* KPI */
.kpi-bar { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.kpi-card {
  position: relative;
  padding: 16px 18px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(6, 20, 48, 0.85), rgba(10, 28, 62, 0.7));
  border: 1px solid rgba(0, 240, 255, 0.25);
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.1), inset 0 0 20px rgba(0, 240, 255, 0.04);
  display: flex;
  align-items: center;
  gap: 14px;
  overflow: hidden;
  backdrop-filter: blur(8px);
  transition: all 0.3s ease;
}
.kpi-card:hover { transform: translateY(-3px); box-shadow: 0 0 25px rgba(0, 240, 255, 0.2), inset 0 0 20px rgba(0, 240, 255, 0.08); }
.kpi-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, var(--accent-color, #00F0FF), transparent);
}
.kpi-primary { --accent-color: #00F0FF; }
.kpi-success { --accent-color: #00B42A; }
.kpi-danger  { --accent-color: #F53F3F; }
.kpi-warning { --accent-color: #FF7D00; }
.kpi-info2   { --accent-color: #FFB300; }

.kpi-icon {
  width: 48px; height: 48px; flex-shrink: 0; border-radius: 10px;
  background: color-mix(in srgb, var(--accent-color, #00F0FF) 15%, transparent);
  color: var(--accent-color, #00F0FF);
  display: flex; align-items: center; justify-content: center;
  border: 1px solid color-mix(in srgb, var(--accent-color, #00F0FF) 35%, transparent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent-color, #00F0FF) 25%, transparent);
}
.kpi-icon svg { width: 24px; height: 24px; }
.kpi-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.kpi-label { font-size: 12px; color: var(--text-muted); letter-spacing: 0.5px; }
.kpi-value { font-size: 28px; font-weight: 700; color: #fff; line-height: 1.1; letter-spacing: 1px; }
.kpi-sub { font-size: 11px; color: var(--text-secondary); opacity: 0.75; }

/* 技术卡片 */
.tabs-wrap { padding: 0; overflow: hidden; }
.device-tabs { padding: 0; }
.device-tabs :deep(.el-tabs__header) { padding: 14px 24px 0; margin: 0; background: linear-gradient(90deg, rgba(0, 240, 255, 0.06), transparent 60%); }
.device-tabs :deep(.el-tabs__nav-wrap::after) { left: 24px; right: 24px; width: auto; }
.device-tabs :deep(.el-tabs__content) { padding: 18px 24px 24px; }

.device-tabs :deep(.el-tabs__item) {
  padding: 0 20px;
  font-size: 14px;
  font-weight: 500;
  height: 38px;
  line-height: 38px;
}
.device-tabs :deep(.el-tabs__item.is-active) { font-size: 15px; }

/* 筛选栏 */
.filter-grid {
  display: grid;
  grid-template-columns: 2fr 1.2fr 1.2fr auto;
  gap: 16px;
  align-items: end;
}
.filter-item label {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 6px;
  letter-spacing: 0.5px;
}
.filter-actions { display: flex; gap: 10px; }

/* 表格 */
.device-table { background: transparent; }
.tech-font.mono { font-family: 'Consolas', 'Monaco', monospace; }
.tech-font.mono.small { font-size: 12px; }
.id-text { color: var(--color-primary); font-size: 12px; }
.tech-font.mono.primary { color: var(--color-primary); }

.device-cell { display: flex; align-items: center; gap: 10px; }
.d-icon {
  width: 36px; height: 36px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; flex-shrink: 0;
  border: 1px solid rgba(0, 240, 255, 0.25);
}
.d-icon.belt { background: rgba(0, 240, 255, 0.1); box-shadow: 0 0 8px rgba(0, 240, 255, 0.15); }
.d-icon.uwb  { background: rgba(0, 180, 42, 0.1); border-color: rgba(0, 180, 42, 0.25); box-shadow: 0 0 8px rgba(0, 180, 42, 0.15); }
.d-info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.d-name { font-weight: 600; color: #fff; font-size: 13px; }
.d-tag-row { display: flex; gap: 6px; }

.bind-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  color: #fff;
}
.bind-dot {
  display: inline-block; width: 6px; height: 6px; border-radius: 50%;
  background: #00B42A;
  box-shadow: 0 0 4px #00B42A;
}

/* 电池 */
.battery-wrap { display: flex; align-items: center; gap: 10px; }
.battery-icon {
  display: flex; align-items: center; gap: 2px; flex-shrink: 0;
}
.battery-icon .b-body {
  width: 38px; height: 18px; border-radius: 3px;
  border: 1.5px solid #1E3A6E;
  background: rgba(0, 240, 255, 0.05);
  padding: 2px;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
}
.battery-icon .b-fill {
  height: 100%;
  border-radius: 1px;
  transition: all 0.5s ease;
  box-shadow: 0 0 4px currentColor;
}
.battery-icon .b-tip {
  width: 3px; height: 8px;
  background: #1E3A6E;
  border-radius: 0 1px 1px 0;
}
.battery-icon.crit .b-body { border-color: rgba(245, 63, 63, 0.6); animation: shake 0.5s ease-in-out infinite; }
@keyframes shake {
  0%,100% { transform: translateX(0); }
  25% { transform: translateX(-1px); }
  75% { transform: translateX(1px); }
}
.bat-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.bat-row1 { display: flex; align-items: center; gap: 8px; }
.bat-num { font-size: 12px; font-family: 'Consolas', monospace; color: #00B42A; font-weight: 600; }
.bat-num.low { color: #F53F3F; animation: pulse 1s ease-in-out infinite; }
@keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.5;} }
.low-badge { font-size: 11px; color: #F53F3F; font-weight: 600; }

/* 状态 */
.s-dot {
  display: inline-block; width: 7px; height: 7px; border-radius: 50%;
  margin-right: 4px; vertical-align: middle;
}
.s-dot.online  { background: #00B42A; box-shadow: 0 0 5px #00B42A; animation: blink 2s ease-in-out infinite; }
.s-dot.offline { background: #6B7280; }
.s-dot.alarm   { background: #F53F3F; box-shadow: 0 0 8px #F53F3F; animation: blink 0.8s ease-in-out infinite; }
@keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0.4;} }

.last-sync {
  font-size: 12px;
  font-family: 'Consolas', monospace;
  color: var(--text-secondary);
}
.alarm-txt { color: #F53F3F; font-size: 12px; font-weight: 500; }
.ok-txt    { color: #00B42A; font-size: 12px; font-weight: 500; }

/* 配对历史 */
.person-cell { display: flex; align-items: center; gap: 10px; }
.mini-avatar {
  width: 28px; height: 28px; border-radius: 50%;
  background: linear-gradient(135deg, #00F0FF, #7A95FF);
  color: #020817; font-weight: 700; font-size: 12px;
  display: flex; align-items: center; justify-content: center;
}
.p-info { display: flex; flex-direction: column; gap: 2px; }
.p-name { font-size: 13px; color: #fff; font-weight: 500; }
.duration {
  font-family: 'Consolas', monospace;
  font-size: 12px;
  color: var(--color-primary);
}

/* 弹窗 */
.form-row { display: flex; gap: 20px; }
.bind-summary {
  padding: 16px 20px;
  background: rgba(0, 240, 255, 0.06);
  border: 1px dashed rgba(0, 240, 255, 0.25);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bind-row { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-secondary); }
.bind-row label { width: 90px; color: var(--text-muted); flex-shrink: 0; }
</style>

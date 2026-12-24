<template>
  <div class="personnel-page">
    <!-- ===== 页面头部：统计 KPI 卡片 ===== -->
    <header class="page-head">
      <div class="head-left">
        <div class="head-crumbs">
          <span class="crumb">HOME</span>
          <span class="crumb-sep">/</span>
          <span class="crumb active">人员管理</span>
        </div>
        <h1 class="page-title tech-font">
          <span class="title-bar"></span>
          <span class="title-icon">👥</span>
          人员管理台账
        </h1>
        <p class="head-sub">PERSONNEL MANAGEMENT · 现场作业人员与管理人员登记管理</p>
      </div>
    </header>

    <!-- ===== 统计 KPI 卡片条 ===== -->
    <section class="kpi-bar">
      <div class="kpi-card kpi-primary">
        <div class="kpi-icon">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/><path d="M4 21c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">总人数</div>
          <div class="kpi-value tech-font">{{ personnelStore.stats.total }}</div>
          <div class="kpi-sub">作业 {{ personnelStore.stats.workers }} · 管理 {{ personnelStore.stats.managers }}</div>
        </div>
      </div>
      <div class="kpi-card kpi-success">
        <div class="kpi-icon">
          <svg viewBox="0 0 24 24" fill="none"><path d="M20 6 9 17l-5-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">合规正常</div>
          <div class="kpi-value tech-font">{{ personnelStore.stats.normal }}</div>
          <div class="kpi-sub">安全带已佩戴 {{ personnelStore.stats.beltWorn }} 人</div>
        </div>
      </div>
      <div class="kpi-card kpi-warning">
        <div class="kpi-icon">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 9v4M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="m10.29 3.86-8.06 14a2 2 0 0 0 1.72 3h16.1a2 2 0 0 0 1.72-3l-8.06-14a2 2 0 0 0-3.42 0Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">预警状态</div>
          <div class="kpi-value tech-font">{{ personnelStore.stats.warning }}</div>
          <div class="kpi-sub">需重点关注</div>
        </div>
      </div>
      <div class="kpi-card kpi-danger">
        <div class="kpi-icon">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">高危违规</div>
          <div class="kpi-value tech-font">{{ personnelStore.stats.danger }}</div>
          <div class="kpi-sub">未佩戴安全带 {{ personnelStore.stats.beltUnworn }} 人</div>
        </div>
      </div>
      <div class="kpi-card kpi-info">
        <div class="kpi-icon">
          <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="2"/><path d="M7 9h10M7 13h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-label">已绑定设备</div>
          <div class="kpi-value tech-font">{{ personnelStore.stats.bound }}</div>
          <div class="kpi-sub">未绑定 {{ personnelStore.stats.unbound }} 人</div>
        </div>
      </div>
    </section>

    <!-- ===== 搜索与操作栏 ===== -->
    <section class="action-bar tech-card">
      <div class="card-head">
        <div class="card-title"><span class="title-bar"></span><span class="icon">🔍</span>筛选与搜索</div>
      </div>
      <div class="card-body filter-grid">
        <div class="filter-item">
          <label>姓名 / 工号</label>
          <el-input v-model="keyword" placeholder="搜索姓名或工号（支持拼音）" clearable size="default" @input="applyFilters" />
        </div>
        <div class="filter-item">
          <label>人员类型</label>
          <el-select v-model="filterType" placeholder="全部" clearable size="default" @change="applyFilters" style="width:100%">
            <el-option label="作业人员" value="worker" />
            <el-option label="管理人员" value="manager" />
          </el-select>
        </div>
        <div class="filter-item">
          <label>安全带状态</label>
          <el-select v-model="filterBelt" placeholder="全部" clearable size="default" @change="applyFilters" style="width:100%">
            <el-option label="已佩戴" value="worn" />
            <el-option label="未佩戴" value="unworn" />
          </el-select>
        </div>
        <div class="filter-actions">
          <el-button size="default" @click="resetFilters"><el-icon><RefreshRight /></el-icon>重置</el-button>
          <el-button type="primary" size="default" @click="openAddDialog"><el-icon><Plus /></el-icon>新增人员</el-button>
        </div>
      </div>
    </section>

    <!-- ===== 人员表格 ===== -->
    <section class="table-wrap tech-card">
      <div class="card-head">
        <div class="card-title">
          <span class="title-bar"></span><span class="icon">📋</span>
          人员台账（共 <span class="accent">{{ personnelStore.filteredPersonnel.length }}</span> 条记录）
        </div>
        <div class="head-actions">
          <span class="live-dot"><span class="dot"></span>实时同步</span>
        </div>
      </div>
      <div class="card-body">
        <el-table
          :data="personnelStore.filteredPersonnel"
          stripe
          class="personnel-table"
          height="440"
          style="width: 100%"
        >
          <el-table-column label="人员ID" prop="id" width="110">
            <template #default="{ row }">
              <span class="tech-font small mono" style="color:#00F0FF">{{ row.id }}</span>
            </template>
          </el-table-column>
          <el-table-column label="姓名 & 头像" width="180" fixed="left">
            <template #default="{ row }">
              <div class="name-cell">
                <div class="avatar" :class="[row.type, { danger: row.complianceStatus === 'danger' }]">
                  {{ row.name.charAt(0) }}
                </div>
                <div class="name-info">
                  <div class="name">{{ row.name }}</div>
                  <div class="meta">
                    <el-tag size="small" :type="row.type === 'worker' ? 'primary' : 'success'" effect="plain">
                      {{ row.type === 'worker' ? '作业人员' : '管理人员' }}
                    </el-tag>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="工号" prop="employeeId" width="110" />
          <el-table-column label="工种 / 岗位" prop="workType" width="120" />
          <el-table-column label="UWB标签" width="100">
            <template #default="{ row }">
              <span v-if="row.tagId" class="tech-font mono device-id">{{ row.tagId }}</span>
              <el-tag v-else size="small" type="info" effect="plain">未配发</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="安全带设备" width="110">
            <template #default="{ row }">
              <span v-if="row.deviceId" class="tech-font mono device-id">{{ row.deviceId }}</span>
              <el-tag v-else size="small" type="info" effect="plain">未绑定</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="安全带" width="110">
            <template #default="{ row }">
              <el-tag size="small" :type="row.beltStatus === 'worn' ? 'success' : 'danger'">
                <span class="belt-dot" :class="row.beltStatus"></span>
                {{ row.beltStatus === 'worn' ? '已佩戴' : '未佩戴' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="当前合规状态" width="130">
            <template #default="{ row }">
              <el-tag
                size="small"
                :type="row.complianceStatus === 'normal' ? 'success' : row.complianceStatus === 'warning' ? 'warning' : 'danger'"
              >
                <span class="status-pulse" :class="row.complianceStatus"></span>
                {{ row.complianceStatus === 'normal' ? '正常' : row.complianceStatus === 'warning' ? '预警' : '高危' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="最近位置" prop="lastLocation" min-width="180" show-overflow-tooltip />
          <el-table-column label="登记时间" prop="createdAt" width="140" />
          <el-table-column label="操作" width="240" fixed="right" align="center">
            <template #default="{ row }">
              <el-button size="small" type="primary" plain @click="openEditDialog(row)">编辑</el-button>
              <el-button size="small" type="warning" plain @click="openBindDialog(row)" :disabled="!!row.deviceId">
                {{ row.deviceId ? '已绑定' : '绑定设备' }}
              </el-button>
              <el-button size="small" type="danger" plain @click="handleDelete(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </section>

    <!-- ===== 新增 / 编辑 人员弹窗 ===== -->
    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="560px" @close="resetForm">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="110px" label-position="right">
        <div class="form-row">
          <el-form-item label="姓名" prop="name" style="flex:1">
            <el-input v-model="form.name" placeholder="请输入姓名" />
          </el-form-item>
          <el-form-item label="人员类型" prop="type" style="flex:1">
            <el-select v-model="form.type" placeholder="请选择类型" style="width:100%">
              <el-option label="作业人员" value="worker" />
              <el-option label="管理人员" value="manager" />
            </el-select>
          </el-form-item>
        </div>
        <div class="form-row">
          <el-form-item label="工号" prop="employeeId" style="flex:1">
            <el-input v-model="form.employeeId" placeholder="如：EMP-2026013" />
          </el-form-item>
          <el-form-item label="工种/岗位" prop="workType" style="flex:1">
            <el-select v-model="form.workType" placeholder="请选择工种" filterable allow-create default-first-option style="width:100%">
              <el-option label="钢筋工" value="钢筋工" />
              <el-option label="架子工" value="架子工" />
              <el-option label="木工" value="木工" />
              <el-option label="电焊工" value="电焊工" />
              <el-option label="普工" value="普工" />
              <el-option label="混凝土工" value="混凝土工" />
              <el-option label="塔吊司机" value="塔吊司机" />
              <el-option label="电工" value="电工" />
              <el-option label="安全员" value="安全员" />
              <el-option label="测量员" value="测量员" />
              <el-option label="施工员" value="施工员" />
              <el-option label="安全总监" value="安全总监" />
              <el-option label="现场主管" value="现场主管" />
              <el-option label="技术员" value="技术员" />
              <el-option label="项目经理" value="项目经理" />
            </el-select>
          </el-form-item>
        </div>
        <div class="form-row">
          <el-form-item label="联系电话" prop="phone" style="flex:1">
            <el-input v-model="form.phone" placeholder="11位手机号" />
          </el-form-item>
          <el-form-item label="合规状态" prop="complianceStatus" style="flex:1">
            <el-select v-model="form.complianceStatus" placeholder="请选择" style="width:100%">
              <el-option label="正常" value="normal" />
              <el-option label="预警" value="warning" />
              <el-option label="高危" value="danger" />
            </el-select>
          </el-form-item>
        </div>
        <div class="form-row">
          <el-form-item label="安全带状态" prop="beltStatus" style="flex:1">
            <el-select v-model="form.beltStatus" style="width:100%">
              <el-option label="已佩戴" value="worn" />
              <el-option label="未佩戴" value="unworn" />
            </el-select>
          </el-form-item>
          <el-form-item label="绑定设备" style="flex:1">
            <el-select v-model="form.deviceId" placeholder="选择未绑定的设备" clearable filterable style="width:100%">
              <el-option
                v-for="d in unboundDevices"
                :key="d.id"
                :label="`${d.id} (${d.type === 'uwb' ? 'UWB' : '安全带'})`"
                :value="d.id"
              />
            </el-select>
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit"><el-icon><Check /></el-icon>{{ isEdit ? '保存修改' : '确认新增' }}</el-button>
      </template>
    </el-dialog>

    <!-- ===== 绑定设备弹窗 ===== -->
    <el-dialog title="设备绑定配对" v-model="bindDialogVisible" width="480px">
      <div class="bind-info-box">
        <div class="info-row"><label>当前人员：</label><span class="tech-font mono primary">{{ form.name }} ({{ form.employeeId }})</span></div>
      </div>
      <el-form label-width="110px" style="margin-top:20px">
        <el-form-item label="选择设备">
          <el-select v-model="bindDeviceId" placeholder="请选择未绑定的设备" filterable style="width:100%">
            <el-option
              v-for="d in unboundDevices"
              :key="d.id"
              :label="`${d.id} · ${d.type === 'uwb' ? 'UWB定位标签' : '智能安全带'} · 电量${d.battery}%`"
              :value="d.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="bindDialogVisible = false">取消</el-button>
        <el-button type="primary" :disabled="!bindDeviceId" @click="handleBind"><el-icon><Link /></el-icon>确认绑定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, RefreshRight, Check, Link, Search } from '@element-plus/icons-vue'
import { usePersonnelStore } from '@/stores/usePersonnelStore'
import { useDeviceStore } from '@/stores/useDeviceStore'

const personnelStore = usePersonnelStore()
const deviceStore = useDeviceStore()

// ========= 搜索与过滤 =========
const keyword = ref('')
const filterType = ref('')
const filterBelt = ref('')

const applyFilters = () => {
  personnelStore.setFilters({
    type: filterType.value,
    beltStatus: filterBelt.value,
    keyword: keyword.value
  })
}
const resetFilters = () => {
  keyword.value = ''
  filterType.value = ''
  filterBelt.value = ''
  personnelStore.resetFilters()
}

// ========= 新增 / 编辑弹窗 =========
const dialogVisible = ref(false)
const dialogTitle = ref('新增人员')
const isEdit = ref(false)
const formRef = ref(null)

const form = reactive({
  id: '',
  name: '',
  type: 'worker',
  employeeId: '',
  workType: '',
  phone: '',
  complianceStatus: 'normal',
  beltStatus: 'worn',
  deviceId: null
})

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  type: [{ required: true, message: '请选择人员类型', trigger: 'change' }],
  employeeId: [{ required: true, message: '请输入工号', trigger: 'blur' }],
  workType: [{ required: true, message: '请选择工种', trigger: 'change' }],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的11位手机号', trigger: 'blur' }
  ]
}

const unboundDevices = computed(() => deviceStore.devices.filter(d => !d.personnelId))

const openAddDialog = () => {
  isEdit.value = false
  dialogTitle.value = '新增作业人员'
  resetForm()
  dialogVisible.value = true
}

const openEditDialog = (row) => {
  isEdit.value = true
  dialogTitle.value = '编辑人员信息'
  Object.assign(form, row)
  dialogVisible.value = true
}

const resetForm = () => {
  Object.assign(form, {
    id: '', name: '', type: 'worker', employeeId: '', workType: '',
    phone: '', complianceStatus: 'normal', beltStatus: 'worn', deviceId: null
  })
  formRef.value?.resetFields()
}

const handleSubmit = () => {
  formRef.value?.validate((valid) => {
    if (!valid) return
    if (isEdit.value) {
      personnelStore.updatePersonnel(form.id, {
        name: form.name,
        type: form.type,
        employeeId: form.employeeId,
        workType: form.workType,
        phone: form.phone,
        complianceStatus: form.complianceStatus,
        beltStatus: form.beltStatus
      })
      // 设备绑定变更
      if (form.deviceId) {
        personnelStore.bindDevice(form.id, form.deviceId)
        const pers = personnelStore.getPersonnelById(form.id)
        deviceStore.bindPersonnel(form.deviceId, form.id, pers?.name || form.name)
      }
      ElMessage.success('[人员管理] 信息更新成功')
    } else {
      personnelStore.addPersonnel({
        name: form.name,
        type: form.type,
        employeeId: form.employeeId,
        workType: form.workType,
        phone: form.phone
      })
      if (form.deviceId) {
        const last = personnelStore.personnel[0]
        personnelStore.bindDevice(last.id, form.deviceId)
        deviceStore.bindPersonnel(form.deviceId, last.id, last.name)
      }
      ElMessage.success('[人员管理] 新增成功')
    }
    dialogVisible.value = false
  })
}

const handleDelete = (row) => {
  ElMessageBox.confirm(
    `确定要删除人员【${row.name} (${row.employeeId})】吗？\n此操作会同步解除其设备绑定。`,
    '⚠️ 删除确认',
    { confirmButtonText: '确定删除', cancelButtonText: '取消', type: 'warning' }
  ).then(() => {
    if (row.deviceId) {
      deviceStore.unbindPersonnel(row.deviceId)
    }
    personnelStore.deletePersonnel(row.id)
    ElMessage.success('删除成功')
  }).catch(() => ElMessage.info('已取消删除'))
}

// ========= 绑定设备弹窗 =========
const bindDialogVisible = ref(false)
const bindDeviceId = ref('')

const openBindDialog = (row) => {
  Object.assign(form, row)
  bindDeviceId.value = ''
  bindDialogVisible.value = true
}

const handleBind = () => {
  if (!bindDeviceId.value) {
    ElMessage.warning('请选择要绑定的设备')
    return
  }
  personnelStore.bindDevice(form.id, bindDeviceId.value)
  deviceStore.bindPersonnel(bindDeviceId.value, form.id, form.name)
  ElMessage.success(`✅ 已将设备 ${bindDeviceId.value} 绑定给 ${form.name}`)
  bindDialogVisible.value = false
}
</script>

<style scoped>
/* =========================================================
   Personnel.vue 人员管理页面 —— 科技感深色风格
   ========================================================= */
.personnel-page {
  min-height: 100%;
  padding: 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ===== 头部 ===== */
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
  display: inline-block;
  width: 4px;
  height: 22px;
  background: linear-gradient(180deg, var(--color-primary), var(--color-success));
  border-radius: 2px;
  box-shadow: 0 0 8px var(--color-primary);
}
.title-icon { font-size: 22px; }
.head-sub {
  margin: 6px 0 10px;
  font-size: 12px;
  color: var(--text-muted);
  letter-spacing: 2px;
}

/* ===== KPI 卡片条 ===== */
.kpi-bar {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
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
.kpi-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 25px rgba(0, 240, 255, 0.2), inset 0 0 20px rgba(0, 240, 255, 0.08);
}
.kpi-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent-color, #00F0FF), transparent);
  opacity: 0.9;
}
.kpi-primary { --accent-color: #00F0FF; }
.kpi-success { --accent-color: #00B42A; }
.kpi-warning { --accent-color: #FF7D00; }
.kpi-danger  { --accent-color: #F53F3F; }
.kpi-info    { --accent-color: #7A95FF; }

.kpi-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent-color, #00F0FF) 15%, transparent);
  color: var(--accent-color, #00F0FF);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, var(--accent-color, #00F0FF) 35%, transparent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent-color, #00F0FF) 25%, transparent);
}
.kpi-icon svg { width: 24px; height: 24px; }
.kpi-info { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.kpi-label { font-size: 12px; color: var(--text-muted); letter-spacing: 0.5px; }
.kpi-value { font-size: 28px; font-weight: 700; color: #fff; line-height: 1.1; letter-spacing: 1px; text-shadow: 0 0 8px rgba(0,0,0,0.4); }
.kpi-sub { font-size: 11px; color: var(--text-secondary); opacity: 0.75; }

/* ===== 技术卡片公用 ===== */
.tech-card {
  background: linear-gradient(135deg, rgba(6, 20, 48, 0.8), rgba(10, 28, 62, 0.75));
  border: 1px solid rgba(0, 240, 255, 0.25);
  border-radius: 12px;
  box-shadow: 0 0 18px rgba(0, 240, 255, 0.08), inset 0 0 20px rgba(0, 240, 255, 0.03);
  backdrop-filter: blur(8px);
  overflow: hidden;
}
.card-head {
  padding: 14px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(0, 240, 255, 0.12);
  background: linear-gradient(90deg, rgba(0, 240, 255, 0.06), transparent 60%);
}
.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 0.5px;
}
.card-title .title-bar {
  display: inline-block; width: 3px; height: 15px;
  background: var(--color-primary); border-radius: 2px;
  box-shadow: 0 0 6px var(--color-primary);
}
.card-title .accent { color: var(--color-primary); font-family: var(--font-tech); font-weight: 700; }
.head-actions { display: flex; align-items: center; gap: 12px; }
.live-dot {
  display: flex; align-items: center; gap: 6px;
  font-size: 12px; color: #00B42A; letter-spacing: 0.5px;
}
.live-dot .dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #00B42A;
  box-shadow: 0 0 6px #00B42A;
  animation: pulseG 1.5s ease-in-out infinite;
}
@keyframes pulseG {
  0%,100% { opacity: 1; box-shadow: 0 0 6px #00B42A; }
  50% { opacity: 0.5; box-shadow: 0 0 10px #00B42A; }
}

.card-body { padding: 18px 20px; }

/* ===== 筛选栏 ===== */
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

/* ===== 表格 ===== */
.table-wrap { min-height: 0; }
.personnel-table { background: transparent; }

.name-cell { display: flex; align-items: center; gap: 10px; }
.avatar {
  width: 36px; height: 36px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; color: #020817; font-size: 14px;
  background: linear-gradient(135deg, #00F0FF, #00B42A);
  box-shadow: 0 0 6px rgba(0, 240, 255, 0.3);
  flex-shrink: 0;
}
.avatar.manager { background: linear-gradient(135deg, #7A95FF, #00F0FF); }
.avatar.danger {
  background: linear-gradient(135deg, #F53F3F, #FF7D00);
  animation: dangerPulse 1.6s ease-in-out infinite;
}
@keyframes dangerPulse {
  0%,100% { box-shadow: 0 0 4px rgba(245, 63, 63, 0.3); }
  50% { box-shadow: 0 0 14px rgba(245, 63, 63, 0.6); }
}
.name-info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.name { font-weight: 600; color: #fff; }
.meta { display: flex; gap: 6px; flex-wrap: wrap; }

.tech-font.small { font-size: 12px; }
.tech-font.mono { font-family: 'Consolas', 'Monaco', monospace; }
.tech-font.mono.primary { color: var(--color-primary); }
.device-id { font-size: 12px; font-family: 'Consolas', monospace; letter-spacing: 0.5px; }

.belt-dot {
  display: inline-block; width: 7px; height: 7px; border-radius: 50%;
  margin-right: 4px; vertical-align: middle;
}
.belt-dot.worn { background: #00B42A; box-shadow: 0 0 5px #00B42A; }
.belt-dot.unworn { background: #F53F3F; box-shadow: 0 0 5px #F53F3F; animation: pulseD 1s infinite; }
@keyframes pulseD {
  0%,100% { opacity: 1; } 50% { opacity: 0.4; }
}

.status-pulse {
  display: inline-block; width: 7px; height: 7px; border-radius: 50%;
  margin-right: 5px; vertical-align: middle;
}
.status-pulse.normal  { background: #00B42A; box-shadow: 0 0 5px #00B42A; }
.status-pulse.warning { background: #FF7D00; box-shadow: 0 0 5px #FF7D00; animation: pulseD 1.4s infinite; }
.status-pulse.danger  { background: #F53F3F; box-shadow: 0 0 8px #F53F3F; animation: dangerPulse 1.1s infinite; }

/* ===== 弹窗内部 ===== */
.form-row { display: flex; gap: 20px; }
.bind-info-box {
  padding: 14px 18px;
  background: rgba(0, 240, 255, 0.06);
  border: 1px dashed rgba(0, 240, 255, 0.25);
  border-radius: 8px;
}
.info-row { display: flex; gap: 8px; align-items: center; font-size: 13px; color: var(--text-secondary); }
.info-row label { color: var(--text-muted); width: 90px; flex-shrink: 0; }
</style>

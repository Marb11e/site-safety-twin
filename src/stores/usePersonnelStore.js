import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const generateId = () => `EMP-2026${Date.now().toString().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`

// 初始人员台账：工号 EMP-2026xxx，tagId 为绑定的 UWB 定位标签编号
const initialPersonnel = [
  { id: 'EMP-2026001', name: '人员01', type: 'worker', employeeId: 'EMP-2026001', tagId: 'TAG-001', deviceId: 'BELT-001', phone: '未公开', workType: '钢筋工', createdAt: '2026-09-01 07:30', complianceStatus: 'normal', beltStatus: 'worn', lastLocation: '3号楼5层钢筋作业面' },
  { id: 'EMP-2026002', name: '人员02', type: 'worker', employeeId: 'EMP-2026002', tagId: 'TAG-002', deviceId: 'BELT-002', phone: '未公开', workType: '架子工', createdAt: '2026-09-01 07:35', complianceStatus: 'warning', beltStatus: 'worn', lastLocation: '2号楼3层外架临边' },
  { id: 'EMP-2026003', name: '人员03', type: 'worker', employeeId: 'EMP-2026003', tagId: 'TAG-003', deviceId: null, phone: '未公开', workType: '木工', createdAt: '2026-09-01 07:40', complianceStatus: 'danger', beltStatus: 'unworn', lastLocation: '塔吊A区高空模板面' },
  { id: 'EMP-2026004', name: '人员04', type: 'manager', employeeId: 'EMP-2026004', tagId: 'TAG-004', deviceId: 'BELT-004', phone: '未公开', workType: '项目经理', createdAt: '2026-08-28 08:00', complianceStatus: 'normal', beltStatus: 'worn', lastLocation: '现场会议室' },
  { id: 'EMP-2026005', name: '人员05', type: 'manager', employeeId: 'EMP-2026005', tagId: 'TAG-005', deviceId: null, phone: '未公开', workType: '安全员', createdAt: '2026-08-28 07:20', complianceStatus: 'normal', beltStatus: 'worn', lastLocation: '全场安全巡查中' },
  { id: 'EMP-2026006', name: '人员06', type: 'worker', employeeId: 'EMP-2026006', tagId: 'TAG-006', deviceId: 'BELT-006', phone: '未公开', workType: '电焊工', createdAt: '2026-09-01 07:45', complianceStatus: 'warning', beltStatus: 'worn', lastLocation: '4号楼6层焊接区' },
  { id: 'EMP-2026007', name: '人员07', type: 'worker', employeeId: 'EMP-2026007', tagId: 'TAG-007', deviceId: null, phone: '未公开', workType: '普工', createdAt: '2026-09-01 07:50', complianceStatus: 'danger', beltStatus: 'unworn', lastLocation: '基坑东侧临边' },
  { id: 'EMP-2026008', name: '人员08', type: 'manager', employeeId: 'EMP-2026008', tagId: 'TAG-008', deviceId: 'BELT-008', phone: '未公开', workType: '测量员', createdAt: '2026-08-30 08:10', complianceStatus: 'normal', beltStatus: 'worn', lastLocation: '基坑监测控制点' },
  { id: 'EMP-2026009', name: '人员09', type: 'worker', employeeId: 'EMP-2026009', tagId: 'TAG-009', deviceId: 'BELT-009', phone: '未公开', workType: '塔吊司机', createdAt: '2026-08-29 06:50', complianceStatus: 'normal', beltStatus: 'worn', lastLocation: '塔吊A驾驶室' },
  { id: 'EMP-2026010', name: '人员10', type: 'worker', employeeId: 'EMP-2026010', tagId: 'TAG-010', deviceId: 'BELT-010', phone: '未公开', workType: '混凝土工', createdAt: '2026-09-01 07:00', complianceStatus: 'normal', beltStatus: 'worn', lastLocation: '1号楼基础浇筑面' },
  { id: 'EMP-2026011', name: '人员11', type: 'worker', employeeId: 'EMP-2026011', tagId: 'TAG-011', deviceId: null, phone: '未公开', workType: '架子工', createdAt: '2026-09-02 07:25', complianceStatus: 'danger', beltStatus: 'unworn', lastLocation: '5层卸料平台' },
  { id: 'EMP-2026012', name: '人员12', type: 'manager', employeeId: 'EMP-2026012', tagId: 'TAG-012', deviceId: 'BELT-012', phone: '未公开', workType: '施工员', createdAt: '2026-08-27 09:00', complianceStatus: 'normal', beltStatus: 'worn', lastLocation: '2号楼施工段' }
]

export const usePersonnelStore = defineStore('personnel', () => {
  const personnel = ref([...initialPersonnel])
  const searchKeyword = ref('')
  const filterType = ref('')          // worker / manager
  const filterBeltStatus = ref('')    // worn / unworn

  const filteredPersonnel = computed(() => {
    return personnel.value.filter(p => {
      if (searchKeyword.value) {
        const kw = searchKeyword.value.toLowerCase()
        if (!p.name.toLowerCase().includes(kw) && !p.employeeId.toLowerCase().includes(kw)) return false
      }
      if (filterType.value && p.type !== filterType.value) return false
      if (filterBeltStatus.value && p.beltStatus !== filterBeltStatus.value) return false
      return true
    })
  })

  const unboundPersonnel = computed(() => personnel.value.filter(p => !p.deviceId))

  // 统计信息
  const stats = computed(() => ({
    total: personnel.value.length,
    workers: personnel.value.filter(p => p.type === 'worker').length,
    managers: personnel.value.filter(p => p.type === 'manager').length,
    bound: personnel.value.filter(p => p.deviceId).length,
    unbound: personnel.value.filter(p => !p.deviceId).length,
    normal: personnel.value.filter(p => p.complianceStatus === 'normal').length,
    warning: personnel.value.filter(p => p.complianceStatus === 'warning').length,
    danger: personnel.value.filter(p => p.complianceStatus === 'danger').length,
    beltWorn: personnel.value.filter(p => p.beltStatus === 'worn').length,
    beltUnworn: personnel.value.filter(p => p.beltStatus === 'unworn').length
  }))

  // 基础 CRUD
  const getPersonnelById = (id) => personnel.value.find(p => p.id === id)
  const getPersonnelByDeviceId = (deviceId) => personnel.value.find(p => p.deviceId === deviceId)

  const addPersonnel = (data) => {
    const now = new Date()
    const createdAt = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    personnel.value.unshift({
      id: generateId(),
      complianceStatus: 'normal',
      beltStatus: 'worn',
      tagId: null,
      deviceId: null,
      lastLocation: '待入场',
      createdAt,
      ...data
    })
  }

  const updatePersonnel = (id, data) => {
    const index = personnel.value.findIndex(p => p.id === id)
    if (index !== -1) {
      personnel.value[index] = { ...personnel.value[index], ...data }
    }
  }

  const deletePersonnel = (id) => {
    const index = personnel.value.findIndex(p => p.id === id)
    if (index !== -1) personnel.value.splice(index, 1)
  }

  const bindDevice = (personnelId, deviceId) => {
    const index = personnel.value.findIndex(p => p.id === personnelId)
    if (index !== -1) personnel.value[index].deviceId = deviceId
  }

  const unbindDevice = (personnelId) => {
    const index = personnel.value.findIndex(p => p.id === personnelId)
    if (index !== -1) personnel.value[index].deviceId = null
  }

  // 搜索过滤辅助
  const setSearchKeyword = (k) => { searchKeyword.value = k }
  const setFilters = ({ type, beltStatus, keyword } = {}) => {
    if (type !== undefined) filterType.value = type
    if (beltStatus !== undefined) filterBeltStatus.value = beltStatus
    if (keyword !== undefined) searchKeyword.value = keyword
  }
  const resetFilters = () => {
    searchKeyword.value = ''
    filterType.value = ''
    filterBeltStatus.value = ''
  }

  // Voice Agent 接入：监听 store 变化，自动触发 UI 响应式更新
  return {
    personnel,
    searchKeyword,
    filterType,
    filterBeltStatus,
    filteredPersonnel,
    unboundPersonnel,
    stats,
    getPersonnelById,
    getPersonnelByDeviceId,
    addPersonnel,
    updatePersonnel,
    deletePersonnel,
    bindDevice,
    unbindDevice,
    setSearchKeyword,
    setFilters,
    resetFilters
  }
})

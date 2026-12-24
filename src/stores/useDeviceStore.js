import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const generateDeviceId = () => {
  const type = Math.random() > 0.5 ? 'BELT' : 'TAG'
  return `${type}-${(Math.floor(Math.random() * 1000) + 1).toString().padStart(3, '0')}`
}

// 设备台账：BELT-0xx 智能安全带、TAG-0xx UWB定位标签，与人员台账一一绑定
const initialDevices = [
  { id: 'BELT-001', name: '智能安全带A-01', type: 'belt', status: 'online', battery: 85, usageHours: 1256, coordinates: { x: 120.1234, y: 30.5678, z: 15.2 }, personnelId: 'EMP-2026001', personnelName: '人员01', lastSync: '2024-01-15 14:30:12', lastAlarmType: null },
  { id: 'BELT-002', name: '智能安全带A-02', type: 'belt', status: 'online', battery: 72, usageHours: 890, coordinates: { x: 120.1235, y: 30.5679, z: 18.5 }, personnelId: 'EMP-2026002', personnelName: '人员02', lastSync: '2024-01-15 14:28:05', lastAlarmType: '临边靠近' },
  { id: 'TAG-003',  name: 'UWB定位标签 TAG-003', type: 'uwb', status: 'alarm', battery: 18, usageHours: 650, coordinates: { x: 120.1236, y: 30.5680, z: 12.0 }, personnelId: 'EMP-2026003', personnelName: '人员03', lastSync: '2024-01-15 14:25:33', lastAlarmType: '低电量报警' },
  { id: 'BELT-004', name: '智能安全带A-04', type: 'belt', status: 'online', battery: 95, usageHours: 2100, coordinates: { x: 120.1237, y: 30.5681, z: 22.8 }, personnelId: 'EMP-2026004', personnelName: '人员04', lastSync: '2024-01-15 14:32:01', lastAlarmType: null },
  { id: 'TAG-005',  name: 'UWB定位标签 TAG-005', type: 'uwb', status: 'online', battery: 45, usageHours: 450, coordinates: { x: 120.1238, y: 30.5682, z: 8.0 }, personnelId: 'EMP-2026005', personnelName: '人员05', lastSync: '2024-01-15 14:20:00', lastAlarmType: null },
  { id: 'BELT-006', name: '智能安全带A-06', type: 'belt', status: 'online', battery: 78, usageHours: 320, coordinates: { x: 120.1239, y: 30.5683, z: 16.5 }, personnelId: 'EMP-2026006', personnelName: '人员06', lastSync: '2024-01-15 14:29:14', lastAlarmType: null },
  { id: 'TAG-007',  name: 'UWB定位标签 TAG-007', type: 'uwb', status: 'offline', battery: 35, usageHours: 1800, coordinates: { x: 120.1240, y: 30.5684, z: 5.0 }, personnelId: 'EMP-2026007', personnelName: '人员07', lastSync: '2024-01-15 08:00:00', lastAlarmType: '通讯中断' },
  { id: 'BELT-008', name: '智能安全带A-08', type: 'belt', status: 'online', battery: 52, usageHours: 980, coordinates: { x: 120.1241, y: 30.5685, z: 25.0 }, personnelId: 'EMP-2026008', personnelName: '人员08', lastSync: '2024-01-15 14:31:22', lastAlarmType: null },
  { id: 'BELT-009', name: '智能安全带A-09', type: 'belt', status: 'online', battery: 88, usageHours: 420, coordinates: { x: 120.1242, y: 30.5686, z: 32.0 }, personnelId: 'EMP-2026009', personnelName: '人员09', lastSync: '2024-01-15 14:31:55', lastAlarmType: null },
  { id: 'TAG-010',  name: 'UWB定位标签 TAG-010', type: 'uwb', status: 'online', battery: 81, usageHours: 150, coordinates: { x: 120.1243, y: 30.5687, z: 2.0 }, personnelId: 'EMP-2026010', personnelName: '人员10', lastSync: '2024-01-15 14:30:40', lastAlarmType: null },
  { id: 'BELT-011', name: '智能安全带A-11', type: 'belt', status: 'alarm', battery: 12, usageHours: 2200, coordinates: { x: 120.1244, y: 30.5688, z: 19.5 }, personnelId: null, personnelName: null, lastSync: '2024-01-15 14:26:01', lastAlarmType: '未系安全带 + 低电量' },
  { id: 'BELT-012', name: '智能安全带A-12', type: 'belt', status: 'online', battery: 92, usageHours: 180, coordinates: { x: 120.1245, y: 30.5689, z: 6.0 }, personnelId: 'EMP-2026012', personnelName: '人员12', lastSync: '2024-01-15 14:29:50', lastAlarmType: null }
]

const initialPairingHistory = [
  { id: 1, deviceId: 'BELT-001', personnelId: 'EMP-2026001', personnelName: '人员01', bindTime: '2024-01-15 07:30:00', unbindTime: null },
  { id: 2, deviceId: 'BELT-002', personnelId: 'EMP-2026002', personnelName: '人员02', bindTime: '2024-01-15 07:35:00', unbindTime: null },
  { id: 3, deviceId: 'TAG-003', personnelId: 'EMP-2026003', personnelName: '人员03', bindTime: '2024-01-15 07:40:00', unbindTime: null },
  { id: 4, deviceId: 'BELT-004', personnelId: 'EMP-2026004', personnelName: '人员04', bindTime: '2024-01-15 08:00:00', unbindTime: null },
  { id: 5, deviceId: 'TAG-005', personnelId: 'EMP-2026005', personnelName: '人员05', bindTime: '2024-01-15 07:20:00', unbindTime: null },
  { id: 6, deviceId: 'BELT-006', personnelId: 'EMP-2026006', personnelName: '人员06', bindTime: '2024-01-15 07:45:00', unbindTime: null },
  { id: 7, deviceId: 'TAG-007', personnelId: 'EMP-2026007', personnelName: '人员07', bindTime: '2024-01-15 07:50:00', unbindTime: null },
  { id: 8, deviceId: 'BELT-008', personnelId: 'EMP-2026008', personnelName: '人员08', bindTime: '2024-01-15 08:10:00', unbindTime: null },
  { id: 9, deviceId: 'BELT-009', personnelId: 'EMP-2026009', personnelName: '人员09', bindTime: '2024-01-15 06:50:00', unbindTime: null },
  { id: 10, deviceId: 'TAG-010', personnelId: 'EMP-2026010', personnelName: '人员10', bindTime: '2024-01-15 07:00:00', unbindTime: null },
  { id: 11, deviceId: 'BELT-012', personnelId: 'EMP-2026012', personnelName: '人员12', bindTime: '2024-01-10 09:00:00', unbindTime: null }
]

const initialDangerZones = [
  { id: 1, name: '塔吊作业区', level: 'high', coordRange: 'X:120.1230-120.1240, Y:30.5670-30.5680, Z:0-50', description: '塔吊旋转半径范围内（严禁未经授权进入）' },
  { id: 2, name: '基坑周边', level: 'high', coordRange: 'X:120.1240-120.1250, Y:30.5680-30.5690, Z:0-5', description: '深基坑边缘区域（需系安全带+护栏）' },
  { id: 3, name: '高空作业平台', level: 'medium', coordRange: 'X:120.1220-120.1230, Y:30.5660-30.5670, Z:15-30', description: '高空作业临边区域（2m以上必须安全带）' },
  { id: 4, name: '配电房', level: 'high', coordRange: 'X:120.1250-120.1255, Y:30.5690-30.5695, Z:0-3', description: '高压配电设备区域（仅授权电工可进）' },
  { id: 5, name: '卸料平台', level: 'medium', coordRange: 'X:120.1260-120.1270, Y:30.5650-30.5660, Z:10-20', description: '悬挑卸料平台（限载500kg）' },
  { id: 6, name: '临边无护栏区', level: 'high', coordRange: 'X:120.1210-120.1220, Y:30.5685-30.5695, Z:12-18', description: '临边无护栏高危区域（最高优先级驱离）' }
]

export const useDeviceStore = defineStore('device', () => {
  const devices = ref([...initialDevices])
  const pairingHistory = ref([...initialPairingHistory])
  const dangerZones = ref([...initialDangerZones])
  const searchKeyword = ref('')
  const filterType = ref('')     // belt / uwb
  const filterStatus = ref('')   // online / offline / alarm

  const filteredDevices = computed(() => {
    return devices.value.filter(d => {
      if (searchKeyword.value) {
        const kw = searchKeyword.value.toLowerCase()
        if (!d.id.toLowerCase().includes(kw) && !d.name.toLowerCase().includes(kw)) return false
      }
      if (filterType.value && d.type !== filterType.value) return false
      if (filterStatus.value && d.status !== filterStatus.value) return false
      return true
    })
  })

  const unboundDevices = computed(() => devices.value.filter(d => !d.personnelId))

  const deviceStats = computed(() => ({
    total: devices.value.length,
    online: devices.value.filter(d => d.status === 'online').length,
    offline: devices.value.filter(d => d.status === 'offline').length,
    alarm: devices.value.filter(d => d.status === 'alarm').length,
    bound: devices.value.filter(d => d.personnelId).length,
    unbound: devices.value.filter(d => !d.personnelId).length,
    belt: devices.value.filter(d => d.type === 'belt').length,
    uwb: devices.value.filter(d => d.type === 'uwb').length,
    lowBattery: devices.value.filter(d => d.battery < 20).length
  }))

  const getDeviceById = (id) => devices.value.find(d => d.id === id)

  const addDevice = (data) => {
    const now = new Date()
    const ts = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,'0')}-${now.getDate().toString().padStart(2,'0')} ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:00`
    devices.value.unshift({
      id: data.id || generateDeviceId(),
      name: data.name || (data.type === 'uwb' ? 'UWB定位标签-新增' : '智能安全带-新增'),
      type: data.type || 'belt',
      status: 'online',
      battery: 100,
      usageHours: 0,
      coordinates: { x: 120.1230, y: 30.5670, z: 0 },
      personnelId: null,
      personnelName: null,
      lastSync: ts,
      lastAlarmType: null,
      ...data
    })
  }

  const updateDevice = (id, data) => {
    const index = devices.value.findIndex(d => d.id === id)
    if (index !== -1) {
      devices.value[index] = { ...devices.value[index], ...data }
    }
  }

  const deleteDevice = (id) => {
    const index = devices.value.findIndex(d => d.id === id)
    if (index !== -1) {
      // 清理人员侧绑定
      const device = devices.value[index]
      if (device.personnelId) {
        try {
          const { usePersonnelStore } = require('./usePersonnelStore')
          usePersonnelStore().unbindDevice(device.personnelId)
        } catch(e) {}
      }
      devices.value.splice(index, 1)
    }
  }

  const bindPersonnel = (deviceId, personnelId, personnelName) => {
    const deviceIndex = devices.value.findIndex(d => d.id === deviceId)
    if (deviceIndex === -1) return
    const prevPersonnelId = devices.value[deviceIndex].personnelId
    // 先解绑旧的
    if (prevPersonnelId) {
      const hi = pairingHistory.value.findIndex(h => h.deviceId === deviceId && h.personnelId === prevPersonnelId && !h.unbindTime)
      if (hi !== -1) {
        const now = new Date()
        pairingHistory.value[hi].unbindTime = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,'0')}-${now.getDate().toString().padStart(2,'0')} ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:00`
      }
    }
    // 绑新的
    devices.value[deviceIndex].personnelId = personnelId
    devices.value[deviceIndex].personnelName = personnelName
    const now = new Date()
    pairingHistory.value.unshift({
      id: Date.now(),
      deviceId,
      personnelId,
      personnelName,
      bindTime: `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,'0')}-${now.getDate().toString().padStart(2,'0')} ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:00`,
      unbindTime: null
    })
  }

  const unbindPersonnel = (deviceId) => {
    const deviceIndex = devices.value.findIndex(d => d.id === deviceId)
    if (deviceIndex === -1) return
    const pid = devices.value[deviceIndex].personnelId
    if (pid) {
      const hi = pairingHistory.value.findIndex(h => h.deviceId === deviceId && h.personnelId === pid && !h.unbindTime)
      if (hi !== -1) {
        const now = new Date()
        pairingHistory.value[hi].unbindTime = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,'0')}-${now.getDate().toString().padStart(2,'0')} ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:00`
      }
    }
    devices.value[deviceIndex].personnelId = null
    devices.value[deviceIndex].personnelName = null
  }

  const setSearchKeyword = (k) => { searchKeyword.value = k }
  const setFilters = ({ type, status, keyword } = {}) => {
    if (type !== undefined) filterType.value = type
    if (status !== undefined) filterStatus.value = status
    if (keyword !== undefined) searchKeyword.value = keyword
  }
  const resetFilters = () => {
    searchKeyword.value = ''
    filterType.value = ''
    filterStatus.value = ''
  }

  const addDangerZone = (data) => { dangerZones.value.push({ id: Date.now(), ...data }) }
  const updateDangerZone = (id, data) => {
    const i = dangerZones.value.findIndex(z => z.id === id)
    if (i !== -1) dangerZones.value[i] = { ...dangerZones.value[i], ...data }
  }
  const deleteDangerZone = (id) => {
    const i = dangerZones.value.findIndex(z => z.id === id)
    if (i !== -1) dangerZones.value.splice(i, 1)
  }

  return {
    devices, pairingHistory, dangerZones,
    searchKeyword, filterType, filterStatus,
    filteredDevices, unboundDevices, deviceStats,
    getDeviceById, addDevice, updateDevice, deleteDevice,
    bindPersonnel, unbindPersonnel,
    setSearchKeyword, setFilters, resetFilters,
    addDangerZone, updateDangerZone, deleteDangerZone
  }
})

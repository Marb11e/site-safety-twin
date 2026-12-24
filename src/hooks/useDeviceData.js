import { ref, onUnmounted } from 'vue'

export const useDeviceData = () => {
  const deviceStats = ref({
    online: 86,
    offline: 3,
    batteryWarning: 5,
    total: 89
  })

  const batteryWarnings = ref([
    { id: 'DEV001', name: '安全带传感器-001', battery: 15, location: '3号楼5层' },
    { id: 'DEV002', name: '安全带传感器-002', battery: 22, location: '2号楼3层' },
    { id: 'DEV003', name: '危险区域传感器-001', battery: 18, location: '塔吊A区' },
    { id: 'DEV004', name: '危险区域传感器-002', battery: 25, location: '基坑东侧' },
    { id: 'DEV005', name: '定位基站-001', battery: 12, location: '主入口' }
  ])

  const deviceList = ref([
    { id: 'DEV001', name: '安全带传感器-001', status: 'online', battery: 85, signal: 92 },
    { id: 'DEV002', name: '安全带传感器-002', status: 'online', battery: 72, signal: 88 },
    { id: 'DEV003', name: '安全带传感器-003', status: 'offline', battery: 45, signal: 0 },
    { id: 'DEV004', name: '危险区域传感器-001', status: 'online', battery: 68, signal: 95 },
    { id: 'DEV005', name: '危险区域传感器-002', status: 'online', battery: 91, signal: 85 },
    { id: 'DEV006', name: '定位基站-001', status: 'online', battery: 78, signal: 98 },
    { id: 'DEV007', name: '定位基站-002', status: 'offline', battery: 32, signal: 0 },
    { id: 'DEV008', name: '监控摄像头-001', status: 'online', battery: 100, signal: 96 }
  ])

  let statsTimer = null
  let batteryTimer = null

  const updateDeviceStats = () => {
    deviceStats.value.online = Math.max(70, Math.min(89, deviceStats.value.online + Math.floor(Math.random() * 3) - 1))
    deviceStats.value.offline = deviceStats.value.total - deviceStats.value.online
    deviceStats.value.batteryWarning = Math.max(0, Math.min(10, deviceStats.value.batteryWarning + Math.floor(Math.random() * 2) - 1))
  }

  const updateBatteryLevels = () => {
    batteryWarnings.value.forEach(device => {
      device.battery = Math.max(5, device.battery - Math.floor(Math.random() * 2))
    })
    batteryWarnings.value.sort((a, b) => a.battery - b.battery)
  }

  const startSimulation = () => {
    statsTimer = setInterval(updateDeviceStats, 10000)
    batteryTimer = setInterval(updateBatteryLevels, 15000)
  }

  const stopSimulation = () => {
    if (statsTimer) clearInterval(statsTimer)
    if (batteryTimer) clearInterval(batteryTimer)
  }

  onUnmounted(() => {
    stopSimulation()
  })

  return {
    deviceStats,
    batteryWarnings,
    deviceList,
    startSimulation,
    stopSimulation
  }
}

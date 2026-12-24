import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Treat user-entered remarks as text in spreadsheet software.
export const csvText = (value) => {
  const text = String(value ?? '')
  return /^\s*[=+@-]/.test(text) ? "'" + text : text
}

// 处置状态常量：未处置 / 已警报提醒 / 人工处置 / 已忽略 / 复核通过
export const DISPOSE_STATUS = {
  PENDING: 'pending',
  ALARMED: 'alarmed',
  MANUAL: 'manual',
  IGNORED: 'ignored',
  REVIEWED: 'reviewed',
}

// 使用示意图，不加载现场照片或远程图片
const capImg = () => '/zone.svg'

const initialBeltLogs = [
  {
    id: 1,
    time: '2024-01-15 14:25:18',
    name: '人员01',
    employeeId: 'EMP-2026001',
    deviceId: 'BELT-001',
    location: '3号楼5层东侧临边',
    zone: '高空作业区域',
    image: capImg(
      'construction worker safety belt violation detection AI camera capture dark blue tech UI',
    ),
    severity: 'high',
    status: DISPOSE_STATUS.ALARMED,
    disposalRemark: '声光警报已触发，人员已撤离',
    disposalBy: '系统自动',
    disposalAt: '2024-01-15 14:26:02',
  },
  {
    id: 2,
    time: '2024-01-15 14:22:35',
    name: '人员02',
    employeeId: 'EMP-2026002',
    deviceId: 'BELT-002',
    location: '2号楼3层脚手架',
    zone: '高空作业区域',
    image: capImg('worker without safety harness AI detection alert red warning overlay'),
    severity: 'high',
    status: DISPOSE_STATUS.MANUAL,
    disposalRemark: '现场安全员邓工已劝导，重新佩戴安全带',
    disposalBy: '邓工(安全员)',
    disposalAt: '2024-01-15 14:25:48',
  },
  {
    id: 3,
    time: '2024-01-15 14:18:42',
    name: '人员03',
    employeeId: 'EMP-2026003',
    deviceId: 'BELT-003',
    location: '塔吊A区驾驶室下方',
    zone: '塔吊作业区',
    image: capImg('construction tower crane area safety violation camera screenshot'),
    severity: 'medium',
    status: DISPOSE_STATUS.REVIEWED,
    disposalRemark: '确认为临时作业，有专人监护，复核通过',
    disposalBy: '邓工(安全员)',
    disposalAt: '2024-01-15 14:32:10',
  },
  {
    id: 4,
    time: '2024-01-15 14:15:20',
    name: '人员04',
    employeeId: 'EMP-2026004',
    deviceId: 'BELT-004',
    location: '高空作业平台B区',
    zone: '高空作业区域',
    image: capImg('high altitude work platform fall protection violation AI detection'),
    severity: 'high',
    status: DISPOSE_STATUS.PENDING,
    disposalRemark: '',
    disposalBy: '',
    disposalAt: '',
  },
  {
    id: 5,
    time: '2024-01-15 14:10:55',
    name: '人员05',
    employeeId: 'EMP-2026005',
    deviceId: 'BELT-005',
    location: '卸料平台1号',
    zone: '卸料平台',
    image: capImg(
      'loading platform safety equipment non-compliance detection dashboard dark theme',
    ),
    severity: 'medium',
    status: DISPOSE_STATUS.ALARMED,
    disposalRemark: '声光警报已驱离',
    disposalBy: '系统自动',
    disposalAt: '2024-01-15 14:11:35',
  },
  {
    id: 6,
    time: '2024-01-15 13:58:30',
    name: '人员06',
    employeeId: 'EMP-2026006',
    deviceId: 'BELT-006',
    location: '4号楼6层焊接区',
    zone: '高空作业区域',
    image: capImg('construction rebar area worker safety belt detection tech blue'),
    severity: 'low',
    status: DISPOSE_STATUS.IGNORED,
    disposalRemark: '实际已佩戴，AI误报，已忽略',
    disposalBy: '周工(施工员)',
    disposalAt: '2024-01-15 14:05:20',
  },
  {
    id: 7,
    time: '2024-01-15 13:45:22',
    name: '人员07',
    employeeId: 'EMP-2026007',
    deviceId: 'BELT-007',
    location: '基坑东侧临边',
    zone: '基坑周边',
    image: capImg('foundation pit edge worker without safety belt detection alert'),
    severity: 'high',
    status: DISPOSE_STATUS.PENDING,
    disposalRemark: '',
    disposalBy: '',
    disposalAt: '',
  },
  {
    id: 8,
    time: '2024-01-15 13:32:10',
    name: '人员08',
    employeeId: 'EMP-2026008',
    deviceId: 'BELT-008',
    location: '主入口安检区',
    zone: '施工区域',
    image: capImg('construction site entrance safety belt check screening system'),
    severity: 'low',
    status: DISPOSE_STATUS.MANUAL,
    disposalRemark: '保安已提醒并发放安全带',
    disposalBy: '门卫室',
    disposalAt: '2024-01-15 13:33:55',
  },
  {
    id: 9,
    time: '2024-01-15 13:15:40',
    name: '人员09',
    employeeId: 'EMP-2026009',
    deviceId: 'BELT-009',
    location: '1号楼4层模板区',
    zone: '高空作业区域',
    image: capImg('formwork area worker safety compliance AI detection dark UI'),
    severity: 'medium',
    status: DISPOSE_STATUS.REVIEWED,
    disposalRemark: '安全员已核查通过',
    disposalBy: '邓工',
    disposalAt: '2024-01-15 13:28:12',
  },
  {
    id: 10,
    time: '2024-01-15 12:58:05',
    name: '人员10',
    employeeId: 'EMP-2026010',
    deviceId: 'BELT-010',
    location: '钢结构屋面',
    zone: '高空作业区域',
    image: capImg('steel structure roof worker fall protection violation detection'),
    severity: 'high',
    status: DISPOSE_STATUS.PENDING,
    disposalRemark: '',
    disposalBy: '',
    disposalAt: '',
  },
  {
    id: 11,
    time: '2024-01-15 11:42:18',
    name: '人员12',
    employeeId: 'EMP-2026012',
    deviceId: 'BELT-012',
    location: '临边无护栏区-西',
    zone: '临边区域(无护栏)',
    image: capImg('unguarded edge construction danger zone violation AI camera red alert'),
    severity: 'critical',
    status: DISPOSE_STATUS.ALARMED,
    disposalRemark: '高危驱离警报已触发 + 语音广播',
    disposalBy: '系统自动',
    disposalAt: '2024-01-15 11:42:40',
  },
]

const initialIntrusionLogs = [
  {
    id: 1,
    time: '2024-01-15 14:28:10',
    name: '人员06',
    employeeId: 'EMP-2026006',
    deviceId: 'TAG-006',
    zone: '塔吊作业区',
    zoneLevel: 'high',
    location: '塔吊A基脚半径8m内',
    image: capImg('tower crane danger zone intrusion detection red warning construction'),
    severity: 'critical',
    status: DISPOSE_STATUS.ALARMED,
    disposalRemark: '电子围栏报警触发，已声光驱离',
    disposalBy: '系统自动',
    disposalAt: '2024-01-15 14:28:40',
  },
  {
    id: 2,
    time: '2024-01-15 14:24:30',
    name: '人员07',
    employeeId: 'EMP-2026007',
    deviceId: 'TAG-007',
    zone: '基坑周边',
    zoneLevel: 'high',
    location: '基坑南侧上口 1.2m 处',
    image: capImg('foundation pit perimeter unauthorized intrusion detection dark blue tech'),
    severity: 'high',
    status: DISPOSE_STATUS.MANUAL,
    disposalRemark: '安全员已现场劝离并安全教育',
    disposalBy: '邓工',
    disposalAt: '2024-01-15 14:27:12',
  },
  {
    id: 3,
    time: '2024-01-15 14:20:15',
    name: '人员08',
    employeeId: 'EMP-2026008',
    deviceId: 'TAG-008',
    zone: '高空作业平台',
    zoneLevel: 'medium',
    location: 'B平台卸料口',
    image: capImg('high altitude work platform restricted area entry alert system'),
    severity: 'medium',
    status: DISPOSE_STATUS.REVIEWED,
    disposalRemark: '为持证登高作业人员，已确认授权',
    disposalBy: '邓工',
    disposalAt: '2024-01-15 14:35:08',
  },
  {
    id: 4,
    time: '2024-01-15 14:16:45',
    name: '人员09',
    employeeId: 'EMP-2026009',
    deviceId: 'TAG-009',
    zone: '配电房',
    zoneLevel: 'high',
    location: '1号配电房门外 0.5m',
    image: capImg('electrical room unauthorized access warning detection dark theme alert'),
    severity: 'critical',
    status: DISPOSE_STATUS.PENDING,
    disposalRemark: '',
    disposalBy: '',
    disposalAt: '',
  },
  {
    id: 5,
    time: '2024-01-15 14:12:00',
    name: '人员10',
    employeeId: 'EMP-2026010',
    deviceId: 'TAG-010',
    zone: '卸料平台',
    zoneLevel: 'medium',
    location: '2号卸料平台承重区',
    image: capImg('construction loading platform overload zone intrusion detection blue UI'),
    severity: 'medium',
    status: DISPOSE_STATUS.ALARMED,
    disposalRemark: '声光报警已触发',
    disposalBy: '系统自动',
    disposalAt: '2024-01-15 14:12:28',
  },
  {
    id: 6,
    time: '2024-01-15 13:55:40',
    name: '人员01',
    employeeId: 'EMP-2026001',
    deviceId: 'TAG-001',
    zone: '塔吊作业区',
    zoneLevel: 'high',
    location: '塔吊B吊钩下方',
    image: capImg('tower crane hook drop zone intrusion detection red warning'),
    severity: 'high',
    status: DISPOSE_STATUS.MANUAL,
    disposalRemark: '信号工已手势驱离',
    disposalBy: '刘信号工',
    disposalAt: '2024-01-15 13:57:18',
  },
  {
    id: 7,
    time: '2024-01-15 13:40:25',
    name: '人员02',
    employeeId: 'EMP-2026002',
    deviceId: 'TAG-002',
    zone: '临边无护栏区',
    zoneLevel: 'high',
    location: '3号楼北侧无护栏临边',
    image: capImg('unguarded construction edge intrusion danger detection AI red overlay'),
    severity: 'critical',
    status: DISPOSE_STATUS.PENDING,
    disposalRemark: '',
    disposalBy: '',
    disposalAt: '',
  },
  {
    id: 8,
    time: '2024-01-15 13:25:15',
    name: '人员03',
    employeeId: 'EMP-2026003',
    deviceId: 'TAG-003',
    zone: '高空作业平台',
    zoneLevel: 'medium',
    location: 'A平台通道',
    image: capImg('elevated work platform access area safety detection dashboard'),
    severity: 'low',
    status: DISPOSE_STATUS.IGNORED,
    disposalRemark: '为平台值班人员，常驻岗位，已忽略',
    disposalBy: '周工(施工员)',
    disposalAt: '2024-01-15 13:30:45',
  },
  {
    id: 9,
    time: '2024-01-15 11:30:08',
    name: '人员05',
    employeeId: 'EMP-2026005',
    deviceId: 'TAG-005',
    zone: '基坑周边',
    zoneLevel: 'high',
    location: '基坑西北侧堆载区',
    image: capImg('foundation pit soil loading zone intrusion detection alert'),
    severity: 'high',
    status: DISPOSE_STATUS.REVIEWED,
    disposalRemark: '为安全巡查人员，经授权进入',
    disposalBy: '邓工',
    disposalAt: '2024-01-15 11:48:22',
  },
]

export const useLogsStore = defineStore('logs', () => {
  const beltLogs = ref([...initialBeltLogs])
  const intrusionLogs = ref([...initialIntrusionLogs])

  // 当前筛选（与 Logs.vue 双向绑定）
  const dateRange = ref([]) // [startDate, endDate]
  const searchName = ref('') // 姓名模糊查询
  const filterStatus = ref('') // 处置状态
  const filterSeverity = ref('') // 严重程度

  // ========== 状态文本 & 标签类型映射 ==========
  const STATUS_META = {
    [DISPOSE_STATUS.PENDING]: { text: '未处置', type: 'danger', color: '#F53F3F', dot: true },
    [DISPOSE_STATUS.ALARMED]: { text: '已警报提醒', type: 'warning', color: '#FF7D00', dot: false },
    [DISPOSE_STATUS.MANUAL]: { text: '人工处置', type: 'primary', color: '#00F0FF', dot: false },
    [DISPOSE_STATUS.IGNORED]: { text: '已忽略', type: 'info', color: '#4E6EF2', dot: false },
    [DISPOSE_STATUS.REVIEWED]: { text: '复核通过', type: 'success', color: '#00B42A', dot: false },
  }

  const SEVERITY_META = {
    low: { text: '低', type: 'info', color: '#7A95FF' },
    medium: { text: '中', type: 'warning', color: '#FF7D00' },
    high: { text: '高', type: 'danger', color: '#F53F3F' },
    critical: { text: '极高', type: 'danger', color: '#F53F3F', pulse: true },
  }

  const getStatusMeta = (s) => STATUS_META[s] || STATUS_META[DISPOSE_STATUS.PENDING]
  const getSeverityMeta = (s) => SEVERITY_META[s] || SEVERITY_META.medium

  // ========== 筛选逻辑（公共） ==========
  const applyCommonFilter = (arr) =>
    arr.filter((log) => {
      if (
        searchName.value &&
        !log.name.includes(searchName.value) &&
        !log.employeeId.toLowerCase().includes(searchName.value.toLowerCase())
      )
        return false
      if (filterStatus.value && log.status !== filterStatus.value) return false
      if (filterSeverity.value && log.severity !== filterSeverity.value) return false
      if (dateRange.value && dateRange.value.length === 2) {
        const logDate = log.time.split(' ')[0]
        if (logDate < dateRange.value[0] || logDate > dateRange.value[1]) return false
      }
      return true
    })

  const filteredBeltLogs = computed(() => applyCommonFilter(beltLogs.value))
  const filteredIntrusionLogs = computed(() => applyCommonFilter(intrusionLogs.value))

  // ========== 统计 KPI ==========
  const beltStats = computed(() => {
    const total = beltLogs.value.length
    return {
      total,
      pending: beltLogs.value.filter((l) => l.status === DISPOSE_STATUS.PENDING).length,
      critical: beltLogs.value.filter((l) => l.severity === 'critical' || l.severity === 'high')
        .length,
      today: beltLogs.value.filter((l) => l.time.startsWith('2024-01-15')).length,
      rate: total
        ? Math.round(
            ((total - beltLogs.value.filter((l) => l.status === DISPOSE_STATUS.PENDING).length) /
              total) *
              100,
          )
        : 0,
    }
  })

  const intrusionStats = computed(() => {
    const total = intrusionLogs.value.length
    return {
      total,
      pending: intrusionLogs.value.filter((l) => l.status === DISPOSE_STATUS.PENDING).length,
      critical: intrusionLogs.value.filter((l) => l.severity === 'critical').length,
      today: intrusionLogs.value.filter((l) => l.time.startsWith('2024-01-15')).length,
      rate: total
        ? Math.round(
            ((total -
              intrusionLogs.value.filter((l) => l.status === DISPOSE_STATUS.PENDING).length) /
              total) *
              100,
          )
        : 0,
    }
  })

  // ========== 更新状态 / 处置日志 ==========
  const updateLogStatus = (logId, newStatus, disposeMeta = {}, type = 'belt') => {
    const logs = type === 'belt' ? beltLogs.value : intrusionLogs.value
    const idx = logs.findIndex((l) => l.id === logId)
    if (idx === -1) return false
    const now = new Date()
    const ts = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`
    logs[idx] = {
      ...logs[idx],
      status: newStatus,
      disposalRemark: disposeMeta.remark || logs[idx].disposalRemark || '',
      disposalBy: disposeMeta.by || '安全员',
      disposalAt: ts,
    }
    return true
  }

  // ========== 筛选参数批量设置（语音Agent会用到） ==========
  const setFilterParams = (params = {}) => {
    if (params.dateRange !== undefined) dateRange.value = params.dateRange
    if (params.searchName !== undefined) searchName.value = params.searchName
    if (params.filterStatus !== undefined) filterStatus.value = params.filterStatus
    if (params.filterSeverity !== undefined) filterSeverity.value = params.filterSeverity
    if (params.logTab !== undefined) {
      // 预留：告诉页面切换 Tab（通过事件总线更好，但这里留作状态）
    }
  }

  const resetFilters = () => {
    dateRange.value = []
    searchName.value = ''
    filterStatus.value = ''
    filterSeverity.value = ''
  }

  // ========== 导出日志报表（CSV / Excel） ==========
  const exportLogs = (tabType = 'both') => {
    const rows = []
    const pushRows = (arr, category) => {
      arr.forEach((l) => {
        rows.push([
          l.time,
          l.name,
          l.employeeId,
          l.deviceId,
          category === 'belt' ? l.location || '' : l.zone || '',
          getSeverityMeta(l.severity).text,
          getStatusMeta(l.status).text,
          l.disposalRemark || '',
          l.disposalBy || '',
          l.disposalAt || '',
        ])
      })
    }
    if (tabType === 'belt' || tabType === 'both') pushRows(filteredBeltLogs.value, 'belt')
    if (tabType === 'intrusion' || tabType === 'both')
      pushRows(filteredIntrusionLogs.value, 'intrusion')

    const headers = [
      '时间戳',
      '人员姓名',
      '人员ID',
      '关联设备ID',
      tabType === 'belt' ? '违规地点' : tabType === 'intrusion' ? '危险区域' : '违规区域/地点',
      '严重等级',
      '处置状态',
      '处置备注',
      '处置人',
      '处置时间',
    ]
    let csv = '\uFEFF' + headers.join(',') + '\n'
    rows.forEach((r) => {
      csv += r.map((cell) => `"${csvText(cell).replace(/"/g, '""')}"`).join(',') + '\n'
    })

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `工程日志报表_${tabType}_${new Date().toISOString().split('T')[0]}.csv`
    a.style.display = 'none'
    document.body.appendChild(a)
    a.click()
    setTimeout(() => {
      URL.revokeObjectURL(url)
      document.body.removeChild(a)
    }, 200)
    return true
  }

  return {
    // 原始数据
    beltLogs,
    intrusionLogs,
    // 筛选状态
    dateRange,
    searchName,
    filterStatus,
    filterSeverity,
    // 元数据
    DISPOSE_STATUS,
    STATUS_META,
    SEVERITY_META,
    getStatusMeta,
    getSeverityMeta,
    // 筛选结果
    filteredBeltLogs,
    filteredIntrusionLogs,
    // KPI
    beltStats,
    intrusionStats,
    // 操作
    updateLogStatus,
    setFilterParams,
    resetFilters,
    exportLogs,
  }
})

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

// ============== 小工具：懒加载其它 Store（避免循环引用） ==============
const _lazy = (storeKey, getter) => {
  let cached = null
  return () => {
    if (cached) return cached
    try {
      if (window.__VA_PINIA__) {
        cached = getter(window.__VA_PINIA__)
        return cached
      }
    } catch (_) {}
    return null
  }
}
const getPersonnelStore = _lazy('personnel', (pinia) => {
  const { usePersonnelStore } = require('./usePersonnelStore')
  return usePersonnelStore(pinia)
})
const getLogsStore = _lazy('logs', (pinia) => {
  const { useLogsStore } = require('./useLogsStore')
  return useLogsStore(pinia)
})

/**
 * 语音 Agent 桥接 Store
 * 负责连接语音识别系统与前端页面的响应式交互
 * 同时通过 window.VoiceAgentBridge 暴露全局标准接口
 */
export const useVoiceAgentStore = defineStore('voiceAgent', () => {
  // ========== 响应式状态 ==========
  // 1. 页面导航状态
  const currentRouteName = ref('home')

  // 2. 项目区域坐标配置（与 Project.vue 双向绑定）
  const zoneConfigs = ref({
    SITE: {
      id: 'SITE',
      name: '施工区域（全域父区域）',
      note: '进场缓冲 3s，包含所有子区域',
      priority: 0,
      X1: -53.263, Y1: 0, Z1: -39.281,
      X2: 24.757, Y2: 20, Z2: 19.964
    },
    HIGH: {
      id: 'HIGH',
      name: '高空作业区域',
      note: '进场后触发 120s 安全带 AI 检测算法倒计时',
      priority: 2,
      X1: -37.7, Y1: 0, Z1: -27.4,
      X2: 9.2, Y2: 15, Z2: 8.1
    },
    GUARDED: {
      id: 'GUARDED',
      name: '临边区域（有护栏）',
      note: '管理人员黄色提示，普通工作人员静默',
      priority: 1,
      X1: -49.4, Y1: 0, Z1: -39.281,
      X2: 20.9, Y2: 5, Z2: -30.4
    },
    UNGUARDED: {
      id: 'UNGUARDED',
      name: '临边区域（无护栏，高危）',
      note: '最高优先级驱离告警，任何人员进入立即报警',
      priority: 3,
      X1: -49.4, Y1: 0, Z1: 11.1,
      X2: 20.9, Y2: 5, Z2: 19.964
    }
  })

  // 3. 3D 飞行目标（Home.vue 监听该字段变化触发飞行）
  const flyTarget = ref(null) // { x, y, z, workerId }

  // 4. 项目信息（Project.vue 双向绑定）
  const projectInfo = ref({
    name: '示例工地 A',
    safetyManager: '人员03',
    phone: '未公开',
    overview: '总建筑面积约 28 万㎡，包含 2 栋超高层塔楼（58F/46F）、4 层商业裙房及 3 层地下车库。采用智慧工地平台，集成 UWB 高精度人员定位、AI 视频行为分析、电子围栏驱离等系统。'
  })

  // 5. 已注册的回调函数列表
  const commandCallbacks = ref([])

  // ========== 内部工具：显示 AI 指令执行提示 ==========
  const notify = (msg, type = 'success') => {
    const text = `[AI语音Agent] 已成功执行指令：${msg}`
    try {
      ElMessage({
        message: text,
        type: type,
        showClose: true,
        duration: 3500,
        offset: 80,
        grouping: true
      })
    } catch (e) {
      console.log('[VoiceAgent]', text)
    }
    // 广播给所有注册的回调
    commandCallbacks.value.forEach(cb => {
      try { cb({ msg, type, time: Date.now() }) } catch (_) {}
    })
  }

  // ========== 接口 1：页面导航控制 ==========
  const pageMap = {
    home: '/home',
    project: '/project',
    analysis: '/analysis',
    logs: '/logs',
    device: '/device',
    personnel: '/personnel'
  }

  const navigateTo = (pageName) => {
    const path = pageMap[pageName]
    if (!path) {
      notify(`未知页面：${pageName}`, 'warning')
      return false
    }
    currentRouteName.value = pageName
    try {
      const router = window.__VA_ROUTER__
      if (router) {
        router.push(path)
        notify(`导航到 "${pageName}" 页面`)
        return true
      } else {
        // Router 未挂载时使用 hash 直跳作为兜底
        window.location.hash = '#' + path
        notify(`导航到 "${pageName}" 页面 (hash fallback)`)
        return true
      }
    } catch (e) {
      notify(`导航失败：${e.message}`, 'error')
      return false
    }
  }

  // ========== 接口 2：表单（区域坐标）增删改查 ==========
  const updateProjectZoneCoord = (zoneId, coordKey, value) => {
    const zone = zoneConfigs.value[zoneId]
    if (!zone) {
      notify(`未找到区域：${zoneId}`, 'error')
      return false
    }
    if (!(coordKey in zone)) {
      notify(`区域 ${zoneId} 不支持字段：${coordKey}`, 'warning')
      return false
    }
    const numVal = Number(value)
    if (['X1', 'Y1', 'Z1', 'X2', 'Y2', 'Z2'].includes(coordKey) && (!isFinite(numVal) || isNaN(numVal))) {
      notify(`${coordKey} 必须是数字，收到：${value}`, 'error')
      return false
    }
    zone[coordKey] = ['X1', 'Y1', 'Z1', 'X2', 'Y2', 'Z2'].includes(coordKey) ? numVal : value
    notify(`更新区域 [${zoneId}] 字段 ${coordKey} = ${zone[coordKey]}`)
    return true
  }

  const setProjectInfo = (key, value) => {
    if (key in projectInfo.value) {
      projectInfo.value[key] = value
      notify(`更新项目信息 ${key}`)
      return true
    }
    notify(`未知项目字段：${key}`, 'warning')
    return false
  }

  // ========== 接口 3：3D 大屏视角飞行事件 ==========
  const triggerFlyTo = (x, y, z, workerId) => {
    const nx = Number(x), ny = Number(y), nz = Number(z)
    if (![nx, ny, nz].every(isFinite)) {
      notify(`飞行坐标无效：(${x},${y},${z})`, 'error')
      return false
    }
    const payload = { x: nx, y: ny, z: nz, workerId: workerId || null, ts: Date.now() }
    flyTarget.value = payload
    // 如果 Home.vue 已挂载了全局飞行回调，则立即调用
    if (typeof window.__VA_FLY_TO__ === 'function') {
      try {
        window.__VA_FLY_TO__(nx, ny, nz, workerId)
      } catch (e) {}
    }
    notify(`飞行至违规点 (${nx.toFixed(2)},${ny.toFixed(2)},${nz.toFixed(2)})`)
    return true
  }

  // ========== 接口 4：语音控制回调广播注册 ==========
  const onCommandExecuted = (callback) => {
    if (typeof callback !== 'function') return () => {}
    commandCallbacks.value.push(callback)
    // 返回取消注册函数
    return () => {
      const idx = commandCallbacks.value.indexOf(callback)
      if (idx >= 0) commandCallbacks.value.splice(idx, 1)
    }
  }

  // ========== 接口 5：工程日志查询（语音触发） ==========
  /**
   * queryLogs(params)
   * params 示例：
   *   { name: '张三', type: 'belt',        // type: belt=安全带, intrusion=闯入, both=全部
   *     status: 'pending', severity: 'high',
   *     dateRange: ['2024-01-01','2024-01-31'] }
   */
  const queryLogs = (params = {}) => {
    // 1. 先跳到工程日志页
    navigateTo('logs')

    // 2. 延迟一点等页面 mounted，再设置筛选与 Tab
    setTimeout(() => {
      const ls = getLogsStore()
      if (ls) {
        const filterParams = {}
        if (params.name) filterParams.searchName = params.name
        if (params.status) filterParams.filterStatus = params.status
        if (params.severity) filterParams.filterSeverity = params.severity
        if (params.dateRange) filterParams.dateRange = params.dateRange
        ls.setFilterParams(filterParams)

        // 3. Tab 切换
        const logTab = params.type === 'intrusion' ? 'intrusion'
          : params.type === 'belt' ? 'belt' : null
        if (logTab) {
          try {
            if (typeof window.__VA_LOGS_UI__?.setTab === 'function') {
              window.__VA_LOGS_UI__.setTab(logTab)
            } else if (typeof window.__VA_LOGS_UI__?.setActiveTab === 'function') {
              window.__VA_LOGS_UI__.setActiveTab(logTab)
            }
          } catch (_) {}
        }

        const descBits = []
        if (params.name) descBits.push(`姓名【${params.name}】`)
        if (logTab) descBits.push(logTab === 'belt' ? '安全带违规' : '区域闯入')
        if (params.status) descBits.push(`状态【${ls.getStatusMeta?.(params.status)?.text || params.status}】`)
        notify(`日志查询：${descBits.length ? descBits.join(' · ') : '全部日志'} 筛选已应用`)
        return true
      } else {
        notify('日志查询：Logs Store 暂未就绪，将在进入页面后自动生效', 'warning')
        // 兜底：下一轮再试
        setTimeout(() => {
          const ls2 = getLogsStore()
          if (ls2) {
            const fp = {}
            if (params.name) fp.searchName = params.name
            if (params.status) fp.filterStatus = params.status
            if (params.severity) fp.filterSeverity = params.severity
            if (params.dateRange) fp.dateRange = params.dateRange
            ls2.setFilterParams(fp)
            const logTab = params.type === 'intrusion' ? 'intrusion' : params.type === 'belt' ? 'belt' : null
            if (logTab) window.__VA_LOGS_UI__?.setTab?.(logTab)
          }
        }, 800)
        return true
      }
    }, 350)
    return true
  }

  // ========== 接口 6：语音快速新增人员 ==========
  /**
   * addPersonnel(personData)
   * personData 示例：
   *   { name: '新员工', employeeId: 'EMP015', type: 'worker',
   *     workType: '架子工', phone: '未公开' }
   */
  const addPersonnel = (personData = {}) => {
    if (!personData || !personData.name) {
      notify('新增人员失败：缺少姓名参数', 'error')
      return false
    }
    // 1. 跳到人员管理页
    navigateTo('personnel')

    setTimeout(() => {
      const ps = getPersonnelStore()
      if (!ps) {
        notify('新增人员：Personnel Store 暂未就绪，将在下一轮重试', 'warning')
        setTimeout(() => {
          const ps2 = getPersonnelStore()
          if (ps2) doAddPersonnel(ps2, personData)
        }, 800)
        return
      }
      doAddPersonnel(ps, personData)
    }, 350)
    return true
  }
  const doAddPersonnel = (ps, data) => {
    try {
      const payload = {
        name: data.name,
        employeeId: data.employeeId || `EMP${Date.now().toString().slice(-4)}`,
        type: data.type === 'manager' ? 'manager' : 'worker',
        workType: data.workType || '普通作业',
        phone: data.phone || '',
        complianceStatus: 'normal',
        beltStatus: 'worn',
        deviceId: '',
        ...data
      }
      ps.addPersonnel(payload)
      notify(`✅ 新增人员成功：${payload.name}（工号 ${payload.employeeId}）`)
      return true
    } catch (e) {
      notify(`新增人员失败：${e.message}`, 'error')
      return false
    }
  }

  // ========== 接口 7：语音导出日志报表 ==========
  /**
   * exportLogs(type)
   *   type: 'belt' | 'intrusion' | 'both'  默认 both
   */
  const exportLogs = (type = 'both') => {
    // 1. 跳到日志页
    navigateTo('logs')

    setTimeout(() => {
      const t = type === 'intrusion' || type === 'belt' ? type : 'both'
      // 优先调用 UI 层导出函数（会有 ElMessage 提示）
      if (window.__VA_LOGS_UI__ && typeof window.__VA_LOGS_UI__.handleExport === 'function') {
        window.__VA_LOGS_UI__.handleExport(t)
        notify(`📤 正在导出${t === 'both' ? '全部' : t === 'belt' ? '安全带违规' : '区域闯入'}日志报表`)
        return true
      }
      // 兜底：直接走 Store 导出
      const ls = getLogsStore()
      if (ls && typeof ls.exportLogs === 'function') {
        ls.exportLogs(t)
        notify(`📤 日志报表导出成功（${t === 'both' ? '全部' : t === 'belt' ? '安全带' : '区域闯入'}）`)
        return true
      }
      notify('导出失败：Logs 页面尚未加载，请稍后重试', 'warning')
      return false
    }, 400)
    return true
  }

  // ========== 对外返回 ==========
  return {
    // 状态
    currentRouteName,
    zoneConfigs,
    flyTarget,
    projectInfo,
    // 接口
    navigateTo,
    updateProjectZoneCoord,
    setProjectInfo,
    triggerFlyTo,
    onCommandExecuted,
    notify,
    // 新增：日志 / 人员 / 导出
    queryLogs,
    addPersonnel,
    exportLogs
  }
})

/**
 * 在 window 上挂载全局标准接口，供外部语音识别 Agent 直接调用
 * 接口契约：
 *   1. navigateTo(pageName: 'home' | 'project' | 'analysis' | 'logs' | 'device' | 'personnel')
 *   2. updateProjectZoneCoord(zoneId: 'SITE'|'HIGH'|'GUARDED'|'UNGUARDED', coordKey: 'X1'|'Y1'|'Z1'|'X2'|'Y2'|'Z2', value: number)
 *   3. triggerFlyTo(x: number, y: number, z: number, workerId?: string)
 *   4. onCommandExecuted(callback: (ev:{msg,type,time})=>void): 取消函数
 *   5. queryLogs(params?: { name?, type?: 'belt'|'intrusion'|'both', status?, severity?, dateRange? })
 *   6. addPersonnel(personData: { name, employeeId?, type?, workType?, phone?, ... })
 *   7. exportLogs(type?: 'belt' | 'intrusion' | 'both')
 */
if (typeof window !== 'undefined') {
  window.VoiceAgentBridge = {
    navigateTo: (...args) => {
      const store = getOrCreateStore()
      return store.navigateTo(...args)
    },
    updateProjectZoneCoord: (...args) => {
      const store = getOrCreateStore()
      return store.updateProjectZoneCoord(...args)
    },
    triggerFlyTo: (...args) => {
      const store = getOrCreateStore()
      return store.triggerFlyTo(...args)
    },
    onCommandExecuted: (...args) => {
      const store = getOrCreateStore()
      return store.onCommandExecuted(...args)
    },
    // ========== 新增三个语音接口 ==========
    queryLogs: (...args) => {
      const store = getOrCreateStore()
      return (store.queryLogs || (() => false))(...args)
    },
    addPersonnel: (...args) => {
      const store = getOrCreateStore()
      return (store.addPersonnel || (() => false))(...args)
    },
    exportLogs: (...args) => {
      const store = getOrCreateStore()
      return (store.exportLogs || (() => false))(...args)
    }
  }
  // 兼容别名，便于调试
  window.VAB = window.VoiceAgentBridge
}

/**
 * 获取 Pinia Store 实例的小工具
 * 避免 store 在未安装 Pinia 时初始化失败（例如 <script> 阶段早于 app.use(pinia)）
 */
function getOrCreateStore () {
  if (window.__VA_PINIA_STORE__) return window.__VA_PINIA_STORE__
  try {
    // 延迟引入 pinia（使用全局 __VA_PINIA__ 已挂载的实例）
    if (window.__VA_PINIA__) {
      const store = useVoiceAgentStore(window.__VA_PINIA__)
      window.__VA_PINIA_STORE__ = store
      return store
    }
  } catch (_) {}
  // 当 Pinia 尚未准备好时，使用内存对象做降级响应
  if (!window.__VA_STUB__) {
    const stub = makeStub()
    window.__VA_STUB__ = stub
  }
  return window.__VA_STUB__
}

function makeStub () {
  const state = {
    zoneConfigs: {
      SITE: { X1: -53.263, Y1: 0, Z1: -39.281, X2: 24.757, Y2: 20, Z2: 19.964 },
      HIGH: { X1: -37.7, Y1: 0, Z1: -27.4, X2: 9.2, Y2: 15, Z2: 8.1 },
      GUARDED: { X1: -49.4, Y1: 0, Z1: -39.281, X2: 20.9, Y2: 5, Z2: -30.4 },
      UNGUARDED: { X1: -49.4, Y1: 0, Z1: 11.1, X2: 20.9, Y2: 5, Z2: 19.964 }
    },
    flyTarget: null,
    cbs: []
  }
  const notify = (msg, type = 'success') => {
    try {
      const { ElMessage } = require('element-plus')
      ElMessage({ message: `[AI语音Agent] 已成功执行指令：${msg}`, type, showClose: true, duration: 3500, offset: 80, grouping: true })
    } catch (_) {}
    state.cbs.forEach(cb => { try { cb({ msg, type, time: Date.now() }) } catch (_) {} })
  }
  // ========== Stub 降级：日志 / 人员 ==========
  const STATUS_TEXT = { pending: '未处置', alarmed: '已警报提醒', manual: '人工处置', ignored: '已忽略', reviewed: '复核通过' }
  return {
    navigateTo (pageName) {
      const m = { home: '/home', project: '/project', analysis: '/analysis', logs: '/logs', device: '/device', personnel: '/personnel' }
      if (!m[pageName]) return false
      window.location.hash = '#' + m[pageName]
      notify(`导航到 ${pageName}`)
      return true
    },
    updateProjectZoneCoord (zoneId, coordKey, value) {
      const zone = state.zoneConfigs[zoneId]
      if (!zone || !(coordKey in zone)) return false
      const num = Number(value)
      if (isFinite(num)) zone[coordKey] = num
      notify(`更新 [${zoneId}].${coordKey} = ${zone[coordKey]}`)
      return true
    },
    triggerFlyTo (x, y, z, workerId) {
      state.flyTarget = { x, y, z, workerId, ts: Date.now() }
      if (typeof window.__VA_FLY_TO__ === 'function') {
        try { window.__VA_FLY_TO__(Number(x), Number(y), Number(z), workerId) } catch (_) {}
      }
      notify(`飞行至 (${x},${y},${z})`)
      return true
    },
    onCommandExecuted (cb) {
      if (typeof cb !== 'function') return () => {}
      state.cbs.push(cb)
      return () => {
        const i = state.cbs.indexOf(cb)
        if (i >= 0) state.cbs.splice(i, 1)
      }
    },
    // === Stub: queryLogs（降级：仅导航 + 尝试设置 UI 层参数） ===
    queryLogs (params = {}) {
      window.location.hash = '#/logs'
      setTimeout(() => {
        const bits = []
        if (params.name) bits.push(`姓名【${params.name}】`)
        if (params.type) bits.push(params.type === 'intrusion' ? '区域闯入' : params.type === 'belt' ? '安全带违规' : '')
        if (params.status) bits.push(`状态【${STATUS_TEXT[params.status] || params.status}】`)
        // 尝试触发 Logs UI 的 setTab / 筛选
        try {
          if (params.type && window.__VA_LOGS_UI__?.setTab) {
            window.__VA_LOGS_UI__.setTab(params.type === 'intrusion' ? 'intrusion' : 'belt')
          }
        } catch (_) {}
        notify(`日志查询筛选已应用：${bits.join(' · ') || '全部日志'}`)
      }, 400)
      return true
    },
    // === Stub: addPersonnel（降级：导航 + 内存提示） ===
    addPersonnel (data = {}) {
      if (!data?.name) { notify('新增人员失败：缺少姓名', 'error'); return false }
      window.location.hash = '#/personnel'
      setTimeout(() => {
        const eid = data.employeeId || `EMP${Date.now().toString().slice(-4)}`
        notify(`✅ 人员资料已接收：${data.name}（工号 ${eid}），请在人员管理中确认保存`)
      }, 400)
      return true
    },
    // === Stub: exportLogs（降级：导航 + 尝试调用 UI 导出） ===
    exportLogs (type = 'both') {
      window.location.hash = '#/logs'
      setTimeout(() => {
        const t = type === 'belt' || type === 'intrusion' ? type : 'both'
        if (window.__VA_LOGS_UI__?.handleExport) {
          window.__VA_LOGS_UI__.handleExport(t)
        }
        notify(`📤 正在导出${t === 'both' ? '全部' : t === 'belt' ? '安全带违规' : '区域闯入'}日志报表`)
      }, 450)
      return true
    },
    get zoneConfigs () { return state.zoneConfigs },
    get flyTarget () { return state.flyTarget }
  }
}

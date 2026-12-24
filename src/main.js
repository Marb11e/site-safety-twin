import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './style.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { useVoiceAgentStore } from './stores/voiceAgent'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(ElementPlus)

// 全局注册 Element Plus 图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')

// ========== Voice Agent Bridge 依赖注入 ==========
// 将 Pinia 与 Router 实例暴露给 window，使 voiceAgent.js 中的 Bridge 能正确调用
window.__VA_PINIA__ = pinia
window.__VA_ROUTER__ = router

// 初始化 Store（此时 Pinia 已挂载，能够得到响应式实例）
try {
  const va = useVoiceAgentStore(pinia)
  window.__VA_PINIA_STORE__ = va
  // 路由变化时同步 currentRouteName
  router.afterEach((to) => {
    const map = {
      '/home': 'home',
      '/project': 'project',
      '/analysis': 'analysis',
      '/logs': 'logs',
      '/device': 'device',
      '/personnel': 'personnel'
    }
    if (map[to.path]) {
      va.currentRouteName = map[to.path]
    }
  })
  console.log('[VoiceAgent] 桥接初始化完成，window.VoiceAgentBridge =', window.VoiceAgentBridge ? 'OK' : 'MISSING')
} catch (e) {
  console.warn('[VoiceAgent] Store 初始化降级为 stub 模式：', e.message)
}

<template>
  <!-- 悬浮式底部导航：默认隐藏于视口外，仅保留底部极窄触发条；hover 滑出，离开 300ms 后滑回 -->
  <div class="nav-dock" @mouseenter="showNav" @mouseleave="scheduleHide">
    <nav class="nav-panel" :class="{ 'is-visible': isNavVisible }">
    <div class="max-w-7xl mx-auto px-4">
      <div class="bg-nav-bg/95 backdrop-blur-sm border-t border-tech-blue/20 rounded-t-2xl shadow-[0_-4px_30px_rgba(0,210,255,0.15)]">
        <div class="flex justify-around items-center h-20">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="nav-item flex flex-col items-center justify-center w-full h-full transition-all duration-300"
            :class="{ 'active': isActive(item.path) }"
          >
            <div class="icon-wrapper mb-1">
              <svg
                v-if="item.icon === 'home'"
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              <svg
                v-else-if="item.icon === 'users'"
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <svg
                v-else-if="item.icon === 'monitor'"
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
              <svg
                v-else-if="item.icon === 'file-text'"
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
              <svg
                v-else-if="item.icon === 'folder'"
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
              <svg
                v-else-if="item.icon === 'brain'"
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-.66 3.76 2.5 2.5 0 0 0 3.76.66 2.5 2.5 0 0 0 .66-3.76 2.5 2.5 0 0 0-.84-.92z"/>
                <path d="M12 19.5a2.5 2.5 0 0 0 4.96.46 2.5 2.5 0 0 0 .66-3.76 2.5 2.5 0 0 0-3.76-.66 2.5 2.5 0 0 0-.66 3.76 2.5 2.5 0 0 0 .84.92z"/>
                <path d="M15.5 8.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-.66 3.76 2.5 2.5 0 0 0 3.76.66 2.5 2.5 0 0 0 .66-3.76 2.5 2.5 0 0 0-.84-.92z"/>
                <path d="M8.5 15.5a2.5 2.5 0 0 0 4.96.46 2.5 2.5 0 0 0 .66-3.76 2.5 2.5 0 0 0-3.76-.66 2.5 2.5 0 0 0-.66 3.76 2.5 2.5 0 0 0 .84.92z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <span class="text-xs font-medium">{{ item.title }}</span>
          </router-link>
        </div>
      </div>
    </div>
    </nav>
    <!-- 底部边缘常驻触发条（极窄，不占用布局空间） -->
    <div class="nav-trigger"><span class="nav-trigger-arrow"></span></div>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const navItems = [
  { path: '/home', title: '首页', icon: 'home' },
  { path: '/project', title: '项目管理', icon: 'folder' },
  { path: '/personnel', title: '人员管理', icon: 'users' },
  { path: '/device', title: '设备管理', icon: 'monitor' },
  { path: '/logs', title: '工程日志', icon: 'file-text' },
  { path: '/analysis', title: 'AI安全分析', icon: 'brain' }
]

const isActive = (path) => {
  return route.path === path
}

// 悬浮显隐：单一布尔状态驱动，mouseenter 立即取消待隐藏，mouseleave 延迟 300ms 滑出
const isNavVisible = ref(false)
let hideTimer = null

const showNav = () => {
  clearTimeout(hideTimer)
  isNavVisible.value = true
}
const scheduleHide = () => {
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    isNavVisible.value = false
  }, 300)
}

onUnmounted(() => clearTimeout(hideTimer))
</script>

<style scoped>
/* ============ 悬浮隐藏/滑出机制（纯 transform，不引发重排） ============ */
.nav-dock {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  pointer-events: none; /* 空区域不挡操作，仅触发条与面板可交互 */
}

.nav-panel {
  pointer-events: auto;
  transform: translateY(100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}

.nav-panel.is-visible {
  transform: translateY(0);
}

.nav-trigger {
  pointer-events: auto;
  height: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: linear-gradient(90deg, transparent, rgba(0, 210, 255, 0.55), transparent);
  box-shadow: 0 0 10px rgba(0, 210, 255, 0.45);
}

.nav-trigger-arrow {
  width: 0;
  height: 0;
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-bottom: 5px solid rgba(0, 210, 255, 0.75);
  filter: drop-shadow(0 0 4px rgba(0, 210, 255, 0.8));
}

.nav-item {
  color: rgba(255, 255, 255, 0.5);
  position: relative;
}

.nav-item:hover {
  color: rgba(0, 210, 255, 0.8);
}

.nav-item.active {
  color: #00d2ff;
}

.nav-item.active .icon-wrapper {
  animation: pulse-glow 2s ease-in-out infinite;
  filter: drop-shadow(0 0 8px rgba(0, 210, 255, 0.8));
}

@keyframes pulse-glow {
  0%, 100% {
    filter: drop-shadow(0 0 8px rgba(0, 210, 255, 0.8));
  }
  50% {
    filter: drop-shadow(0 0 16px rgba(0, 210, 255, 1));
  }
}

.nav-item.active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, transparent, #00d2ff, transparent);
  border-radius: 2px;
}

.nav-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, #00d2ff, transparent);
  border-radius: 2px;
  transition: width 0.3s ease;
}

.nav-item:hover::before {
  width: 30px;
}
</style>

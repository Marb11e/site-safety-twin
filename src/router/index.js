import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: {
      title: '首页',
      icon: 'home'
    }
  },
  {
    path: '/personnel',
    name: 'Personnel',
    component: () => import('@/views/Personnel.vue'),
    meta: {
      title: '人员管理',
      icon: 'users'
    }
  },
  {
    path: '/device',
    name: 'Device',
    component: () => import('@/views/Device.vue'),
    meta: {
      title: '设备管理',
      icon: 'monitor'
    }
  },
  {
    path: '/logs',
    name: 'Logs',
    component: () => import('@/views/Logs.vue'),
    meta: {
      title: '工程日志',
      icon: 'file-text'
    }
  },
  {
    path: '/project',
    name: 'Project',
    component: () => import('@/views/Project.vue'),
    meta: {
      title: '项目管理',
      icon: 'folder'
    }
  },
  {
    path: '/analysis',
    name: 'AiAnalysis',
    component: () => import('@/views/AiAnalysis.vue'),
    meta: {
      title: 'AI安全分析',
      icon: 'brain'
    }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = `施工现场行为安全风险监控系统 - ${to.meta.title}`
  }
  next()
})

export default router

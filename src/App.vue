<template>
  <div class="app-container">
    <div class="content-wrapper" :class="{ 'home-page': isHomePage }">
      <router-view />
    </div>
    <BottomNav />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'

const route = useRoute()
const isHomePage = computed(() => route.path === '/home')
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

body {
  background: linear-gradient(135deg, #030d26 0%, #0a1628 50%, #030d26 100%);
  font-family: 'Microsoft YaHei', 'PingFang SC', sans-serif;
}

#app {
  width: 100%;
  height: 100%;
}

.app-container {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  flex: 1;
  overflow-y: auto;
  /* 底部导航为 hover 悬浮覆盖层，默认隐藏且不占用布局空间，避免图表 resize 抖动 */
  padding-bottom: 0;
}

.content-wrapper.home-page {
  overflow-y: hidden;
}

.content-wrapper::-webkit-scrollbar {
  width: 6px;
}

.content-wrapper::-webkit-scrollbar-track {
  background: rgba(0, 210, 255, 0.05);
}

.content-wrapper::-webkit-scrollbar-thumb {
  background: rgba(0, 210, 255, 0.3);
  border-radius: 3px;
}

.content-wrapper::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 210, 255, 0.5);
}
</style>

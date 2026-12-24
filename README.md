# 施工安全数字孪生 · 告警与人员定位

从一条安全带违规或区域闯入告警出发，在管廊示意图定位人员，再到工程日志核对处置状态。

**团队项目 · 我的工作**　负责管廊参数化建模，参与 Web 大屏、状态联动、系统集成和现场测试。本仓库展示前端，传感器和模型训练属于团队工作。

![告警定位大屏](docs/dashboard.png)

## 架构流程

```mermaid
flowchart LR
  A[模拟告警流] --> B[告警中心]
  B -->|点击定位| C[Home.vue]
  C -->|同源 postMessage| D[离线管廊示意图]
  E[Pinia 台账] --> F[人员与设备绑定]
  G[示例日志] --> H[筛选与处置]
  H --> I[CSV 导出]
```

## 本地复现

用 Node.js 22 或 24 和 npm，在终端执行以下命令。本次验证使用 Node.js 24 和 npm 10。

```sh
git clone https://github.com/Marb11e/site-safety-twin.git
cd site-safety-twin
npm ci
npm test
npm run build
npm start
```

打开本地地址，在左侧点击一条告警，观察橙色标记、人员编号和 XYZ 坐标。将鼠标移到屏幕下沿打开导航，也可在地址末尾使用 `#/logs`、`#/device` 和 `#/personnel`。进入 `#/project` 可修改区域边界并预览各区域的中心点。建议桌面宽屏查看。

## 关键设计取舍

- [告警流](src/composables/useAlarmStream.ts)预置 8 条事件，每 5–9 秒加入一条，保留最近 24 条。首页指标、设备台账、工程日志和分析报告使用不同的模拟数据，不能据此推断现场合规率或模型精度。
- [首页](src/views/Home.vue)保留定位消息，公开版用[本地 SVG 视图](public/bimbase-view.html)替代需要认证的 BIMBase 三维场景。该示意图只演示坐标联动。未接入云端模型、现场相机、蜂鸣器或真实传感器。
- [日志状态](src/stores/useLogsStore.js)在内存中更新，刷新会重置。筛选无匹配时只导出表头，导出备注中的公式前缀按文本处理。

## Demo 与报告

[告警定位大屏](docs/dashboard.png) · [工程日志](docs/logs.png) · [设备台账](docs/device.png) · [区域中心标定](docs/zones.png)

[设备绑定测试](test/personnel.test.js) · [处置与导出测试](test/logs.test.js) · [路由表](src/router/index.js)

[全部项目](https://github.com/Marb11e) · [作品集 PDF](https://github.com/Marb11e/Marb11e/blob/main/docs/portfolio.pdf)

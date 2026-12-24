export interface SitePhoto {
  id: string
  url: string
  location: string
  timestamp: string
}

// 离线版共用 public 目录内的区域示意图。
const localPhoto = () => '/zone.svg'

export const sitePhotos: SitePhoto[] = [
  {
    id: 'site-01',
    url: localPhoto(),
    location: 'DEMO-01 · 塔吊作业区全景',
    timestamp: '2026-09-16 14:28:06'
  },
  {
    id: 'site-02',
    url: localPhoto(),
    location: 'DEMO-07 · 高空搭设作业面',
    timestamp: '2026-09-16 14:25:41'
  },
  {
    id: 'site-03',
    url: localPhoto(),
    location: 'DEMO-12 · 基坑临边监测点',
    timestamp: '2026-09-16 14:21:17'
  },
  {
    id: 'site-04',
    url: localPhoto(),
    location: 'DEMO-05 · 材料堆放与加工区',
    timestamp: '2026-09-16 14:17:52'
  }
]

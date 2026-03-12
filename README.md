# SleepLog / 困意追踪器

这是 `SleepLog` 的 React 正式项目版本，已从原型目录 `../sleeplog-mvp` 升级而来。

## 项目位置

当前正式项目放在：

```bash
/Users/helei/Desktop/openclaw/sleeplog-web
```

## 当前已实现

- React + Vite 工程化结构
- 今日概览页
- 手动新增 / 编辑 / 删除 / 撤销记录
- 今日时间轴可视化
- 柱状图 / 环形图 / 折线图
- 图表 tooltip 交互
- 图表页使用时长统计
- 排行榜隐私开关、匿名展示、点赞反馈
- 深浅色主题切换
- 本地持久化存储
- 后续 API 合同预留

## 目录结构

```text
src/
├── components/   # 通用 UI 组件
├── data/         # 种子数据与常量
├── features/     # 按业务拆分的功能逻辑
├── lib/          # 日期、指标、存储等工具
├── pages/        # 页面级容器
└── services/     # 本地 service 与未来 API 合同
```

## 本地运行

```bash
cd /Users/helei/Desktop/openclaw/sleeplog-web
npm install
npm run dev -- --host 127.0.0.1 --port 4173
```

开发预览地址：

```text
http://127.0.0.1:4173
```

## 质量检查

```bash
npm run lint
npm run build
```

## 后续接入建议

- 记录 CRUD：接后端数据库
- 排行榜：接 Redis / PostgreSQL 聚合结果
- 用户设置：接用户配置接口
- 图表使用时长：接埋点上报接口
- 设备数据：后续接 `HealthKit` 与 `Health Connect`

## GitHub 发布说明

当前代码已经完成本地正式化开发，但还没有上传到 GitHub。

你只需要再给我以下任一信息，我就可以继续帮你上传为一个全新项目：

1. 新仓库名
2. 现有空仓库 URL

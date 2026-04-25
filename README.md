# CoderPet

> 程序员桌面宠物 - 你的 AI 第二大脑

## 项目简介

CoderPet 是一款专为程序员打造的桌面 AI 智能体 + 开发者工具平台。

- **桌面宠物** - 有性格、会成长、能记住你的 AI 搭档
- **开发者工具中台** - JSON/正则/Base64 等内置工具集
- **多模态 AI 助手** - 能"看懂"你屏幕的智能体
- **本地记忆系统** - 真正懂你上下文的 AI

## 技术栈

| 层级 | 技术选型 |
|------|---------|
| 桌面框架 | Tauri v2 |
| 前端框架 | React 18 + TypeScript |
| UI | Tailwind CSS + Framer Motion |
| 状态管理 | Zustand |
| 本地数据库 | SQLite (rusqlite) |
| 向量数据库 | ChromaDB (规划中) |

## 开发

### 前置要求

- Node.js 18+
- Rust 1.70+
- Windows 10/11 或 macOS 12+

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run tauri dev
```

### 构建

```bash
npm run tauri build
```

## 项目结构

```
src/
├── components/        # React 组件
│   ├── pet/          # 宠物核心组件
│   ├── panel/        # 超级面板组件
│   ├── onboarding/   # 首次引导组件
│   ├── perception/    # 感知相关组件
│   ├── tasks/        # 任务管理组件
│   ├── tools/        # 开发者工具组件
│   └── settings/     # 设置页面组件
├── services/         # 业务逻辑服务
├── store/            # Zustand 状态管理
├── hooks/            # 自定义 React Hooks
├── types/            # TypeScript 类型定义
├── utils/            # 工具函数
└── styles/           # 全局样式
src-tauri/src/        # Rust 后端
```

## 功能路线图

- [x] MVP 核心功能 (v0.1)
  - 桌面宠物基础渲染 + 情绪动画
  - 点击交互（单击/双击/拖拽）
  - 超级面板（Alt+空格唤出）
  - 开发者工具（JSON/正则/Base64）
  - 日视图任务管理
  - 本地记忆系统
  - 桌面感知（截图 + AI 分析）
- [ ] 成长版本 (v0.2)
  - 宠物升级系统
  - 周/月视图
  - AI 增强工具
- [ ] 正式版 (v1.0)
  - AI 科技资讯
  - 番茄钟
  - 插件系统

## License

MIT

# 个人作品集网站 — 设计文档

## 概述

单页滚动式个人作品集网站，深色极简风格，展示个人信息、技能、项目和联系方式。

## 技术选型

| 项目 | 选择 |
|------|------|
| 框架 | React 18 + Vite |
| 样式 | 纯 CSS（无第三方 UI 库） |
| 路由 | 无（单页锚点滚动） |
| 动画 | CSS + Intersection Observer（克制优雅 fade-in） |
| 部署 | Vercel（连接 GitHub 自动部署） |

## 页面结构

单页垂直滚动，四个区块 + 导航栏 + 页脚：

```
┌─────────────────────────┐
│  Navbar（固定顶部）       │
├─────────────────────────┤
│  Hero（大标题 + 头像）    │
├─────────────────────────┤
│  About（介绍 + 技能）    │
├─────────────────────────┤
│  Projects（项目卡片网格） │
├─────────────────────────┤
│  Contact（联系方式）      │
├─────────────────────────┤
│  Footer（版权）           │
└─────────────────────────┘
```

## 视觉风格

- **配色**：极致黑 `#0c0c0c` + 纯白 `#f5f5f5`，灰色系 `#a3a3a3` / `#737373` / `#1a1a1a` 做中间层次
- **字体**：系统默认字体栈（`system-ui, -apple-system, sans-serif`）
- **卡片**：深色背景 + `1px #1a1a1a` 边框，无阴影
- **按钮**：主按钮白底黑字，次按钮描边透明底
- **技能标签**：圆角胶囊 `#1a1a1a` 底

## 组件树

```
App
├── Navbar        （position: sticky, 锚点导航）
├── Hero          （大标题、简介、头像、CTA 按钮）
├── About         （文字介绍、技能标签列表）
├── Projects      （标题 + 项目网格）
│   └── ProjectCard × N  （截图、名称、描述、技术栈、链接）
├── Contact       （邮箱、GitHub、社交媒体链接）
└── Footer        （版权信息）
```

## 数据流

所有内容数据存放于 `src/data/`，通过 JS 模块导入到组件中，无状态管理库：

- `profile.js` — 姓名、头像路径、简介、各社交链接
- `skills.js` — 技能名称数组
- `projects.js` — 项目对象数组 `{ name, image, description, tech[], link }`

用户更换内容只需编辑 `src/data/` 下三个文件。

## 动画方案

- 使用 Intersection Observer 监听区块进入视口
- 区块进入时添加 `fade-in-up` CSS 动画（opacity 0→1, translateY 20px→0）
- 卡片悬停时轻微上浮 + 边框高亮
- 导航栏滚动时背景变实（blur + 透明度变化）
- 无花哨特效，保持克制优雅

## 响应式设计

| 断点 | 布局变化 |
|------|----------|
| ≥1024px | 项目三列，Hero 横向排列 |
| 768-1023px | 项目两列，间距缩小 |
| <768px | 单列布局，导航简化，Hero 纵向居中 |

## 项目结构

```
portfolio/
  PRD.md                  -- 产品需求文档
  AGENT.md                -- AI 助手维护说明
  index.html
  package.json
  vite.config.js
  src/
    main.jsx
    App.jsx
    App.css
    components/
      Navbar.jsx
      Hero.jsx
      About.jsx
      Projects.jsx
      ProjectCard.jsx
      Contact.jsx
      Footer.jsx
    data/
      profile.js
      skills.js
      projects.js
```

## 不做

- 不需要 React Router（单页锚点足够）
- 不需要 CSS-in-JS 或 Tailwind（纯 CSS 减少依赖）
- 不需要暗黑模式切换（已是深色主题）
- 不需要 i18n / 多语言
- 不需要 CMS / 后端
- 不需要评论系统

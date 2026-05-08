# 项目维护说明

## 技术栈
- React 18 + Vite
- 纯 CSS（CSS Variables 管理主题色）
- Vitest + Testing Library（测试）

## 项目结构
```
src/
  components/   -- 7 个 UI 组件，每个组件自带 .css 文件
  hooks/        -- useScrollAnimation（Intersection Observer）
  data/         -- profile.js, skills.js, projects.js（内容数据）
  test/         -- setup.js（测试配置）
```

## 如何修改内容
- 个人信息：编辑 `src/data/profile.js`
- 技能列表：编辑 `src/data/skills.js`
- 项目数据：编辑 `src/data/projects.js`
- 替换图片：将 `public/` 下的占位 SVG 替换为实际图片，保持文件名不变或同步修改 data 文件中的路径

## 如何添加/删除项目
在 `src/data/projects.js` 的数组中添加或删除对象即可，每条数据包含：
```js
{ id, name, description, image, tech: [], link }
```

## 设计规范
- 主色：`#0c0c0c`（背景）、`#f5f5f5`（文字）
- 灰色层级：`#a3a3a3` > `#737373` > `#525252` > `#404040`
- 边框色：`#1a1a1a`，悬浮：`#333333`
- 动画：fade-in-up（0.6s），卡片悬浮上移 4px（0.3s）
- 断点：768px（平板）、640px（手机）

## 本地开发
```bash
npm install
npm run dev        # 启动开发服务器
npx vitest run     # 运行测试
npm run build      # 生产构建
```

## 部署
- Vercel 连接 GitHub 仓库，自动部署 main 分支
- 无需额外配置（Vite 项目自动识别）

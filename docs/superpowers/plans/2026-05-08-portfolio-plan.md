# 个人作品集网站 — 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个单页滚动式个人作品集网站，深色极简风格，React + Vite 技术栈。

**Architecture:** 单页应用，七个组件垂直排列，导航栏固定顶部，Intersection Observer 驱动 fade-in 动画。数据与展示分离，个人信息/技能/项目独立存放在 `src/data/`。

**Tech Stack:** React 18, Vite, Vitest, Testing Library, 纯 CSS

---

### Task 1: 项目脚手架

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`

- [ ] **Step 1: 用 Vite 创建 React 项目**

```bash
cd C:/Users/ysc12/portfolio
npm create vite@latest . -- --template react
```

Expected: 生成 `package.json`, `vite.config.js`, `index.html`, `src/` 目录

- [ ] **Step 2: 安装依赖**

```bash
cd C:/Users/ysc12/portfolio && npm install
```

Expected: `node_modules/` 生成，无报错

- [ ] **Step 3: 清理 Vite 默认文件**

```bash
rm -f src/App.css src/index.css src/assets/react.svg public/vite.svg
```

- [ ] **Step 4: 安装测试依赖**

```bash
cd C:/Users/ysc12/portfolio && npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

- [ ] **Step 5: 配置 Vitest — 修改 `vite.config.js`**

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
})
```

- [ ] **Step 6: 创建测试 setup 文件**

Create `src/test/setup.js`:

```javascript
import '@testing-library/jest-dom'
```

- [ ] **Step 7: 验证项目能跑**

```bash
cd C:/Users/ysc12/portfolio && npm run dev
```

Expected: Vite dev server 启动，浏览器打开有 React 默认页面

- [ ] **Step 8: Commit**

```bash
cd C:/Users/ysc12/portfolio && git init && git add -A && git commit -m "chore: scaffold Vite + React project with Vitest"
```

---

### Task 2: 数据层

**Files:**
- Create: `src/data/profile.js`
- Create: `src/data/skills.js`
- Create: `src/data/projects.js`

- [ ] **Step 1: 创建 `src/data/profile.js`**

```javascript
export const profile = {
  name: 'Alex Chen',
  title: '全栈开发者',
  subtitle: '热爱构建优雅的 Web 应用',
  avatar: '/avatar-placeholder.svg',
  bio: '我是一名全栈开发者，拥有多年 Web 开发经验，专注于构建高性能、用户体验优秀的应用程序。热爱开源社区，喜欢探索新技术并将其应用于实际项目中。',
  email: 'alex@example.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
}
```

- [ ] **Step 2: 创建 `src/data/skills.js`**

```javascript
export const skills = [
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Python',
  'Go',
  'Docker',
  'PostgreSQL',
  'GraphQL',
  'AWS',
]
```

- [ ] **Step 3: 创建 `src/data/projects.js`**

```javascript
export const projects = [
  {
    id: 'project-1',
    name: '电商平台',
    description: '全栈电商平台，支持商品浏览、购物车和订单管理。',
    image: '/projects/placeholder-1.svg',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    link: 'https://github.com',
  },
  {
    id: 'project-2',
    name: '任务管理工具',
    description: '团队协作任务看板，支持拖拽排序和实时更新。',
    image: '/projects/placeholder-2.svg',
    tech: ['TypeScript', 'Go', 'Docker'],
    link: 'https://github.com',
  },
  {
    id: 'project-3',
    name: '数据分析仪表盘',
    description: '交互式数据可视化仪表盘，支持自定义图表和导出。',
    image: '/projects/placeholder-3.svg',
    tech: ['Python', 'React', 'GraphQL'],
    link: 'https://github.com',
  },
]
```

- [ ] **Step 4: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add data layer with placeholder content"
```

---

### Task 3: 占位图片

**Files:**
- Create: `public/avatar-placeholder.svg`
- Create: `public/projects/placeholder-1.svg`
- Create: `public/projects/placeholder-2.svg`
- Create: `public/projects/placeholder-3.svg`

- [ ] **Step 1: 创建占位头像 `public/avatar-placeholder.svg`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <rect width="200" height="200" fill="#1a1a1a"/>
  <circle cx="100" cy="80" r="40" fill="#404040"/>
  <ellipse cx="100" cy="170" rx="60" ry="30" fill="#404040"/>
</svg>
```

- [ ] **Step 2: 创建占位项目图片**

```bash
mkdir -p public/projects
```

Create `public/projects/placeholder-1.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
  <rect width="600" height="340" fill="#141414"/>
  <rect x="40" y="40" width="200" height="16" rx="4" fill="#2a2a2a"/>
  <rect x="40" y="68" width="320" height="12" rx="4" fill="#1e1e1e"/>
  <rect x="40" y="120" width="520" height="140" rx="8" fill="#1a1a1a"/>
  <rect x="40" y="276" width="80" height="24" rx="12" fill="#0a192f"/>
  <rect x="132" y="276" width="60" height="24" rx="12" fill="#0a192f"/>
  <rect x="204" y="276" width="70" height="24" rx="12" fill="#0a192f"/>
</svg>
```

Create `public/projects/placeholder-2.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
  <rect width="600" height="340" fill="#141414"/>
  <rect x="40" y="40" width="180" height="16" rx="4" fill="#2a2a2a"/>
  <rect x="40" y="68" width="280" height="12" rx="4" fill="#1e1e1e"/>
  <rect x="40" y="100" width="250" height="180" rx="8" fill="#1a1a1a"/>
  <rect x="310" y="100" width="250" height="80" rx="8" fill="#1a1a1a"/>
  <rect x="310" y="196" width="250" height="84" rx="8" fill="#1a1a1a"/>
  <rect x="40" y="296" width="100" height="24" rx="12" fill="#0a192f"/>
  <rect x="152" y="296" width="50" height="24" rx="12" fill="#0a192f"/>
</svg>
```

Create `public/projects/placeholder-3.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
  <rect width="600" height="340" fill="#141414"/>
  <rect x="40" y="40" width="220" height="16" rx="4" fill="#2a2a2a"/>
  <rect x="40" y="68" width="300" height="12" rx="4" fill="#1e1e1e"/>
  <rect x="40" y="108" width="160" height="160" rx="8" fill="#1a1a1a"/>
  <rect x="220" y="108" width="210" height="160" rx="8" fill="#1a1a1a"/>
  <rect x="450" y="108" width="110" height="160" rx="8" fill="#1a1a1a"/>
  <rect x="40" y="284" width="80" height="24" rx="12" fill="#0a192f"/>
  <rect x="132" y="284" width="90" height="24" rx="12" fill="#0a192f"/>
  <rect x="234" y="284" width="60" height="24" rx="12" fill="#0a192f"/>
</svg>
```

- [ ] **Step 3: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add placeholder images"
```

---

### Task 4: 全局样式

**File:** Create `src/App.css`

- [ ] **Step 1: 创建 `src/App.css` 包含 CSS 变量、重置样式、排版、动画**

```css
/* === CSS Variables === */
:root {
  --bg-primary: #0c0c0c;
  --bg-secondary: #141414;
  --bg-card: #0c0c0c;
  --border: #1a1a1a;
  --border-hover: #333333;
  --text-primary: #f5f5f5;
  --text-secondary: #a3a3a3;
  --text-muted: #737373;
  --text-dim: #525252;
  --accent: #f5f5f5;
  --tag-bg: #1a1a1a;
  --tag-text: #d4d4d4;
  --max-width: 1100px;
  --nav-height: 56px;
}

/* === Reset === */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: var(--nav-height);
}

body {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  max-width: 100%;
  display: block;
}

/* === Utility === */
.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 24px;
}

.section {
  padding: 100px 0;
  border-top: 1px solid var(--border);
}

.section-label {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.section-title {
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

/* === Fade-in animation === */
.fade-in-section {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.fade-in-section.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* === Responsive === */
@media (max-width: 768px) {
  .section {
    padding: 64px 0;
  }

  .section-title {
    font-size: 24px;
  }

  .container {
    padding: 0 16px;
  }
}
```

- [ ] **Step 2: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add global styles with CSS variables and fade-in animation"
```

---

### Task 5: useScrollAnimation Hook

**File:** Create `src/hooks/useScrollAnimation.js`

- [ ] **Step 1: 写测试 `src/hooks/useScrollAnimation.test.js`**

```javascript
import { renderHook } from '@testing-library/react'
import { useScrollAnimation } from './useScrollAnimation'

describe('useScrollAnimation', () => {
  it('returns a ref and initial isVisible as false', () => {
    const { result } = renderHook(() => useScrollAnimation())
    const [ref, isVisible] = result.current

    expect(ref).toEqual({ current: null })
    expect(isVisible).toBe(false)
  })

  it('accepts custom options', () => {
    const { result } = renderHook(() =>
      useScrollAnimation({ threshold: 0.5 })
    )
    const [, isVisible] = result.current
    expect(isVisible).toBe(false)
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/hooks/useScrollAnimation.test.js
```

Expected: FAIL (模块不存在)

- [ ] **Step 3: 实现 `src/hooks/useScrollAnimation.js`**

```javascript
import { useEffect, useRef, useState } from 'react'

export function useScrollAnimation(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, ...options }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}
```

- [ ] **Step 4: 运行测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/hooks/useScrollAnimation.test.js
```

Expected: 2 tests PASS

- [ ] **Step 5: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add useScrollAnimation hook"
```

---

### Task 6: Navbar 组件

**File:** Create `src/components/Navbar.jsx`

- [ ] **Step 1: 写测试 `src/components/Navbar.test.jsx`**

```javascript
import { render, screen } from '@testing-library/react'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  it('renders the site name', () => {
    render(<Navbar />)
    expect(screen.getByText('Alex Chen')).toBeInTheDocument()
  })

  it('renders all nav links', () => {
    render(<Navbar />)
    expect(screen.getByText('首页')).toBeInTheDocument()
    expect(screen.getByText('关于')).toBeInTheDocument()
    expect(screen.getByText('项目')).toBeInTheDocument()
    expect(screen.getByText('联系')).toBeInTheDocument()
  })

  it('nav links have correct hrefs', () => {
    render(<Navbar />)
    expect(screen.getByText('首页').closest('a')).toHaveAttribute('href', '#hero')
    expect(screen.getByText('关于').closest('a')).toHaveAttribute('href', '#about')
    expect(screen.getByText('项目').closest('a')).toHaveAttribute('href', '#projects')
    expect(screen.getByText('联系').closest('a')).toHaveAttribute('href', '#contact')
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Navbar.test.jsx
```

Expected: FAIL

- [ ] **Step 3: 实现 `src/components/Navbar.jsx`**

```javascript
import './Navbar.css'

const links = [
  { label: '首页', href: '#hero' },
  { label: '关于', href: '#about' },
  { label: '项目', href: '#projects' },
  { label: '联系', href: '#contact' },
]

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#hero" className="navbar-logo">Alex Chen</a>
        <ul className="navbar-links">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
```

- [ ] **Step 4: 实现 Navbar 样式 — `src/components/Navbar.css`**

```css
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(12, 12, 12, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  height: var(--nav-height);
}

.navbar-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 24px;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-logo {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.navbar-links {
  list-style: none;
  display: flex;
  gap: 24px;
}

.navbar-links a {
  font-size: 13px;
  color: var(--text-secondary);
  transition: color 0.2s;
}

.navbar-links a:hover {
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .navbar-links {
    gap: 16px;
  }
}
```

- [ ] **Step 5: 运行测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Navbar.test.jsx
```

Expected: 3 tests PASS

- [ ] **Step 6: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add Navbar component"
```

---

### Task 7: Hero 组件

**Files:**
- Create: `src/components/Hero.jsx`
- Create: `src/components/Hero.css`

- [ ] **Step 1: 写测试 `src/components/Hero.test.jsx`**

```javascript
import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders name and title', () => {
    render(<Hero />)
    expect(screen.getByText('Alex Chen')).toBeInTheDocument()
    expect(screen.getByText('全栈开发者')).toBeInTheDocument()
  })

  it('renders CTA buttons', () => {
    render(<Hero />)
    expect(screen.getByText('GitHub')).toBeInTheDocument()
    expect(screen.getByText('联系我')).toBeInTheDocument()
  })

  it('renders avatar image', () => {
    render(<Hero />)
    const img = screen.getByAlt('头像')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', '/avatar-placeholder.svg')
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Hero.test.jsx
```

Expected: FAIL

- [ ] **Step 3: 实现 `src/components/Hero.jsx`**

```javascript
import { profile } from '../data/profile'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Hero.css'

export function Hero() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      id="hero"
      ref={ref}
      className={`hero fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-greeting">你好，我是</p>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-subtitle">{profile.subtitle}</p>
          <div className="hero-actions">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              GitHub
            </a>
            <a href="#contact" className="btn btn-secondary">
              联系我
            </a>
          </div>
        </div>
        <div className="hero-avatar">
          <img src={profile.avatar} alt="头像" />
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: 实现 Hero 样式 — `src/components/Hero.css`**

```css
.hero {
  padding: 80px 0 60px;
}

.hero-content {
  display: flex;
  align-items: center;
  gap: 60px;
}

.hero-text {
  flex: 1;
}

.hero-greeting {
  color: var(--text-secondary);
  font-size: 14px;
  margin-bottom: 8px;
}

.hero-name {
  font-size: 48px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
  line-height: 1.1;
}

.hero-subtitle {
  font-size: 18px;
  color: var(--text-muted);
  margin-bottom: 32px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 12px;
}

.btn {
  display: inline-block;
  padding: 10px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;
  border: none;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--accent);
  color: var(--bg-primary);
}

.btn-primary:hover {
  opacity: 0.9;
}

.btn-secondary {
  border: 1px solid var(--border-hover);
  color: var(--text-primary);
  background: transparent;
}

.btn-secondary:hover {
  border-color: var(--text-muted);
}

.hero-avatar {
  flex-shrink: 0;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--border-hover);
}

.hero-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 768px) {
  .hero-content {
    flex-direction: column-reverse;
    gap: 32px;
    text-align: center;
  }

  .hero-name {
    font-size: 36px;
  }

  .hero-avatar {
    width: 120px;
    height: 120px;
  }

  .hero-actions {
    justify-content: center;
  }
}
```

- [ ] **Step 5: 运行测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Hero.test.jsx
```

Expected: 3 tests PASS

- [ ] **Step 6: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add Hero component"
```

---

### Task 8: About 组件

**Files:**
- Create: `src/components/About.jsx`
- Create: `src/components/About.css`

- [ ] **Step 1: 写测试 `src/components/About.test.jsx`**

```javascript
import { render, screen } from '@testing-library/react'
import { About } from './About'

describe('About', () => {
  it('renders section label and title', () => {
    render(<About />)
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('关于我')).toBeInTheDocument()
  })

  it('renders bio text', () => {
    render(<About />)
    expect(
      screen.getByText(/全栈开发者/)
    ).toBeInTheDocument()
  })

  it('renders skill tags', () => {
    render(<About />)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('Node.js')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/About.test.jsx
```

Expected: FAIL

- [ ] **Step 3: 实现 `src/components/About.jsx`**

```javascript
import { profile } from '../data/profile'
import { skills } from '../data/skills'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './About.css'

export function About() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      id="about"
      ref={ref}
      className={`section about fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <p className="section-label">About</p>
        <h2 className="section-title">关于我</h2>
        <p className="about-bio">{profile.bio}</p>
        <div className="skills-list">
          {skills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: 实现 About 样式 — `src/components/About.css`**

```css
.about-bio {
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.8;
  max-width: 640px;
  margin-bottom: 28px;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-tag {
  background: var(--tag-bg);
  color: var(--tag-text);
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  transition: background 0.2s;
}

.skill-tag:hover {
  background: var(--border-hover);
}
```

- [ ] **Step 5: 运行测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/About.test.jsx
```

Expected: 3 tests PASS

- [ ] **Step 6: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add About component"
```

---

### Task 9: ProjectCard 组件

**Files:**
- Create: `src/components/ProjectCard.jsx`
- Create: `src/components/ProjectCard.css`

- [ ] **Step 1: 写测试 `src/components/ProjectCard.test.jsx`**

```javascript
import { render, screen } from '@testing-library/react'
import { ProjectCard } from './ProjectCard'

const mockProject = {
  name: 'Test Project',
  description: 'A test project description',
  image: '/test.png',
  tech: ['React', 'Node.js'],
  link: 'https://example.com',
}

describe('ProjectCard', () => {
  it('renders project name and description', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('Test Project')).toBeInTheDocument()
    expect(screen.getByText('A test project description')).toBeInTheDocument()
  })

  it('renders tech tags', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Node.js')).toBeInTheDocument()
  })

  it('renders project image', () => {
    render(<ProjectCard project={mockProject} />)
    const img = screen.getByAlt('Test Project')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', '/test.png')
  })

  it('renders project link', () => {
    render(<ProjectCard project={mockProject} />)
    const link = screen.getByText('查看项目')
    expect(link).toBeInTheDocument()
    expect(link.closest('a')).toHaveAttribute('href', 'https://example.com')
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/ProjectCard.test.jsx
```

Expected: FAIL

- [ ] **Step 3: 实现 `src/components/ProjectCard.jsx`**

```javascript
import './ProjectCard.css'

export function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-card-image">
        <img src={project.image} alt={project.name} />
      </div>
      <div className="project-card-body">
        <h3 className="project-card-name">{project.name}</h3>
        <p className="project-card-desc">{project.description}</p>
        <div className="project-card-tech">
          {project.tech.map((t) => (
            <span key={t} className="project-tech-tag">{t}</span>
          ))}
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-link"
        >
          查看项目 &rarr;
        </a>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: 实现 ProjectCard 样式 — `src/components/ProjectCard.css`**

```css
.project-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s, border-color 0.3s;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-hover);
}

.project-card-image {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--bg-secondary);
}

.project-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project-card-body {
  padding: 20px;
}

.project-card-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.project-card-desc {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.5;
  margin-bottom: 12px;
}

.project-card-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.project-tech-tag {
  font-size: 11px;
  color: var(--text-dim);
}

.project-card-link {
  font-size: 13px;
  color: var(--text-secondary);
  transition: color 0.2s;
}

.project-card-link:hover {
  color: var(--text-primary);
}
```

- [ ] **Step 5: 运行测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/ProjectCard.test.jsx
```

Expected: 4 tests PASS

- [ ] **Step 6: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add ProjectCard component"
```

---

### Task 10: Projects 组件

**Files:**
- Create: `src/components/Projects.jsx`
- Create: `src/components/Projects.css`

- [ ] **Step 1: 写测试 `src/components/Projects.test.jsx`**

```javascript
import { render, screen } from '@testing-library/react'
import { Projects } from './Projects'

describe('Projects', () => {
  it('renders section label and title', () => {
    render(<Projects />)
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(screen.getByText('项目展示')).toBeInTheDocument()
  })

  it('renders all project cards', () => {
    render(<Projects />)
    expect(screen.getByText('电商平台')).toBeInTheDocument()
    expect(screen.getByText('任务管理工具')).toBeInTheDocument()
    expect(screen.getByText('数据分析仪表盘')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Projects.test.jsx
```

Expected: FAIL

- [ ] **Step 3: 实现 `src/components/Projects.jsx`**

```javascript
import { projects } from '../data/projects'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { ProjectCard } from './ProjectCard'
import './Projects.css'

export function Projects() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      id="projects"
      ref={ref}
      className={`section projects fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <p className="section-label">Projects</p>
        <h2 className="section-title">项目展示</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: 实现 Projects 样式 — `src/components/Projects.css`**

```css
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 5: 运行测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Projects.test.jsx
```

Expected: 2 tests PASS

- [ ] **Step 6: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add Projects component"
```

---

### Task 11: Contact 组件

**Files:**
- Create: `src/components/Contact.jsx`
- Create: `src/components/Contact.css`

- [ ] **Step 1: 写测试 `src/components/Contact.test.jsx`**

```javascript
import { render, screen } from '@testing-library/react'
import { Contact } from './Contact'

describe('Contact', () => {
  it('renders section label and title', () => {
    render(<Contact />)
    expect(screen.getByText('Contact')).toBeInTheDocument()
    expect(screen.getByText('联系方式')).toBeInTheDocument()
  })

  it('renders email', () => {
    render(<Contact />)
    expect(screen.getByText('alex@example.com')).toBeInTheDocument()
  })

  it('renders social links', () => {
    render(<Contact />)
    expect(screen.getByText('GitHub')).toBeInTheDocument()
    expect(screen.getByText('LinkedIn')).toBeInTheDocument()
    expect(screen.getByText('Twitter')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Contact.test.jsx
```

Expected: FAIL

- [ ] **Step 3: 实现 `src/components/Contact.jsx`**

```javascript
import { profile } from '../data/profile'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Contact.css'

export function Contact() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      id="contact"
      ref={ref}
      className={`section contact fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container contact-content">
        <p className="section-label">Contact</p>
        <h2 className="section-title">联系方式</h2>
        <p className="contact-subtitle">期待与你交流</p>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`} className="contact-link">
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            LinkedIn
          </a>
          <a
            href={profile.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            Twitter
          </a>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: 实现 Contact 样式 — `src/components/Contact.css`**

```css
.contact-content {
  text-align: center;
}

.contact-subtitle {
  color: var(--text-muted);
  font-size: 15px;
  margin-bottom: 28px;
}

.contact-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 24px;
}

.contact-link {
  font-size: 14px;
  color: var(--text-secondary);
  transition: color 0.2s;
}

.contact-link:hover {
  color: var(--text-primary);
}
```

- [ ] **Step 5: 运行测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Contact.test.jsx
```

Expected: 3 tests PASS

- [ ] **Step 6: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add Contact component"
```

---

### Task 12: Footer 组件

**Files:**
- Create: `src/components/Footer.jsx`
- Create: `src/components/Footer.css`

- [ ] **Step 1: 写测试 `src/components/Footer.test.jsx`**

```javascript
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders copyright with current year and name', () => {
    render(<Footer />)
    const year = new Date().getFullYear()
    expect(
      screen.getByText(`© ${year} Alex Chen`)
    ).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Footer.test.jsx
```

Expected: FAIL

- [ ] **Step 3: 实现 `src/components/Footer.jsx`**

```javascript
import './Footer.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">&copy; {year} Alex Chen</p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 4: 实现 Footer 样式 — `src/components/Footer.css`**

```css
.footer {
  padding: 20px 0;
  border-top: 1px solid var(--border);
  text-align: center;
}

.footer-text {
  color: var(--text-dim);
  font-size: 12px;
}
```

- [ ] **Step 5: 运行测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/components/Footer.test.jsx
```

Expected: 1 test PASS

- [ ] **Step 6: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: add Footer component"
```

---

### Task 13: App 根组件 + 入口文件

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/main.jsx`
- Modify: `index.html`

- [ ] **Step 1: 写测试 `src/App.test.jsx`**

```javascript
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders all sections', () => {
    render(<App />)
    expect(screen.getByText('Alex Chen')).toBeInTheDocument()
    expect(screen.getByText('关于我')).toBeInTheDocument()
    expect(screen.getByText('项目展示')).toBeInTheDocument()
    expect(screen.getByText('联系方式')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run src/App.test.jsx
```

Expected: FAIL

- [ ] **Step 3: 实现 `src/App.jsx`**

```javascript
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 4: 更新 `src/main.jsx`**

```javascript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

- [ ] **Step 5: 更新 `index.html` — 添加中文 lang 和 meta**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="个人作品集 - Alex Chen" />
    <title>Alex Chen — 个人作品集</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 6: 运行全部测试确认通过**

```bash
cd C:/Users/ysc12/portfolio && npx vitest run
```

Expected: All tests PASS

- [ ] **Step 7: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "feat: assemble App with all sections"
```

---

### Task 14: PRD + AGENT 文档

**Files:**
- Create: `PRD.md`
- Create: `AGENT.md`

- [ ] **Step 1: 创建 `PRD.md`**

```markdown
# 个人作品集网站 PRD

## 核心功能
1. 首页：大标题 + 简介 + 头像
2. 关于我：详细介绍 + 技能列表
3. 项目展示：项目卡片列表，每个卡片包含项目名称、项目截图、简短描述、技术栈、项目链接
4. 联系方式：邮箱、GitHub、社交媒体链接

## 设计要求
- 简洁现代的设计风格
- 深色主题
- 流畅的滚动动画
- 移动端适配
```

- [ ] **Step 2: 创建 `AGENT.md`**

```markdown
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
```

- [ ] **Step 3: Commit**

```bash
cd C:/Users/ysc12/portfolio && git add -A && git commit -m "docs: add PRD and AGENT.md"
```

---

### Task 15: GitHub 仓库 + 推送

- [ ] **Step 1: 在 GitHub 创建仓库**

用户在浏览器中访问 https://github.com/new 创建一个新仓库（例如 `portfolio`），不要勾选 "Add a README file"。

- [ ] **Step 2: 连接远程仓库并推送**

```bash
cd C:/Users/ysc12/portfolio
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

请将 `YOUR_USERNAME` 替换为你的 GitHub 用户名。

---

### Task 16: Vercel 部署

- [ ] **Step 1: 导入 GitHub 仓库到 Vercel**

访问 https://vercel.com/new ，导入 `portfolio` 仓库，Vercel 会自动检测 Vite 项目并配置构建命令。点击 Deploy 即可。

- [ ] **Step 2: 验证部署**

部署完成后，Vercel 会提供一个 `.vercel.app` 域名。打开确认网站正常运行。

后续每次 `git push` 到 main 分支，Vercel 会自动重新部署。
```

---

好了，上面说的是第1-第5个任务。实际工作中，你的代码写得肯定比我好。严格的话，我的代码都不一定能运行。我来看看你第1步执行的效果吧。你现在可以开始执行了。用中文回复我。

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

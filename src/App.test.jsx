import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders all sections', () => {
    render(<App />)
    expect(screen.getAllByText('Alex Chen').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('关于我')).toBeInTheDocument()
    expect(screen.getByText('项目展示')).toBeInTheDocument()
    expect(screen.getByText('联系方式')).toBeInTheDocument()
  })
})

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

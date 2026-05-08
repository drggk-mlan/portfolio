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
    const img = screen.getByAltText('头像')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', '/avatar-placeholder.svg')
  })
})

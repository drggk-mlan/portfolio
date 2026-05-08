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

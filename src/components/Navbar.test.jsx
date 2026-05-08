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

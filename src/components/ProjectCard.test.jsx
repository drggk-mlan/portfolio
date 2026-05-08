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
    const img = screen.getByAltText('Test Project')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', '/test.png')
  })

  it('renders project link', () => {
    render(<ProjectCard project={mockProject} />)
    const link = screen.getByText(/查看项目/)
    expect(link).toBeInTheDocument()
    expect(link.closest('a')).toHaveAttribute('href', 'https://example.com')
  })
})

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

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

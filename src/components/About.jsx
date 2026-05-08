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

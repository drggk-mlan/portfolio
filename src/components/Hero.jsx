import { profile } from '../data/profile'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Hero.css'

export function Hero() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      id="hero"
      ref={ref}
      className={`hero fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-greeting">你好，我是</p>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-subtitle">{profile.subtitle}</p>
          <div className="hero-actions">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              GitHub
            </a>
            <a href="#contact" className="btn btn-secondary">
              联系我
            </a>
          </div>
        </div>
        <div className="hero-avatar">
          <img src={profile.avatar} alt="头像" />
        </div>
      </div>
    </section>
  )
}

import { profile } from '../data/profile'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Contact.css'

export function Contact() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      id="contact"
      ref={ref}
      className={`section contact fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container contact-content">
        <p className="section-label">Contact</p>
        <h2 className="section-title">联系方式</h2>
        <p className="contact-subtitle">期待与你交流</p>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`} className="contact-link">
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            LinkedIn
          </a>
          <a
            href={profile.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            Twitter
          </a>
        </div>
      </div>
    </section>
  )
}

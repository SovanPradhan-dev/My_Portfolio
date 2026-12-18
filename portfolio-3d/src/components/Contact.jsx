import { lazy, Suspense } from 'react'
import Magnetic from './Magnetic'
import GlassButton from './GlassButton'
import { profile } from '../data/portfolio'

const ContactScene = lazy(() => import('../scene/ContactScene'))

export default function Contact({ onNavigate }) {
  return (
    <section className="contact" id="contact">
      <Suspense fallback={null}>
        <ContactScene />
      </Suspense>

      <div className="contact__inner">
        <p className="contact__eyebrow">(05) Contact</p>

        <h2 className="contact__title">
          <span>LET&apos;S BUILD</span>
          <span className="contact__title-outline">SOMETHING REAL</span>
        </h2>

        <p className="contact__sub">
          Got a role, a product or an idea worth shipping? My inbox is always open.
        </p>

        <Magnetic className="contact__magnetic" strength={0.2}>
          <GlassButton as="a" className="contact__email-btn" href={`mailto:${profile.email}`}>
            {profile.email}
            <span aria-hidden="true">→</span>
          </GlassButton>
        </Magnetic>

        <div className="contact__grid glass">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <span className="contact__grid-label">GitHub</span>
            <span className="contact__grid-value">@SovanPradhan-dev</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="contact__grid-label">LinkedIn</span>
            <span className="contact__grid-value">in/sovanpradhan1000</span>
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <span className="contact__grid-label">Phone</span>
            <span className="contact__grid-value">{profile.phone}</span>
          </a>
          <div>
            <span className="contact__grid-label">Based in</span>
            <span className="contact__grid-value">Kolkata, India</span>
          </div>
        </div>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Sovan Pradhan</span>
          <span className="footer__tech">Built with React · Three.js · GSAP · Lenis</span>
          <button type="button" onClick={() => onNavigate('#top')}>
            Back to top ↑
          </button>
        </footer>
      </div>
    </section>
  )
}

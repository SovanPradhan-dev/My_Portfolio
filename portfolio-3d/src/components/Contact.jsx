import { lazy, Suspense } from 'react'
import LiquidGlass from 'liquid-glass-react'
import Magnetic from './Magnetic'
import { profile } from '../data/portfolio'
import { useThemeState } from '../lib/theme'

const ContactScene = lazy(() => import('../scene/ContactScene'))

export default function Contact({ onNavigate }) {
  const { theme } = useThemeState()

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
          <a className="contact__email-link" href={`mailto:${profile.email}`}>
            <LiquidGlass
              displacementScale={64}
              blurAmount={0.08}
              saturation={170}
              aberrationIntensity={2}
              elasticity={0.2}
              cornerRadius={999}
              padding="18px 34px"
              overLight={theme === 'light'}
            >
              <span className="contact__email-text">
                {profile.email}
                <span aria-hidden="true">→</span>
              </span>
            </LiquidGlass>
          </a>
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

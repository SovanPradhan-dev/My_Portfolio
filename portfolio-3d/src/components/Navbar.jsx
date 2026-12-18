import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { navLinks, profile } from '../data/portfolio'
import { asset } from '../lib/assets'
import { useThemeState } from '../lib/theme'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  )
}

export default function Navbar({ onNavigate, ready, stopScroll, startScroll }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const wasOpen = useRef(false)
  const { theme, toggle } = useThemeState()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nav',
        { y: -70, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', delay: 0.15 },
      )
    })
    return () => ctx.revert()
  }, [ready])

  useEffect(() => {
    if (open) {
      wasOpen.current = true
      stopScroll?.()
      document.documentElement.classList.add('menu-open')
    } else if (wasOpen.current) {
      wasOpen.current = false
      startScroll?.()
      document.documentElement.classList.remove('menu-open')
    }
  }, [open, stopScroll, startScroll])

  const go = (event, href) => {
    event.preventDefault()
    setOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <a href="#top" className="nav__logo" onClick={(event) => go(event, '#top')} aria-label="Sovan Pradhan - home">
          <span className="nav__logo-text">
            Sovan Pradhan<em>.</em>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link, index) => (
            <a key={link.href} href={link.href} onClick={(event) => go(event, link.href)}>
              <span className="nav__link-index">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'dark'}
          >
            <span className="theme-toggle__thumb">
              {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
            </span>
          </button>
          <a
            className="btn btn--ghost btn--small nav__resume"
            href={asset('Sovan_Pradhan_Resume.pdf')}
            target="_blank"
            rel="noreferrer"
          >
            Résumé <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className={`nav__burger ${open ? 'nav__burger--open' : ''}`}
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`menu ${open ? 'menu--open' : ''}`} aria-hidden={!open}>
        <div className="menu__inner">
          <nav className="menu__links" aria-label="Mobile">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => go(event, link.href)}
                style={{ transitionDelay: open ? `${0.15 + index * 0.06}s` : '0s' }}
              >
                <span className="menu__index">0{index + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="menu__footer">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="menu__socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

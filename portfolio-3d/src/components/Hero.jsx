import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LiquidGlass from 'liquid-glass-react'
import HeroScene from '../scene/HeroScene'
import { profile } from '../data/portfolio'
import { asset } from '../lib/assets'
import { useThemeState } from '../lib/theme'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ ready, onNavigate }) {
  const ref = useRef(null)
  const { theme } = useThemeState()
  const overLight = theme === 'light'

  // Intro choreography, fired once the preloader curtain lifts.
  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.hero__eyebrow, .hero__avail', { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.08 })
        .from('.hero__title-line > span', { yPercent: 118, duration: 1.15, stagger: 0.1 }, '-=0.55')
        .from('.hero__sub', { y: 30, autoAlpha: 0, duration: 0.9 }, '-=0.75')
        .from('.hero__cta > *', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, '-=0.7')
        .from('.hero__socials a, .hero__scroll', { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.05 }, '-=0.5')
    }, ref)
    return () => ctx.revert()
  }, [ready])

  // Scrub the hero content away as the next section arrives.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero__overlay', {
        yPercent: -14,
        autoAlpha: 0.1,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" id="top" ref={ref}>
      <HeroScene />

      <div className="hero__overlay">
        <div className="hero__top">
          <p className="hero__eyebrow">
            Full Stack Developer <span>·</span> Kolkata, India
          </p>
          <p className="hero__avail">
            <span className="hero__avail-dot" /> Available for opportunities
          </p>
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">
            <span>SOVAN</span>
          </span>
          <span className="hero__title-line hero__title-line--outline">
            <span>PRADHAN</span>
          </span>
        </h1>

        <div className="hero__bottom">
          <div className="hero__info">
            <p className="hero__sub">
              I build enterprise IoT platforms and immersive web experiences with
              React, Angular and Three.js.
            </p>
            <div className="hero__socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={`mailto:${profile.email}`}>Email</a>
            </div>
          </div>

          <div className="hero__cta">
            <a
              href="#projects"
              className="hero__cta-link"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('#projects')
              }}
            >
              <LiquidGlass
                displacementScale={58}
                blurAmount={0.08}
                saturation={170}
                aberrationIntensity={1.8}
                elasticity={0.28}
                cornerRadius={999}
                padding="14px 26px"
                overLight={overLight}
              >
                <span className="hero__cta-text">
                  Explore my work <span aria-hidden="true">↓</span>
                </span>
              </LiquidGlass>
            </a>

            <a
              className="hero__cta-link"
              href={asset('Sovan_Pradhan_Resume.pdf')}
              target="_blank"
              rel="noreferrer"
            >
              <LiquidGlass
                displacementScale={50}
                blurAmount={0.07}
                saturation={160}
                aberrationIntensity={1.5}
                elasticity={0.22}
                cornerRadius={999}
                padding="14px 22px"
                overLight={overLight}
              >
                <span className="hero__cta-text">
                  Download résumé <span aria-hidden="true">↗</span>
                </span>
              </LiquidGlass>
            </a>
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll to explore</span>
          <span className="hero__scroll-line" />
        </div>
      </div>
    </section>
  )
}

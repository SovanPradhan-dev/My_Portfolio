import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import TiltCard from './TiltCard'
import { profile } from '../data/portfolio'
import { asset } from '../lib/assets'

gsap.registerPlugin(ScrollTrigger)

function Stat({ value, suffix, label, note }) {
  const box = useRef(null)
  const number = useRef(null)

  useEffect(() => {
    const el = number.current
    const counter = { v: 0 }

    const ctx = gsap.context(() => {
      gsap.to(counter, {
        v: value,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: box.current, start: 'top 88%', once: true },
        onUpdate: () => {
          el.textContent = `${Math.round(counter.v)}${suffix}`
        },
      })
    })

    return () => ctx.revert()
  }, [value, suffix])

  return (
    <div className="stat" ref={box}>
      <span className="stat__value" ref={number}>
        0{suffix}
      </span>
      <span className="stat__label">{label}</span>
      {note && <span className="stat__note">{note}</span>}
    </div>
  )
}

export default function About() {
  return (
    <section className="section about" id="about">
      <SectionHeading
        index="01"
        label="Profile"
        title={
          <>
            Engineer by craft,
            <br />
            <em>builder</em> by nature.
          </>
        }
      />

      <div className="about__grid">
        <div className="about__main">
          <Reveal>
            <p className="about__lead">{profile.summary}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="about__extra">{profile.shortBio}</p>
          </Reveal>

          <Reveal className="about__domains" delay={0.1}>
            {profile.domains.map((domain) => (
              <span className="chip chip--accent" key={domain}>
                {domain}
              </span>
            ))}
          </Reveal>

          <Reveal className="about__edu glass" delay={0.12}>
            <span className="about__edu-label">Education</span>
            <h3>{profile.education.degree}</h3>
            <p>
              {profile.education.school} <span>·</span> {profile.education.period}
            </p>
          </Reveal>
        </div>

        <aside className="about__side">
          <Reveal y={70}>
            <TiltCard className="about__portrait" max={5}>
              <img src={asset('portrait.webp')} alt="Portrait of Sovan Pradhan" />
              <span className="about__portrait-frame" aria-hidden="true" />
              <span className="about__portrait-caption">Sovan Pradhan · Kolkata, IN</span>
            </TiltCard>
          </Reveal>

          <div className="about__stats">
            {profile.stats.map((stat) => (
              <Stat key={stat.label} {...stat} />
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

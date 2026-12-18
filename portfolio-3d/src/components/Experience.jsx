import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { experience } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const timeline = useRef(null)
  const line = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline.current,
            start: 'top 72%',
            end: 'bottom 65%',
            scrub: true,
          },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="section experience" id="experience">
      <SectionHeading
        index="02"
        label="Experience"
        title={
          <>
            Where I&apos;ve been
            <br />
            <em>shipping</em>.
          </>
        }
      />

      <div className="experience__timeline" ref={timeline}>
        <span className="experience__line" ref={line} aria-hidden="true" />

        <Reveal className="experience__head glass">
          <span className="experience__dot" aria-hidden="true" />
          <div className="experience__head-top">
            <div>
              <h3>{experience.role}</h3>
              <p className="experience__company">
                {experience.company} <span>·</span> {experience.location}
              </p>
            </div>
            <span className="experience__period">{experience.period}</span>
          </div>
          <p className="experience__focus">{experience.focus}</p>
          <p className="experience__blurb">{experience.blurb}</p>
        </Reveal>

        {experience.projects.map((project, index) => (
          <Reveal className="exp-project glass" key={project.name} delay={0.04}>
            <header className="exp-project__head">
              <span className="exp-project__index">0{index + 1}</span>
              <div className="exp-project__titles">
                <h3>{project.name}</h3>
                <p>{project.subtitle}</p>
              </div>
              <span className="exp-project__status">{project.status}</span>
            </header>

            <ul className="exp-project__points">
              {project.points.map((point) => (
                <li key={point.label}>
                  <strong>{point.label}</strong>
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>

            <div className="tech-row">
              {project.tags.map((tag) => (
                <span className="chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

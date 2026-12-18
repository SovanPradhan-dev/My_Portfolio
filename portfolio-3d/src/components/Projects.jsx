import { lazy, Suspense } from 'react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import TiltCard from './TiltCard'
import { moreRepos, personalProjects, profile } from '../data/portfolio'

const ProjectsScene = lazy(() => import('../scene/ProjectsScene'))

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <Suspense fallback={null}>
        <ProjectsScene />
      </Suspense>

      <div className="projects__inner">
        <SectionHeading
          index="03"
          label="Projects"
          title={
            <>
              Selected <em>builds</em>.
            </>
          }
        />

        <div className="projects__grid">
          {personalProjects.map((project, index) => (
            <Reveal key={project.name} y={70} delay={index * 0.05}>
              <TiltCard
                className="project-card glass"
                style={{ '--accent': project.accent, '--accent-b': project.accentB }}
              >
                <span className="project-card__glow" aria-hidden="true" />

                <header className="project-card__head">
                  <span className="project-card__index">0{index + 1}</span>
                  <a
                    className="project-card__link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub`}
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                </header>

                <h3 className="project-card__title">{project.name}</h3>
                <p className="project-card__tagline">{project.tagline}</p>
                <p className="project-card__desc">{project.description}</p>

                <ul className="project-card__highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div className="tech-row">
                  {project.tech.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="projects__more">
          <div className="projects__more-head">
            <h3>More on GitHub</h3>
            <a href={profile.github} target="_blank" rel="noreferrer">
              All 18 repositories <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ul className="repo-list">
            {moreRepos.map((repo) => (
              <li key={repo.name}>
                <a href={`${profile.github}/${repo.name}`} target="_blank" rel="noreferrer">
                  <span className="repo-list__name">{repo.name}</span>
                  <span className="repo-list__lang">{repo.lang}</span>
                  <span className="repo-list__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

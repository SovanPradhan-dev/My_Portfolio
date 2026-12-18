import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { marqueeWords, skillGroups } from '../data/portfolio'

function MarqueeRow({ words, reverse = false }) {
  const items = [...words, ...words]

  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} aria-hidden="true">
      <div className="marquee__track">
        {items.map((word, index) => (
          <span className="marquee__item" key={`${word}-${index}`}>
            {word}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <SectionHeading
        index="04"
        label="Toolbox"
        title={
          <>
            The stack I <em>think</em> in.
          </>
        }
      />

      <div className="skills__marquee">
        <MarqueeRow words={marqueeWords} />
        <MarqueeRow words={[...marqueeWords].reverse()} reverse />
      </div>

      <div className="skills__grid">
        {skillGroups.map((group, index) => (
          <Reveal className="skill-card glass" key={group.title} delay={index * 0.04}>
            <div className="skill-card__head">
              <span>0{index + 1}</span>
              <h3>{group.title}</h3>
            </div>
            <div className="skill-card__items">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

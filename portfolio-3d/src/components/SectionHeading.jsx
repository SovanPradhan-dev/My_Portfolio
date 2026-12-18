import Reveal from './Reveal'

export default function SectionHeading({ index, label, title, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <Reveal className="section-heading__label" y={18} duration={0.8}>
        <span className="section-heading__index">({index})</span>
        <span>{label}</span>
        <span className="section-heading__rule" />
      </Reveal>
      <Reveal className="section-heading__title" y={60} delay={0.05}>
        <h2>{title}</h2>
      </Reveal>
    </div>
  )
}

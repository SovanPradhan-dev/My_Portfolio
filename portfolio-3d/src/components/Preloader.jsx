import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Counts up to 100, then lifts the curtain to reveal the page.
 * onReveal fires while the curtain starts moving so the hero intro overlaps it.
 */
export default function Preloader({ onReveal, onDone }) {
  const root = useRef(null)
  const counter = useRef(null)

  useEffect(() => {
    const counterObj = { v: 0 }
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: onDone,
    })

    tl.to(counterObj, {
      v: 100,
      duration: 1.25,
      onUpdate: () => {
        if (counter.current) {
          counter.current.textContent = String(Math.round(counterObj.v)).padStart(3, '0')
        }
      },
    })
    tl.to('.preloader__bar-fill', { scaleX: 1, duration: 1.25 }, 0)
    tl.to('.preloader__inner', { yPercent: -40, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, '+=0.15')
    tl.call(onReveal, null, '-=0.15')
    tl.to('.preloader__curtain', { yPercent: -100, duration: 0.8, ease: 'power4.inOut' })
    tl.set(root.current, { display: 'none' })

    return () => tl.kill()
  }, [onReveal, onDone])

  return (
    <div className="preloader" ref={root}>
      <div className="preloader__curtain" />
      <div className="preloader__inner">
        <div className="preloader__top">
          <span className="preloader__brand">Sovan Pradhan</span>
          <span className="preloader__tag">Portfolio · 2026</span>
        </div>
        <div className="preloader__middle">
          <span className="preloader__meta">Full Stack Developer</span>
          <span className="preloader__count" ref={counter}>
            000
          </span>
          <span className="preloader__meta">Kolkata, India</span>
        </div>
        <div className="preloader__bar">
          <span className="preloader__bar-fill" />
        </div>
      </div>
    </div>
  )
}

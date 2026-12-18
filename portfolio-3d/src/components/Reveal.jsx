import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Fades + lifts its children into view once, driven by ScrollTrigger. */
export default function Reveal({
  children,
  className = '',
  y = 48,
  delay = 0,
  duration = 1.1,
  start = 'top 86%',
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start, once: true },
        },
      )
    })

    return () => ctx.revert()
  }, [y, delay, duration, start])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

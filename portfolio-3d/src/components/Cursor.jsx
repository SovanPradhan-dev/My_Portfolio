import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/** Soft blended dot cursor that grows over interactive elements (fine pointers only). */
export default function Cursor() {
  const dot = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const el = dot.current
    if (!el) return

    gsap.set(el, { xPercent: -50, yPercent: -50 })
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })

    const move = (event) => {
      xTo(event.clientX)
      yTo(event.clientY)
    }
    const over = (event) => {
      const hot = event.target.closest?.('a, button, [data-cursor]')
      gsap.to(el, {
        scale: hot ? 2.8 : 1,
        opacity: hot ? 0.4 : 1,
        duration: 0.3,
        ease: 'power2.out',
      })
    }

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [])

  return <div ref={dot} className="cursor" aria-hidden="true" />
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/** Card that tilts in 3D toward the pointer, with a light glare that follows it. */
export default function TiltCard({ children, className = '', max = 7, style }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(hover: none)').matches) return

    gsap.set(el, { transformPerspective: 1100 })
    const rotateX = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' })
    const rotateY = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' })

    const move = (event) => {
      const rect = el.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      rotateY((px - 0.5) * max * 2)
      rotateX(-(py - 0.5) * max * 2)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    }
    const leave = () => {
      rotateX(0)
      rotateY(0)
    }

    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)

    return () => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [max])

  return (
    <div ref={ref} className={`tilt ${className}`} style={style}>
      {children}
    </div>
  )
}

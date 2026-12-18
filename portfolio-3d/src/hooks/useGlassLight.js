import { useEffect } from 'react'

/**
 * Tracks the pointer across glass surfaces and exposes its local position
 * as --gx / --gy, so CSS can draw a moving specular highlight that makes
 * the glass feel like it bends the light around the cursor.
 */
export function useGlassLight() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return

    let frame = 0
    let last = null

    const update = () => {
      frame = 0
      if (!last) return
      const el = last.target?.closest?.('.glass, .tilt')
      if (!el) return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--gx', `${last.clientX - rect.left}px`)
      el.style.setProperty('--gy', `${last.clientY - rect.top}px`)
    }

    const onMove = (event) => {
      last = event
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
}

import { useEffect, useRef } from 'react'

/**
 * Liquid-glass button. Three layers do the work:
 *  - the container's own backdrop blur (frosting),
 *  - an edge "lens" that re-blurs, brightens and saturates the backdrop near
 *    the rim so light appears to bend around the border,
 *  - a specular sheen that follows the pointer.
 */
export default function GlassButton({ as: Tag = 'button', className = '', children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const move = (event) => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--gx', `${event.clientX - rect.left}px`)
      el.style.setProperty('--gy', `${event.clientY - rect.top}px`)
    }

    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])

  return (
    <Tag ref={ref} className={`glass-btn ${className}`} {...props}>
      <span className="glass-btn__lens" aria-hidden="true" />
      <span className="glass-btn__sheen" aria-hidden="true" />
      <span className="glass-btn__content">{children}</span>
    </Tag>
  )
}

import { useEffect, useRef, useState } from 'react'

/** Tracks whether an element is near the viewport - used to pause offscreen WebGL canvases. */
export function useInView(rootMargin = '300px') {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [rootMargin])

  return [ref, inView]
}

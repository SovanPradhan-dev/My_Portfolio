import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { useInView } from '../hooks/useInView'

/**
 * A Canvas that only renders while its section is near the viewport.
 */
export default function SceneCanvas({
  children,
  className = '',
  camera = { position: [0, 0, 6], fov: 45 },
  dpr = [1, 1.6],
}) {
  const [ref, inView] = useInView()

  return (
    <div ref={ref} className={className}>
      <Canvas
        dpr={dpr}
        camera={camera}
        frameloop={inView ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  )
}

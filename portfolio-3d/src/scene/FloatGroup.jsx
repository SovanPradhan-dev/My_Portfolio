import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/** Gentle floating / drifting wrapper, a minimal take on drei's <Float>. */
export default function FloatGroup({
  children,
  speed = 1,
  rotationIntensity = 1,
  floatIntensity = 1,
  ...props
}) {
  const group = useRef()

  useFrame((state) => {
    if (!group.current) return
    const t = speed * state.clock.elapsedTime
    group.current.position.y = Math.sin(t) * 0.15 * floatIntensity
    group.current.rotation.x = Math.sin(t * 0.7) * 0.1 * rotationIntensity
    group.current.rotation.y = Math.cos(t * 0.5) * 0.12 * rotationIntensity
    group.current.rotation.z = Math.sin(t * 0.3) * 0.08 * rotationIntensity
  })

  return (
    <group ref={group} {...props}>
      {children}
    </group>
  )
}

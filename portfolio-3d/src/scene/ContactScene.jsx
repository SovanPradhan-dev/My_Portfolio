import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from './SceneCanvas'
import TechCore from './TechCore'
import PointsField from './PointsField'

function OrbitRing() {
  const ring = useRef()

  useFrame((state, delta) => {
    if (!ring.current) return
    ring.current.rotation.z += delta * 0.06
    ring.current.rotation.x = 1.2 + Math.sin(state.clock.elapsedTime * 0.2) * 0.15
  })

  return (
    <mesh ref={ring} rotation={[1.2, 0.2, 0]}>
      <torusGeometry args={[2.2, 0.006, 6, 200]} />
      <meshBasicMaterial color="#22e6ff" transparent opacity={0.4} toneMapped={false} />
    </mesh>
  )
}

export default function ContactScene() {
  const isMobile = useMemo(() => window.innerWidth < 768, [])

  return (
    <SceneCanvas className="contact__canvas" dpr={[1, 1.5]}>
      <PointsField
        count={isMobile ? 450 : 1000}
        shape="sphere"
        radius={3.4}
        colorA="#22e6ff"
        colorB="#ff3ec8"
        spin={0.012}
      />

      <TechCore
        radius={isMobile ? 0.85 : 1.15}
        count={isMobile ? 55 : 90}
        threshold={0.66}
        spin={-0.06}
        nodeColor="#ff3ec8"
        ringColor="#22e6ff"
      />

      <OrbitRing />
    </SceneCanvas>
  )
}

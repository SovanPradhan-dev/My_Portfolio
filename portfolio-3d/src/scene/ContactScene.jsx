import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from './SceneCanvas'
import TechCore from './TechCore'
import PointsField from './PointsField'
import { useTheme, scenePalette } from '../lib/theme'

function OrbitRing({ color, opacity }) {
  const ring = useRef()

  useFrame((state, delta) => {
    if (!ring.current) return
    ring.current.rotation.z += delta * 0.06
    ring.current.rotation.x = 1.2 + Math.sin(state.clock.elapsedTime * 0.2) * 0.15
  })

  return (
    <mesh ref={ring} rotation={[1.2, 0.2, 0]}>
      <torusGeometry args={[2.2, 0.006, 6, 200]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
    </mesh>
  )
}

export default function ContactScene() {
  const isMobile = useMemo(() => window.innerWidth < 768, [])
  const theme = useTheme()
  const palette = scenePalette[theme]
  const dark = theme === 'dark'

  return (
    <SceneCanvas className="contact__canvas" dpr={[1, 1.5]}>
      <PointsField
        count={isMobile ? 450 : 1000}
        shape="sphere"
        radius={3.4}
        colorA={palette.particleB}
        colorB={palette.particleA}
        spin={0.012}
      />

      <TechCore
        radius={isMobile ? 0.85 : 1.15}
        count={isMobile ? 55 : 90}
        threshold={0.66}
        spin={-0.06}
        nodeColor={dark ? '#ff3ec8' : '#af52de'}
        ringColor={palette.ring2}
      />

      <OrbitRing color={palette.ring2} opacity={dark ? 0.4 : 0.3} />
    </SceneCanvas>
  )
}

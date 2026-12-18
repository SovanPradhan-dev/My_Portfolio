import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import SceneCanvas from './SceneCanvas'
import CodeWindow from './CodeWindow'
import GridBackdrop from './GridBackdrop'

function Rig({ children }) {
  const group = useRef()

  useFrame((state, delta) => {
    if (!group.current) return
    const scroll = typeof window !== 'undefined' ? window.scrollY : 0
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, scroll * 0.0012, 3, delta)
  })

  return <group ref={group}>{children}</group>
}

export default function HeroScene() {
  const isMobile = useMemo(() => window.innerWidth < 768, [])

  return (
    <SceneCanvas className="hero__canvas" dpr={[1, 1.75]}>
      <Rig>
        <GridBackdrop position={[0, 0, -4.5]} scale={[18, 11]} opacity={0.55} />

        <CodeWindow
          position={isMobile ? [0, 0.35, 0] : [2.15, 0.2, 0]}
          scale={isMobile ? 0.72 : 1}
        />
      </Rig>
    </SceneCanvas>
  )
}

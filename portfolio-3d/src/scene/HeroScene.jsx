import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import SceneCanvas from './SceneCanvas'
import TechCore from './TechCore'
import PointsField from './PointsField'
import GradientPlane from './GradientPlane'
import FloatGroup from './FloatGroup'

function Rings() {
  const group = useRef()

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.z += delta * 0.03
    group.current.rotation.x = -0.5 + Math.sin(state.clock.elapsedTime * 0.1) * 0.12
  })

  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.9, 0.005, 6, 220]} />
        <meshBasicMaterial color="#7b5cff" transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, -0.4, 0.5]}>
        <torusGeometry args={[3.5, 0.004, 6, 220]} />
        <meshBasicMaterial color="#22e6ff" transparent opacity={0.3} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Rig({ children }) {
  const group = useRef()

  useFrame((state, delta) => {
    if (!group.current) return
    const scroll = typeof window !== 'undefined' ? window.scrollY : 0
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, scroll * 0.0012, 3, delta)
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, scroll * 0.0002, 3, delta)
  })

  return <group ref={group}>{children}</group>
}

export default function HeroScene() {
  const isMobile = useMemo(() => window.innerWidth < 768, [])

  return (
    <SceneCanvas className="hero__canvas" dpr={[1, 1.75]}>
      <Rig>
        <GradientPlane position={[0, 0, -4.5]} scale={[18, 11]} intensity={1} />

        <TechCore
          position={isMobile ? [0, 0.35, 0] : [2.3, 0.2, 0]}
          radius={isMobile ? 1.08 : 1.5}
          count={isMobile ? 70 : 130}
          threshold={0.62}
        />

        <PointsField
          count={isMobile ? 350 : 750}
          shape="sphere"
          radius={4.4}
          position={[1.2, 0, -1.5]}
        />

        <Rings />

        <FloatGroup speed={1.6} rotationIntensity={0.8} floatIntensity={1.2}>
          <mesh position={isMobile ? [-1.5, 1.9, 0] : [-2.9, 1.7, 0.5]} rotation={[0.4, 0.6, 0]}>
            <icosahedronGeometry args={[0.5, 0]} />
            <meshBasicMaterial color="#22e6ff" wireframe transparent opacity={0.2} toneMapped={false} />
          </mesh>
        </FloatGroup>

        <FloatGroup speed={1.1} rotationIntensity={1} floatIntensity={0.8}>
          <mesh position={isMobile ? [1.7, -1.9, 0.2] : [3.5, -1.7, 0.8]} rotation={[0.9, 0.2, 0.4]}>
            <octahedronGeometry args={[0.34, 0]} />
            <meshBasicMaterial color="#ff3ec8" wireframe transparent opacity={0.25} toneMapped={false} />
          </mesh>
        </FloatGroup>
      </Rig>
    </SceneCanvas>
  )
}

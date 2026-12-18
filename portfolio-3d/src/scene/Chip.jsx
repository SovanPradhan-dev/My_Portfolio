import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useTheme, scenePalette } from '../lib/theme'

const SIZE = 1.5
const DEPTH = 0.14

/** A procedural CPU chip: body, edge outline, pins on all four sides, die + circuit traces. */
export default function Chip(props) {
  const theme = useTheme()
  const palette = scenePalette[theme]
  const group = useRef()

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.2
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.16
  })

  const bodyGeometry = useMemo(() => new THREE.BoxGeometry(SIZE, SIZE, DEPTH), [])
  const edgeGeometry = useMemo(() => new THREE.EdgesGeometry(bodyGeometry), [bodyGeometry])
  const traceGeometry = useMemo(() => {
    const positions = []
    const die = SIZE * 0.23
    const reach = SIZE * 0.44
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + Math.PI / 8
      const x0 = Math.cos(angle) * die
      const y0 = Math.sin(angle) * die
      const x1 = Math.cos(angle) * reach
      const y1 = Math.sin(angle) * reach
      positions.push(x0, y0, DEPTH / 2 + 0.02, x1, y1, DEPTH / 2 + 0.02)
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geometry
  }, [])

  useEffect(
    () => () => {
      bodyGeometry.dispose()
      edgeGeometry.dispose()
      traceGeometry.dispose()
    },
    [bodyGeometry, edgeGeometry, traceGeometry],
  )

  const pins = useMemo(() => {
    const list = []
    const perSide = 7
    const span = SIZE * 0.72
    for (let i = 0; i < perSide; i++) {
      const offset = -span / 2 + (span / (perSide - 1)) * i
      list.push({ position: [offset, -SIZE / 2 - 0.06, 0], size: [0.08, 0.13, 0.08] })
      list.push({ position: [offset, SIZE / 2 + 0.06, 0], size: [0.08, 0.13, 0.08] })
      list.push({ position: [-SIZE / 2 - 0.06, offset, 0], size: [0.13, 0.08, 0.08] })
      list.push({ position: [SIZE / 2 + 0.06, offset, 0], size: [0.13, 0.08, 0.08] })
    }
    return list
  }, [])

  return (
    <group ref={group} {...props}>
      <mesh geometry={bodyGeometry}>
        <meshBasicMaterial
          color={palette.panel}
          transparent
          opacity={theme === 'dark' ? 0.65 : 0.85}
          toneMapped={false}
        />
      </mesh>

      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color={palette.edge} transparent opacity={0.85} />
      </lineSegments>

      {pins.map((pin, index) => (
        <mesh key={index} position={pin.position}>
          <boxGeometry args={pin.size} />
          <meshBasicMaterial color={palette.pin} transparent opacity={0.8} toneMapped={false} />
        </mesh>
      ))}

      {/* die + traces */}
      <mesh position={[0, 0, DEPTH / 2 + 0.01]}>
        <boxGeometry args={[SIZE * 0.42, SIZE * 0.42, 0.02]} />
        <meshBasicMaterial color={palette.die} toneMapped={false} />
      </mesh>

      <lineSegments geometry={traceGeometry}>
        <lineBasicMaterial color={palette.codeA} transparent opacity={0.55} />
      </lineSegments>

      {/* orientation notch */}
      <mesh position={[-SIZE / 2 + 0.1, SIZE / 2 - 0.1, DEPTH / 2 + 0.005]}>
        <circleGeometry args={[0.04, 20]} />
        <meshBasicMaterial color={palette.edge} transparent opacity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

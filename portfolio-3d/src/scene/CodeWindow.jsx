import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useTheme, scenePalette } from '../lib/theme'

const W = 3.3
const H = 2.1

// width + indent of each "line of code"
const LINES = [
  { width: 0.75, indent: 0.1 },
  { width: 1.45, indent: 0.1 },
  { width: 0.55, indent: 0.38 },
  { width: 1.15, indent: 0.38 },
  { width: 0.8, indent: 0.38 },
  { width: 0.9, indent: 0.1 },
  { width: 1.6, indent: 0.1 },
  { width: 0.5, indent: 0.38 },
  { width: 1.05, indent: 0.38 },
  { width: 0.7, indent: 0.1 },
]

/**
 * A floating code editor, built from real geometry and animated like someone
 * is typing. Clearly "programming", fully procedural.
 */
export default function CodeWindow(props) {
  const theme = useTheme()
  const palette = scenePalette[theme]

  const group = useRef()
  const rowsRef = useRef([])
  const cursor = useRef()

  const panelGeometry = useMemo(() => new THREE.BoxGeometry(W, H, 0.06), [])
  const edgeGeometry = useMemo(() => new THREE.EdgesGeometry(panelGeometry), [panelGeometry])

  useEffect(
    () => () => {
      panelGeometry.dispose()
      edgeGeometry.dispose()
    },
    [panelGeometry, edgeGeometry],
  )

  const rows = useMemo(
    () =>
      LINES.map((line, index) => ({
        ...line,
        x: -W / 2 + 0.2 + line.indent,
        y: H / 2 - 0.46 - index * 0.15,
      })),
    [],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime

    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.35) * 0.22
      group.current.rotation.x = Math.cos(t * 0.22) * 0.06
      group.current.position.y = Math.sin(t * 0.5) * 0.08
    }

    // typing loop
    const cycle = 10
    const time = t % cycle
    let lastProgress = 0
    rows.forEach((row, index) => {
      const mesh = rowsRef.current[index]
      if (!mesh) return
      const start = 0.7 + index * 0.2
      const progress = THREE.MathUtils.clamp((time - start) / 0.16, 0, 1)
      lastProgress = progress
      mesh.scale.x = Math.max(0.001, progress)
      mesh.position.x = row.x + (row.width * progress) / 2
    })

    if (cursor.current) {
      const last = rows[rows.length - 1]
      const done = time > 0.7 + rows.length * 0.2
      cursor.current.visible = done && lastProgress > 0.9 ? Math.sin(t * 6) > 0 : lastProgress > 0
      cursor.current.position.set(
        last.x + last.width * lastProgress + 0.06,
        last.y,
        0.05,
      )
    }
  })

  return (
    <group ref={group} {...props}>
      <mesh geometry={panelGeometry}>
        <meshBasicMaterial
          color={palette.panel}
          transparent
          opacity={theme === 'dark' ? 0.75 : 0.65}
          toneMapped={false}
        />
      </mesh>

      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color={palette.edge} transparent opacity={0.9} />
      </lineSegments>

      {/* title bar dots */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-W / 2 + 0.2 + i * 0.12, H / 2 - 0.16, 0.04]}>
          <circleGeometry args={[0.032, 20]} />
          <meshBasicMaterial color={palette.edge} transparent opacity={0.7} toneMapped={false} />
        </mesh>
      ))}

      {/* title separator */}
      <mesh position={[0, H / 2 - 0.3, 0.04]}>
        <planeGeometry args={[W - 0.32, 0.006]} />
        <meshBasicMaterial color={palette.edge} transparent opacity={0.35} toneMapped={false} />
      </mesh>

      {/* code lines */}
      {rows.map((row, index) => (
        <mesh
          key={index}
          ref={(el) => (rowsRef.current[index] = el)}
          position={[row.x, row.y, 0.04]}
          scale={[0.001, 1, 1]}
        >
          <planeGeometry args={[row.width, 0.05]} />
          <meshBasicMaterial
            color={index % 3 === 0 ? palette.codeA : palette.codeB}
            transparent
            opacity={index % 3 === 0 ? 0.9 : 0.55}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* blinking cursor */}
      <mesh ref={cursor} position={[0, 0, 0.05]}>
        <planeGeometry args={[0.055, 0.075]} />
        <meshBasicMaterial color={palette.cursor} toneMapped={false} />
      </mesh>
    </group>
  )
}

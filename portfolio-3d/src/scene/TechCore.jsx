import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useTheme, scenePalette } from '../lib/theme'

/**
 * A "digital core": a fibonacci-distributed network of nodes connected by
 * glowing edges, wrapped around counter-rotating wireframe polyhedra.
 * Purely procedural - no models or textures.
 */
function buildNetwork(count, radius, threshold, colorA, colorB) {
  const golden = Math.PI * (3 - Math.sqrt(5))
  const points = []

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const ring = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = golden * i
    points.push(
      new THREE.Vector3(Math.cos(theta) * ring * radius, y * radius, Math.sin(theta) * ring * radius),
    )
  }

  const pointPositions = new Float32Array(points.length * 3)
  points.forEach((p, i) => {
    pointPositions[i * 3] = p.x
    pointPositions[i * 3 + 1] = p.y
    pointPositions[i * 3 + 2] = p.z
  })

  const linePositions = []
  const lineColors = []
  const a = new THREE.Color(colorA)
  const b = new THREE.Color(colorB)
  const color = new THREE.Color()
  const limit = threshold * radius

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      if (points[i].distanceTo(points[j]) > limit) continue
      color.copy(a).lerp(b, (points[i].y / radius + 1) / 2)
      linePositions.push(
        points[i].x, points[i].y, points[i].z,
        points[j].x, points[j].y, points[j].z,
      )
      lineColors.push(color.r, color.g, color.b, color.r, color.g, color.b)
    }
  }

  return {
    pointPositions,
    linePositions: new Float32Array(linePositions),
    lineColors: new Float32Array(lineColors),
  }
}

export default function TechCore({
  radius = 1.7,
  count = 110,
  threshold = 0.62,
  spin = 0.05,
  nodeColor,
  ringColor,
  lineColorA,
  lineColorB,
  ...props
}) {
  const theme = useTheme()
  const palette = scenePalette[theme]
  const dark = theme === 'dark'

  const node = nodeColor ?? palette.node
  const ring = ringColor ?? palette.ring
  const lineA = lineColorA ?? palette.lineA
  const lineB = lineColorB ?? palette.lineB

  const group = useRef()
  const inner = useRef()
  const web = useRef()

  const { pointPositions, linePositions, lineColors } = useMemo(
    () => buildNetwork(count, radius, threshold, lineA, lineB),
    [count, radius, threshold, lineA, lineB],
  )

  const pointsGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(pointPositions, 3))
    return geometry
  }, [pointPositions])

  const linesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3))
    return geometry
  }, [linePositions, lineColors])

  useEffect(
    () => () => {
      pointsGeometry.dispose()
      linesGeometry.dispose()
    },
    [pointsGeometry, linesGeometry],
  )

  const lineBase = dark ? 0.32 : 0.48

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y += delta * spin
      group.current.rotation.x = Math.sin(t * 0.2) * 0.2
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.25
      inner.current.rotation.z += delta * 0.15
    }
    if (web.current) {
      web.current.material.opacity = lineBase + Math.sin(t * 1.2) * 0.08
    }
  })

  return (
    <group ref={group} {...props}>
      <points geometry={pointsGeometry}>
        <pointsMaterial
          color={node}
          size={dark ? 0.05 : 0.045}
          sizeAttenuation
          transparent
          opacity={0.9}
          blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </points>

      <lineSegments ref={web} geometry={linesGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={lineBase}
          blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>

      <group ref={inner}>
        <mesh>
          <icosahedronGeometry args={[radius * 0.34, 1]} />
          <meshBasicMaterial color={node} wireframe transparent opacity={0.28} toneMapped={false} />
        </mesh>
        <mesh rotation={[0.6, 0.4, 0]}>
          <octahedronGeometry args={[radius * 0.065, 0]} />
          <meshBasicMaterial color={palette.core} toneMapped={false} />
        </mesh>
        <mesh rotation={[0.6, 0.4, 0]}>
          <octahedronGeometry args={[radius * 0.15, 0]} />
          <meshBasicMaterial color={node} wireframe transparent opacity={0.4} toneMapped={false} />
        </mesh>
      </group>

      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[radius * 1.25, 0.005, 6, 220]} />
        <meshBasicMaterial
          color={ring}
          transparent
          opacity={dark ? 0.5 : 0.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import pointsVert from '../shaders/points.vert.glsl?raw'
import pointsFrag from '../shaders/points.frag.glsl?raw'
import { useTheme } from '../lib/theme'

const srgb = (hex) => new THREE.Color(hex).convertLinearToSRGB()

function buildGeometry(count, shape, radius, sx, sy, sz) {
  const positions = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const seeds = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    const i3 = i * 3

    if (shape === 'sphere') {
      const r = radius * (0.55 + Math.random() * 0.45)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = r * Math.cos(phi)
      positions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    } else if (shape === 'wave') {
      const x = (Math.random() - 0.5) * sx
      const z = (Math.random() - 0.5) * sz
      positions[i3] = x
      positions[i3 + 1] = Math.sin(x * 0.8) * 0.4 + Math.cos(z * 0.7) * 0.4 + (Math.random() - 0.5) * 0.2
      positions[i3 + 2] = z
    } else {
      positions[i3] = (Math.random() - 0.5) * sx
      positions[i3 + 1] = (Math.random() - 0.5) * sy
      positions[i3 + 2] = (Math.random() - 0.5) * sz
    }

    scales[i] = 0.35 + Math.random() * 1.1
    seeds[i] = Math.random()
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
  return geometry
}

export default function PointsField({
  count = 700,
  shape = 'sphere',
  radius = 3.5,
  spread = [6, 4, 3],
  colorA = '#7b5cff',
  colorB = '#22e6ff',
  spin = 0.02,
  ...props
}) {
  const points = useRef()
  const dpr = useThree((state) => state.viewport.dpr)
  const theme = useTheme()
  const dark = theme === 'dark'

  const [sx, sy, sz] = spread
  const geometry = useMemo(
    () => buildGeometry(count, shape, radius, sx, sy, sz),
    [count, shape, radius, sx, sy, sz],
  )

  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(dpr, 2) },
      uColorA: { value: srgb(colorA) },
      uColorB: { value: srgb(colorB) },
    }),
    [dpr, colorA, colorB],
  )

  useFrame((state, delta) => {
    uniforms.uTime.value += delta
    if (points.current) points.current.rotation.y += delta * spin
  })

  return (
    <points ref={points} {...props}>
      <primitive object={geometry} attach="geometry" />
      <shaderMaterial
        vertexShader={pointsVert}
        fragmentShader={pointsFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
        toneMapped={false}
      />
    </points>
  )
}

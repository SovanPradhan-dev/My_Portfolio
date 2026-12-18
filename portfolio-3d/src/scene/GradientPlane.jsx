import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import noise from '../shaders/noise.glsl?raw'
import planeVert from '../shaders/plane.vert.glsl?raw'
import planeFrag from '../shaders/plane.frag.glsl?raw'
import { pointerState } from '../lib/pointer'

const srgb = (hex) => new THREE.Color(hex).convertLinearToSRGB()

export default function GradientPlane({
  scale = [16, 9],
  intensity = 1,
  soft = false,
  colorA = '#050614',
  colorB = '#1257ff',
  colorC = '#ff2fd0',
  ...props
}) {
  const smooth = useRef({ x: 0, y: 0 })

  const uniforms = useMemo(
    () => ({
      uTime: { value: Math.random() * 20 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uIntensity: { value: intensity },
      uSoft: { value: soft ? 1 : 0 },
      uColorA: { value: srgb(colorA) },
      uColorB: { value: srgb(colorB) },
      uColorC: { value: srgb(colorC) },
    }),
    [intensity, soft, colorA, colorB, colorC],
  )

  useFrame((state, delta) => {
    uniforms.uTime.value += delta
    smooth.current.x += (pointerState.x - smooth.current.x) * 0.04
    smooth.current.y += (pointerState.y - smooth.current.y) * 0.04
    uniforms.uMouse.value.set(smooth.current.x, smooth.current.y)
  })

  return (
    <mesh {...props}>
      <planeGeometry args={scale} />
      <shaderMaterial
        vertexShader={planeVert}
        fragmentShader={[noise, planeFrag].join('\n')}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

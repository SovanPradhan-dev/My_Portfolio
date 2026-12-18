import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import noise from '../shaders/noise.glsl?raw'
import blobVert from '../shaders/blob.vert.glsl?raw'
import blobFrag from '../shaders/blob.frag.glsl?raw'
import { pointerState } from '../lib/pointer'

// Uniform colors are read back as-is by our display-space shaders,
// so convert three's linear working-space colors back to sRGB.
const srgb = (hex) => new THREE.Color(hex).convertLinearToSRGB()

export default function ShaderBlob({
  radius = 1.5,
  detail = 32,
  amplitude = 0.3,
  speed = 0.22,
  spin = 0.07,
  colorA = '#0a1b4d',
  colorB = '#18d9ff',
  colorC = '#ff37c7',
  children,
  ...props
}) {
  const mesh = useRef()
  const smooth = useRef({ x: 0, y: 0 })
  const target = useMemo(() => new THREE.Vector3(), [])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: 0 },
      uMouse: { value: new THREE.Vector3(0, 0, 1) },
      uAmplitude: { value: amplitude },
      uSpeed: { value: speed },
      uColorA: { value: srgb(colorA) },
      uColorB: { value: srgb(colorB) },
      uColorC: { value: srgb(colorC) },
    }),
    [amplitude, speed, colorA, colorB, colorC],
  )

  useFrame((state, delta) => {
    const material = mesh.current?.material
    if (!material) return

    const u = material.uniforms
    u.uTime.value += delta

    // damped pointer following
    smooth.current.x += (pointerState.x - smooth.current.x) * 0.05
    smooth.current.y += (pointerState.y - smooth.current.y) * 0.05
    target.set(smooth.current.x, smooth.current.y, 0.6)
    u.uMouse.value.lerp(target, 0.08)
    u.uPointer.value += (Math.min(1, target.length()) - u.uPointer.value) * 0.05

    mesh.current.rotation.y += delta * spin
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.15
  })

  return (
    <mesh ref={mesh} {...props}>
      {children ?? <icosahedronGeometry args={[radius, detail]} />}
      <shaderMaterial
        vertexShader={[noise, blobVert].join('\n')}
        fragmentShader={blobFrag}
        uniforms={uniforms}
        toneMapped={false}
      />
    </mesh>
  )
}

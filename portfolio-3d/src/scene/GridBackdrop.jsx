import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import noise from '../shaders/noise.glsl?raw'
import gridVert from '../shaders/grid.vert.glsl?raw'
import gridFrag from '../shaders/grid.frag.glsl?raw'
import { pointerState } from '../lib/pointer'
import { useTheme, scenePalette } from '../lib/theme'

export default function GridBackdrop({ scale = [16, 9], opacity = 0.55, color, ...props }) {
  const theme = useTheme()
  const palette = scenePalette[theme]
  const smooth = useRef({ x: 0, y: 0 })

  // the grid reads much heavier on a light page - scale it back there
  const finalOpacity = opacity * (theme === 'dark' ? 1 : 0.32)

  const uniforms = useMemo(
    () => ({
      uTime: { value: Math.random() * 20 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(color ?? palette.grid).convertLinearToSRGB() },
      uOpacity: { value: finalOpacity },
    }),
    [color, palette.grid, finalOpacity],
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
        vertexShader={gridVert}
        fragmentShader={[noise, gridFrag].join('\n')}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

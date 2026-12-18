import { useMemo } from 'react'
import { Float } from '@react-three/drei'
import SceneCanvas from './SceneCanvas'
import ShaderBlob from './ShaderBlob'
import PointsField from './PointsField'
import GradientPlane from './GradientPlane'

export default function ProjectsScene() {
  const isMobile = useMemo(() => window.innerWidth < 768, [])

  return (
    <SceneCanvas className="projects__canvas" dpr={[1, 1.5]}>
      <GradientPlane
        position={[0, 0, -3.5]}
        scale={[16, 9]}
        intensity={0.7}
        colorA="#050614"
        colorB="#3b1dff"
        colorC="#ff2fd0"
      />

      <Float speed={1.4} rotationIntensity={0.9} floatIntensity={1}>
        <ShaderBlob
          position={isMobile ? [-2, 1.6, -1] : [-3.4, 1.5, -0.5]}
          radius={0.85}
          detail={isMobile ? 16 : 32}
          amplitude={0.13}
          speed={0.35}
          colorA="#120a3d"
          colorB="#7b5cff"
          colorC="#22e6ff"
        >
          <torusKnotGeometry args={[0.62, 0.2, 160, 20]} />
        </ShaderBlob>
      </Float>

      <Float speed={1.1} rotationIntensity={0.6} floatIntensity={0.9}>
        <ShaderBlob
          position={isMobile ? [2.2, -1.7, 0] : [3.3, -1.2, 0]}
          radius={0.45}
          detail={20}
          amplitude={0.08}
          speed={0.3}
          colorA="#2a0830"
          colorB="#ff3ec8"
          colorC="#22e6ff"
        />
      </Float>

      <PointsField
        count={isMobile ? 160 : 320}
        shape="cloud"
        spread={[10, 5.5, 3]}
        colorA="#ff3ec8"
        colorB="#7b5cff"
      />
    </SceneCanvas>
  )
}

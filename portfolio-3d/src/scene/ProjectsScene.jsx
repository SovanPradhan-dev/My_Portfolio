import { useMemo } from 'react'
import SceneCanvas from './SceneCanvas'
import TechCore from './TechCore'
import PointsField from './PointsField'
import GradientPlane from './GradientPlane'
import FloatGroup from './FloatGroup'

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

      <FloatGroup speed={1.4} rotationIntensity={0.9} floatIntensity={1}>
        <TechCore
          position={isMobile ? [-2, 1.6, -1] : [-3.4, 1.5, -0.5]}
          radius={0.95}
          count={isMobile ? 50 : 80}
          threshold={0.7}
          spin={0.09}
          nodeColor="#ff3ec8"
          ringColor="#22e6ff"
        />
      </FloatGroup>

      <FloatGroup speed={1.1} rotationIntensity={0.6} floatIntensity={0.9}>
        <TechCore
          position={isMobile ? [2.2, -1.7, 0] : [3.4, -1.3, 0]}
          radius={0.5}
          count={40}
          threshold={0.8}
          spin={-0.12}
          nodeColor="#7b5cff"
          ringColor="#ff3ec8"
        />
      </FloatGroup>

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

import { useMemo } from 'react'
import SceneCanvas from './SceneCanvas'
import Chip from './Chip'
import GridBackdrop from './GridBackdrop'
import FloatGroup from './FloatGroup'

export default function ProjectsScene() {
  const isMobile = useMemo(() => window.innerWidth < 768, [])

  return (
    <SceneCanvas className="projects__canvas" dpr={[1, 1.5]}>
      <GridBackdrop position={[0, 0, -3.5]} scale={[16, 9]} opacity={0.5} />

      <FloatGroup speed={1.4} rotationIntensity={0.5} floatIntensity={1}>
        <Chip position={isMobile ? [-1.9, 1.5, -1] : [-2.9, 1.35, -0.6]} scale={0.95} />
      </FloatGroup>

      <FloatGroup speed={1.1} rotationIntensity={0.4} floatIntensity={0.9}>
        <Chip position={isMobile ? [2.1, -1.7, 0] : [3.05, -1.1, 0]} scale={0.5} />
      </FloatGroup>
    </SceneCanvas>
  )
}

import { useMemo } from 'react'
import SceneCanvas from './SceneCanvas'
import Chip from './Chip'
import GridBackdrop from './GridBackdrop'

export default function ContactScene() {
  const isMobile = useMemo(() => window.innerWidth < 768, [])

  return (
    <SceneCanvas className="contact__canvas" dpr={[1, 1.5]}>
      <GridBackdrop position={[0, 0, -3]} scale={[14, 8]} opacity={0.45} />

      <Chip scale={isMobile ? 0.7 : 0.95} />
    </SceneCanvas>
  )
}

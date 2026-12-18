// Global normalized pointer state, shared between DOM overlays and WebGL scenes.
// x/y are in the -1..1 range, y pointing up.

export const pointerState = { x: 0, y: 0 }

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (event) => {
      pointerState.x = (event.clientX / window.innerWidth) * 2 - 1
      pointerState.y = -(event.clientY / window.innerHeight) * 2 + 1
    },
    { passive: true },
  )
}

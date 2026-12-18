# Sovan Pradhan · 3D Portfolio

An immersive, fully 3D personal portfolio built with **React (JavaScript)**, **Three.js**,
**React Three Fiber**, custom **GLSL shaders**, **GSAP + ScrollTrigger** and **Lenis**.

Content is sourced from `Sovan_Pradhan_Resume_v7` and [github.com/SovanPradhan-dev](https://github.com/SovanPradhan-dev).

## Highlights

- **3D & WebGL** - procedural, tech-flavoured objects rendered with React Three Fiber:
  a floating code editor with a live typing animation and CPU chips with pins,
  dies and circuit traces. No models or textures.
- **Custom GLSL** - a living circuit-grid backdrop: simplex-noise warped lines,
  pulsing cells, a scan sweep and a pointer lens that bends the grid around the
  cursor (`src/shaders`).
- **Scroll choreography** - a pinned statement section, scrubbed timelines, count-up
  stats and staggered reveals, all driven by GSAP ScrollTrigger.
- **Smooth scrolling** - Lenis inertia scrolling wired into the GSAP ticker so pins
  and scrubs stay perfectly in sync.
- **Liquid glass UI** - layered blur/saturation, prismatic rims, edge-lens highlights
  and a pointer-tracked sheen across cards and buttons. Ships in a light
  iOS-inspired theme with a dark theme toggle (`data-theme`).
- **Performance** - offscreen WebGL canvases pause via IntersectionObserver, geometry
  detail adapts to mobile and each scene is a handful of draw calls.

## Run it

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder anywhere (GitHub Pages, Netlify, Vercel...).
`vite.config.js` uses `base: './'`, so relative hosting works out of the box.

## Structure

```
src/
  components/   DOM sections + UI primitives (Hero, About, Projects, ...)
  data/         All portfolio content (from the résumé + GitHub)
  hooks/        Lenis/GSAP setup, in-view detection, glass light
  lib/          Pointer state and asset helpers
  scene/        React Three Fiber scenes and 3D objects
  shaders/      Custom GLSL (simplex noise, fluid plane, particles)
public/         Portrait and résumé PDF
```

## Stack

React 19 · Vite · Three.js · @react-three/fiber · GSAP (ScrollTrigger) · Lenis

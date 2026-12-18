import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useGlassLight } from './hooks/useGlassLight'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Statement from './components/Statement'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App() {
  const [started, setStarted] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const { scrollTo, stop, start } = useSmoothScroll()
  useGlassLight()

  // Freeze scrolling behind the preloader, release it once the curtain lifts.
  useEffect(() => {
    if (!loaded) stop()
    else start()
  }, [loaded, stop, start])

  const reveal = useCallback(() => setStarted(true), [])
  const finish = useCallback(() => {
    setLoaded(true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      <Cursor />
      {!loaded && <Preloader onReveal={reveal} onDone={finish} />}
      <Navbar
        onNavigate={scrollTo}
        ready={started}
        stopScroll={stop}
        startScroll={start}
      />
      <main>
        <Hero ready={started} onNavigate={scrollTo} />
        <Statement />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact onNavigate={scrollTo} />
      </main>
    </>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTheme } from '../lib/theme'

gsap.registerPlugin(ScrollTrigger)

const TEXT =
  'I turn complex systems into products people enjoy using - from bank-grade IoT platforms to real-time 3D on the web.'

const WORDS = TEXT.split(' ')

/**
 * Pinned scroll storytelling: the section locks while each word
 * lights up, then releases. Falls back to a simple fade on small screens.
 */
export default function Statement() {
  const section = useRef(null)
  const pinned = useRef(null)
  const theme = useTheme()

  useEffect(() => {
    const mm = gsap.matchMedia()
    const lit = theme === 'dark' ? '#eef1f8' : '#0b0d12'

    mm.add('(min-width: 900px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: '+=130%',
          pin: pinned.current,
          scrub: 1,
        },
      })
      tl.to('.statement__word', { color: lit, stagger: 0.1, ease: 'none' })
    })

    mm.add('(max-width: 899px)', () => {
      gsap.fromTo(
        '.statement__word',
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            start: 'top 80%',
            end: 'bottom 55%',
            scrub: true,
          },
        },
      )
    })

    return () => mm.revert()
  }, [theme])

  return (
    <section className="statement" id="statement" ref={section}>
      <div className="statement__pin" ref={pinned}>
        <span className="statement__label">(The short version)</span>
        <p className="statement__text">
          {WORDS.map((word, index) => (
            <span className="statement__word" key={`${word}-${index}`}>
              {word}{' '}
            </span>
          ))}
        </p>
        <div className="statement__orb" aria-hidden="true" />
      </div>
    </section>
  )
}

import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollSequence from './ScrollSequence'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hero Component
 *
 * - Shows loading bar while images preload
 * - Once loaded, shows the pinned canvas with overlay text
 * - Text fades out as the user starts scrolling
 * - After all 51 frames play, unpin and reveal the rest of the page
 */
function Hero() {
  const [loadProgress, setLoadProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const overlayRef = useRef(null)
  const indicatorRef = useRef(null)

  useEffect(() => {
    if (!isLoaded) return

    const ctx = gsap.context(() => {
      // Fade out the overlay text in the first 400px of scroll
      gsap.to(overlayRef.current, {
        opacity: 0,
        y: -60,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: '.scroll-sequence',
          start: 'top top',
          end: '+=400',
          scrub: true,
        },
      })

      // Fade out scroll indicator immediately
      gsap.to(indicatorRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: '.scroll-sequence',
          start: 'top top',
          end: '+=150',
          scrub: true,
        },
      })
    })

    return () => ctx.revert()
  }, [isLoaded])

  return (
    <section className="hero">
      {/* Preload progress screen */}
      {!isLoaded && (
        <div className="hero__loader">
          <div className="hero__loader-content">
            <h2 className="hero__loader-title">Loading Experience</h2>
            <div className="hero__loader-bar-wrap">
              <div
                className="hero__loader-bar"
                style={{ transform: `scaleX(${loadProgress})` }}
              />
            </div>
            <span className="hero__loader-percent">
              {Math.round(loadProgress * 100)}%
            </span>
          </div>
        </div>
      )}

      {/* Overlay text */}
      <div
        ref={overlayRef}
        className="hero__overlay"
        style={{ opacity: isLoaded ? 1 : 0 }}
      >
        <h1 className="hero__title">Scroll to Experience</h1>
        <p className="hero__subtitle">
          Discover precision engineering in every detail
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={indicatorRef}
        className="hero__scroll-indicator"
        style={{ opacity: isLoaded ? 1 : 0 }}
      >
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </div>

      {/* The canvas sequence */}
      <ScrollSequence
        onLoadProgress={setLoadProgress}
        onLoadComplete={() => setIsLoaded(true)}
      />
    </section>
  )
}

export default Hero

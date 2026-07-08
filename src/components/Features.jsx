import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Features.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Features Section
 * 
 * Showcases key product features with scroll-triggered
 * animations and parallax effects.
 */

const features = [
  {
    id: 1,
    title: 'Swiss Movement',
    description: 'Precision-engineered automatic movement with 28,800 vibrations per hour for unmatched accuracy.',
    icon: '⚙️',
  },
  {
    id: 2,
    title: 'Sapphire Crystal',
    description: 'Scratch-resistant sapphire crystal with anti-reflective coating for crystal-clear visibility.',
    icon: '💎',
  },
  {
    id: 3,
    title: 'Water Resistant',
    description: 'Rated to 300 meters depth, built for both the boardroom and the ocean floor.',
    icon: '🌊',
  },
  {
    id: 4,
    title: 'Titanium Case',
    description: 'Aerospace-grade titanium offers superior strength at a fraction of the weight.',
    icon: '🛡️',
  },
]

function Features() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title parallax
      gsap.from(titleRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
          end: 'top 65%',
          scrub: 1,
        },
      })

      // Feature cards staggered reveal
      cardsRef.current.forEach((card, index) => {
        if (!card) return

        gsap.from(card, {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 1,
          },
        })

        // Subtle parallax on each card
        gsap.to(card, {
          y: -20 * (index % 2 === 0 ? 1 : -1),
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="features">
      <div className="section-container">
        <h2 ref={titleRef} className="features__title">
          Exceptional in Every Way
        </h2>
        <div className="features__grid">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="features__card"
            >
              <span className="features__card-icon">{feature.icon}</span>
              <h3 className="features__card-title">{feature.title}</h3>
              <p className="features__card-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

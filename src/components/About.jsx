import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * About Section
 * 
 * Reveals content with parallax and fade-in effects
 * as the user scrolls past the hero animation.
 */
function About() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const textRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
          end: 'top 60%',
          scrub: 1,
        },
      })

      // Text paragraphs animation
      gsap.from(textRef.current.children, {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      })

      // Stats animation
      gsap.from(statsRef.current.children, {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
          end: 'top 60%',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="about">
      <div className="section-container">
        <div className="about__content">
          <h2 ref={titleRef} className="about__title">
            Crafted with Precision
          </h2>
          <div ref={textRef} className="about__text">
            <p>
              Every detail has been meticulously designed to deliver an 
              unparalleled experience. From the sweep of the second hand 
              to the luster of the case, perfection is not optional—it's 
              fundamental.
            </p>
            <p>
              Our timepieces represent the culmination of decades of 
              horological expertise, blending traditional craftsmanship 
              with cutting-edge technology.
            </p>
          </div>
          <div ref={statsRef} className="about__stats">
            <div className="about__stat">
              <span className="about__stat-number">50+</span>
              <span className="about__stat-label">Years of Heritage</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">200+</span>
              <span className="about__stat-label">Components</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">72hr</span>
              <span className="about__stat-label">Power Reserve</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

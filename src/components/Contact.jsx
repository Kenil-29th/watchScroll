import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Contact Section
 * 
 * Final section with contact information and a CTA.
 * Includes scroll-triggered animations and a footer.
 */
function Contact() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const contentRef = useRef(null)
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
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

      // Content animation
      gsap.from(contentRef.current.children, {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 85%',
          end: 'top 60%',
          scrub: 1,
        },
      })

      // Footer fade in
      gsap.from(footerRef.current, {
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          end: 'top 80%',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="contact">
      <div className="section-container">
        <h2 ref={titleRef} className="contact__title">
          Get in Touch
        </h2>
        <div ref={contentRef} className="contact__content">
          <p className="contact__description">
            Interested in our timepieces? Reach out to discover more about 
            our collections and find the perfect watch for every occasion.
          </p>
          <div className="contact__cta">
            <a href="#" className="contact__button">
              Schedule a Consultation
            </a>
            <a href="#" className="contact__button contact__button--outline">
              View Collection
            </a>
          </div>
          <div className="contact__info">
            <div className="contact__info-item">
              <span className="contact__info-label">Email</span>
              <span className="contact__info-value">hello@timepiece.com</span>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-label">Phone</span>
              <span className="contact__info-value">+1 (555) 123-4567</span>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-label">Location</span>
              <span className="contact__info-value">Geneva, Switzerland</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer ref={footerRef} className="contact__footer">
        <div className="section-container">
          <div className="contact__footer-content">
            <span className="contact__footer-brand">TIMEPIECE</span>
            <span className="contact__footer-copy">
              &copy; 2025 Timepiece. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </section>
  )
}

export default Contact

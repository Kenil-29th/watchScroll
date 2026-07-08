import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Gallery.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Gallery Section
 * 
 * Displays select frames from the animation as a curated gallery
 * with scroll-triggered reveal animations.
 */

// Use select frames from the sequence as gallery items
const galleryItems = [
  { id: 1, frame: '005', caption: 'The Crown' },
  { id: 2, frame: '015', caption: 'The Dial' },
  { id: 3, frame: '025', caption: 'The Movement' },
  { id: 4, frame: '035', caption: 'The Case' },
  { id: 5, frame: '045', caption: 'The Bracelet' },
  { id: 6, frame: '051', caption: 'Complete View' },
]

function Gallery() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const itemsRef = useRef([])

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

      // Gallery items staggered reveal with scale
      itemsRef.current.forEach((item) => {
        if (!item) return

        gsap.from(item, {
          y: 60,
          opacity: 0,
          scale: 0.9,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 1,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="gallery">
      <div className="section-container">
        <h2 ref={titleRef} className="gallery__title">
          Gallery
        </h2>
        <div className="gallery__grid">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (itemsRef.current[index] = el)}
              className="gallery__item"
            >
              <div className="gallery__item-image">
                <img
                  src={`/ezgif-2050577b67287cce-jpg/ezgif-frame-${item.frame}.jpg`}
                  alt={item.caption}
                  loading="lazy"
                />
              </div>
              <span className="gallery__item-caption">{item.caption}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery

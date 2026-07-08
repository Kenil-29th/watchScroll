import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FRAME_COUNT = 51
const SCROLL_DISTANCE = 3000 // px of scroll to play through all frames

/**
 * ScrollSequence — the core scroll-driven frame animation.
 *
 * How it works:
 * 1. Preloads all 51 images
 * 2. Pins a full-viewport canvas in place
 * 3. As the user scrolls 3000px, GSAP scrubs through frames 1→51
 * 4. Draws to <canvas> via requestAnimationFrame for no flicker
 * 5. After last frame, unpin and allow page to continue scrolling
 */
function ScrollSequence({ onLoadProgress, onLoadComplete }) {
  const canvasRef = useRef(null)
  const wrapperRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrapper = wrapperRef.current
    if (!canvas || !wrapper) return

    const ctx = canvas.getContext('2d')
    const images = new Array(FRAME_COUNT)
    let loadedCount = 0
    let currentFrame = 0
    let tween = null

    // Build image path
    const framePath = (i) =>
      `/ezgif-2050577b67287cce-jpg/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`

    // Fit canvas to viewport, respecting devicePixelRatio
    const sizeCanvas = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      // Use 1:1 pixel mapping — DPR is handled by drawing at native image size
      canvas.width = w
      canvas.height = h
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
    }

    // Draw current frame centered/contained on canvas (no upscale blur)
    const draw = () => {
      const img = images[currentFrame]
      if (!img || !img.naturalWidth) return

      const cw = canvas.width
      const ch = canvas.height
      const iw = img.naturalWidth
      const ih = img.naturalHeight

      // "contain" logic — fit image inside canvas, no cropping
      // Never scale beyond native resolution to avoid blur
      const scale = Math.min(cw / iw, ch / ih, 1)
      const dw = iw * scale
      const dh = ih * scale
      const dx = (cw - dw) / 2
      const dy = (ch - dh) / 2

      // Disable image smoothing for sharper rendering
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'

      ctx.clearRect(0, 0, cw, ch)
      ctx.drawImage(img, dx, dy, dw, dh)
    }

    // Resize + redraw
    const onResize = () => {
      sizeCanvas()
      draw()
    }

    // Preload every image
    const preload = () =>
      new Promise((resolve) => {
        for (let i = 0; i < FRAME_COUNT; i++) {
          const img = new Image()
          img.src = framePath(i)
          img.onload = img.onerror = () => {
            loadedCount++
            onLoadProgress?.(loadedCount / FRAME_COUNT)
            if (loadedCount === FRAME_COUNT) resolve()
          }
          images[i] = img
        }
      })

    // Main init
    const init = async () => {
      sizeCanvas()
      await preload()
      onLoadComplete?.()

      // Show first frame
      draw()

      // GSAP scroll-driven animation
      const obj = { frame: 0 }
      tween = gsap.to(obj, {
        frame: FRAME_COUNT - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: `+=${SCROLL_DISTANCE}`,
          pin: true,
          scrub: 0.2,
          anticipatePin: 1,
        },
        onUpdate() {
          const f = Math.round(obj.frame)
          if (f !== currentFrame) {
            currentFrame = f
            requestAnimationFrame(draw)
          }
        },
      })
    }

    init()
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      if (tween) tween.kill()
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [])

  return (
    <div ref={wrapperRef} className="scroll-sequence">
      <canvas ref={canvasRef} className="scroll-sequence__canvas" />
    </div>
  )
}

export default ScrollSequence

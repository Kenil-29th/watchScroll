import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import './App.css'

// Register GSAP plugin once at the top level
gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // Refresh ScrollTrigger after all components mount
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="app">
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Contact />
    </div>
  )
}

export default App

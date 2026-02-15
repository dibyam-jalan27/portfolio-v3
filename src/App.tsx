import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Achievements from './components/sections/Achievements'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const cursorDot = useRef<HTMLDivElement>(null)
  const cursorRing = useRef<HTMLDivElement>(null)
  const [cursorHovering, setCursorHovering] = useState(false)

  // Custom cursor
  useEffect(() => {
    const dot = cursorDot.current
    const ring = cursorRing.current
    if (!dot || !ring) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`
    }

    // Smooth ring follow
    const animate = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    const raf = requestAnimationFrame(animate)

    // Detect hoverable elements
    const onOver = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"], .card, .magnetic')) {
        setCursorHovering(true)
      }
    }
    const onOut = () => setCursorHovering(false)

    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(h > 0 ? (window.scrollY / h) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Noise texture */}
      <div className="noise" />

      {/* Custom cursor */}
      <div ref={cursorDot} className="cursor-dot" />
      <div ref={cursorRing} className={`cursor-ring ${cursorHovering ? 'hovering' : ''}`} />

      {/* Scroll progress */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Floating geometric shapes */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Hollow ring */}
        <svg
          className="absolute"
          style={{ left: '7%', top: '20%', opacity: 0.04, animation: 'geo-float 20s ease-in-out infinite' }}
          width="80" height="80" viewBox="0 0 80 80" fill="none"
        >
          <circle cx="40" cy="40" r="36" stroke="white" strokeWidth="1" />
        </svg>

        {/* Plus / cross */}
        <svg
          className="absolute"
          style={{ right: '12%', top: '35%', opacity: 0.05, animation: 'geo-float 24s 3s ease-in-out infinite' }}
          width="24" height="24" viewBox="0 0 24 24" fill="none"
        >
          <line x1="12" y1="2" x2="12" y2="22" stroke="white" strokeWidth="1" />
          <line x1="2" y1="12" x2="22" y2="12" stroke="white" strokeWidth="1" />
        </svg>

        {/* Small dot */}
        <div
          className="absolute w-2 h-2 rounded-full bg-white"
          style={{ left: '75%', top: '70%', opacity: 0.06, animation: 'geo-float 18s 5s ease-in-out infinite' }}
        />

        {/* Triangle outline */}
        <svg
          className="absolute"
          style={{ left: '85%', top: '12%', opacity: 0.03, animation: 'geo-float 22s 2s ease-in-out infinite' }}
          width="36" height="32" viewBox="0 0 36 32" fill="none"
        >
          <polygon points="18,2 34,30 2,30" stroke="white" strokeWidth="1" fill="none" />
        </svg>

        {/* Dotted arc */}
        <svg
          className="absolute"
          style={{ left: '15%', top: '65%', opacity: 0.04, animation: 'geo-float 26s 4s ease-in-out infinite' }}
          width="60" height="60" viewBox="0 0 60 60" fill="none"
        >
          <path d="M 10 50 A 30 30 0 0 1 50 10" stroke="white" strokeWidth="1" strokeDasharray="3 5" fill="none" />
        </svg>

        {/* Small square */}
        <svg
          className="absolute"
          style={{ left: '50%', top: '80%', opacity: 0.04, animation: 'geo-float 19s 6s ease-in-out infinite' }}
          width="16" height="16" viewBox="0 0 16 16" fill="none"
        >
          <rect x="1" y="1" width="14" height="14" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      <Navbar />
      <main>
        <Hero />
        <div className="divider" />
        <About />
        <div className="divider" />
        <Experience />
        <div className="divider" />
        <Skills />
        <div className="divider" />
        <Projects />
        <div className="divider" />
        <Achievements />
        <div className="divider" />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

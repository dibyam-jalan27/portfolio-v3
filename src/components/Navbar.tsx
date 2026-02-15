import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Moon, Sun, Download } from 'lucide-react'
import { personal } from '../data/resume'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(true)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      for (const link of [...navLinks].reverse()) {
        const el = document.querySelector(link.href)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) { setActive(link.href); break }
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)]' : ''
      }`}
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group magnetic">
          <span className="text-sm font-bold font-[JetBrains_Mono,monospace] text-[var(--text)] group-hover:text-[var(--highlight)] transition-colors">
            dj<span className="text-[var(--highlight)]">.</span>
          </span>
        </a>

        {/* Desktop Nav — numbered */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs font-[JetBrains_Mono,monospace] transition-colors magnetic ${
                active === link.href
                  ? 'text-[var(--text)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              <span className="text-[var(--highlight)] mr-1">0{i + 1}.</span>
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] transition-all magnetic"
            aria-label="Toggle theme"
          >
            {dark ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <a
            href={personal.resume}
            download
            className="text-xs font-[JetBrains_Mono,monospace] text-[var(--text-muted)] hover:text-[var(--highlight)] transition-colors flex items-center gap-1.5 magnetic"
          >
            <Download size={12} />
            resume.pdf
          </a>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden items-center gap-1">
          <button onClick={toggleTheme} className="w-9 h-9 flex items-center justify-center text-[var(--text-muted)]">
            {dark ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="w-9 h-9 flex items-center justify-center text-[var(--text-muted)]">
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-[JetBrains_Mono,monospace] text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  <span className="text-[var(--highlight)] mr-2">0{i + 1}.</span>
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

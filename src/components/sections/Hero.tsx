import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, Code2, Terminal, Cpu } from 'lucide-react'
import { personal } from '../../data/resume'
import { useEffect, useState } from 'react'

const roles = ['Full Stack Engineer', 'Cloud Architect', 'DevOps Enthusiast', 'Problem Solver']

// Staggered character reveal component
function CharReveal({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.4, delay: delay + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [display, setDisplay] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const speed = isDeleting ? 30 : 60

    if (!isDeleting && display === currentRole) {
      setTimeout(() => setIsDeleting(true), 2200)
      return
    }
    if (isDeleting && display === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
      return
    }

    const timer = setTimeout(() => {
      setDisplay(
        isDeleting
          ? currentRole.slice(0, display.length - 1)
          : currentRole.slice(0, display.length + 1)
      )
    }, speed)
    return () => clearTimeout(timer)
  }, [display, isDeleting, roleIndex])

  return (
    <section className="min-h-screen flex items-center relative">
      <div className="section w-full">
        <div className="max-w-3xl relative z-10">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2.5 mb-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--highlight)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--highlight)]" />
            </span>
            <span className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace] uppercase tracking-wider">
              Open to opportunities
            </span>
          </motion.div>

          {/* Name — character by character reveal */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-[-0.05em] leading-[0.9] mb-4">
            <CharReveal text="Dibyam" delay={0.4} className="shimmer-text" />
            <br />
            <CharReveal text="Jalan." delay={0.7} className="text-[var(--text-muted)]" />
          </h1>

          {/* Typewriter role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex items-center gap-1.5 mb-6 h-8"
          >
            <span className="text-sm font-[JetBrains_Mono,monospace] text-[var(--text-muted)]">{'>'}</span>
            <span className="text-lg font-medium text-[var(--text-secondary)]">
              {display}
            </span>
            <span className="w-[2px] h-5 bg-[var(--highlight)] animate-pulse" />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="text-base text-[var(--text-muted)] leading-relaxed max-w-md mb-8"
          >
            {personal.bio}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.6 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <a href="#projects" className="btn-primary magnetic">
              See my work
              <ArrowRight size={16} />
            </a>
            <a href={personal.resume} download className="btn-ghost magnetic">
              Resume
            </a>
          </motion.div>

          {/* Socials — minimal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="flex items-center gap-6"
          >
            {[
              { icon: Github, href: personal.github, label: 'GitHub' },
              { icon: Linkedin, href: personal.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${personal.email}`, label: 'Email' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors magnetic"
                aria-label={s.label}
              >
                <s.icon size={18} />
              </a>
            ))}
            <span className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace] hidden sm:block">
              // currently @ Swiss Re
            </span>
          </motion.div>
        </div>

        {/* Overlapping Tech UI — Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block w-[500px] h-[500px]"
        >
          <div className="relative w-full h-full perspective-1000">
            
            {/* Layer 1: Code Window (Back) */}
            <motion.div
              className="absolute top-10 right-10 w-80 rounded-xl bg-[#0d1117] border border-[var(--border)] shadow-2xl overflow-hidden font-mono text-[10px]"
              initial={{ rotateY: -10, rotateX: 5, z: -50 }}
              animate={{ rotateY: -10, rotateX: 5, z: -50, y: [0, -10, 0] }}
              transition={{ y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
            >
              <div className="flex items-center gap-1.5 px-3 py-2 bg-[#161b22] border-b border-[var(--border)]">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                <div className="ml-2 text-xs text-[var(--text-muted)]">Hero.tsx</div>
              </div>
              <div className="p-4 text-blue-300 space-y-1">
                <div className="flex"><span className="text-purple-400">const</span> <span className="text-yellow-200 ml-1">Developer</span> = () <span className="text-purple-400">=&gt;</span> {'{'}</div>
                <div className="pl-4 flex"><span className="text-purple-400">const</span> stack = [<span className="text-green-300">'React'</span>, <span className="text-green-300">'Node'</span>];</div>
                <div className="pl-4 flex"><span className="text-purple-400">return</span> (</div>
                <div className="pl-8 flex">&lt;<span className="text-red-300">Future</span></div>
                <div className="pl-10 flex">vision=<span className="text-green-300">"Limitless"</span></div>
                <div className="pl-10 flex">impact=<span className="text-blue-300">{'{true}'}</span></div>
                <div className="pl-8 flex">/&gt;</div>
                <div className="pl-4 flex">)</div>
                <div>{'}'}</div>
              </div>
            </motion.div>

            {/* Layer 2: Terminal (Front Left) */}
            <motion.div
              className="absolute top-40 left-0 w-72 rounded-lg bg-black/90 border border-[var(--border)] shadow-2xl font-mono text-[10px] backdrop-blur-md"
              initial={{ rotateY: 5, rotateX: -5, z: 20 }}
              animate={{ rotateY: 5, rotateX: -5, z: 20, y: [0, 10, 0] }}
              transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
            >
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-2 text-[var(--text-muted)]">
                  <Terminal size={10} />
                  <span>bash</span>
                </div>
              </div>
              <div className="p-3 space-y-1 text-gray-300">
                <div className="flex gap-2">
                  <span className="text-green-400">➜</span>
                  <span className="text-blue-400">~</span>
                  <span>npm run deploy</span>
                </div>
                <div className="text-gray-500">// Building production...</div>
                <div className="text-green-400">✓ Compiled in 0.4s</div>
                <div className="text-green-400">✓ Linting passed</div>
                <div className="flex gap-2 pt-1 border-t border-white/10 mt-2">
                  <span className="text-green-400">➜</span>
                  <span className="text-blue-400">~</span>
                  <span className="animate-pulse">_</span>
                </div>
              </div>
            </motion.div>

            {/* Layer 3: Floating Activity Badge (Bottom Right) */}
            <motion.div
              className="absolute bottom-20 right-10 flex items-center gap-3 px-4 py-2 rounded-full bg-[var(--bg-card)] border border-[var(--highlight)]/30 backdrop-blur-md shadow-[0_0_15px_rgba(74,222,128,0.1)]"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: [0, -5, 0], opacity: 1 }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-[var(--highlight)] animate-ping absolute inset-0 opacity-75"></div>
                <div className="w-2 h-2 rounded-full bg-[var(--highlight)] relative"></div>
              </div>
              <span className="text-xs font-medium text-[var(--text)] tracking-wide">
                System Online
              </span>
            </motion.div>

            {/* Decorative Icons */}
            <motion.div 
               className="absolute top-10 left-10 text-[var(--text-muted)] opacity-20"
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Cpu size={32} />
            </motion.div>

            <motion.div 
               className="absolute bottom-10 left-20 text-[var(--highlight)] opacity-20"
               animate={{ rotate: -360 }}
               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            >
              <Code2 size={40} />
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}

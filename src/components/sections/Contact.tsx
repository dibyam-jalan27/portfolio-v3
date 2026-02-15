import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Send, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import { personal } from '../../data/resume'

const socials = [
  { icon: Github, href: personal.github, label: 'GitHub', handle: '@dibyam-jalan' },
  { icon: Linkedin, href: personal.linkedin, label: 'LinkedIn', handle: 'Dibyam Jalan' },
  { icon: Mail, href: `mailto:${personal.email}`, label: 'Email', handle: personal.email },
]

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [sent, setSent] = useState(false)

  const anim = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.4, delay },
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value
    const subject = `Portfolio Contact from ${name}`
    const body = `${message}\n\n— ${name} (${email})`
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" ref={ref}>
      <div className="section">
        <motion.p {...anim(0)} className="section-label">Contact</motion.p>
        <motion.h2 {...anim(0.05)} className="section-title mb-3">
          Let's talk
        </motion.h2>
        <motion.p {...anim(0.08)} className="section-desc mb-12">
          Have an interesting project? I'd love to hear about it.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — form */}
          <motion.form
            {...anim(0.12)}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-xs font-[JetBrains_Mono,monospace] text-[var(--text-muted)] mb-2">
                  name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/40 focus:outline-none focus:border-[var(--highlight)] transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-[JetBrains_Mono,monospace] text-[var(--text-muted)] mb-2">
                  email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/40 focus:outline-none focus:border-[var(--highlight)] transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-[JetBrains_Mono,monospace] text-[var(--text-muted)] mb-2">
                  message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/40 focus:outline-none focus:border-[var(--highlight)] transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
            </div>
            <button type="submit" className="btn-primary magnetic">
              {sent ? 'Opening Email ✓' : <>Send Message <Send size={14} /></>}
            </button>
          </motion.form>

          {/* Right — social links */}
          <motion.div {...anim(0.18)} className="space-y-0">
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                {...anim(0.2 + i * 0.07)}
                href={s.href}
                target={s.label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center justify-between py-5 border-b border-[var(--border)] group magnetic"
              >
                <div className="flex items-center gap-3">
                  <s.icon size={16} className="text-[var(--text-muted)] group-hover:text-[var(--highlight)] transition-colors" />
                  <div>
                    <p className="text-sm text-[var(--text)] group-hover:text-[var(--highlight)] transition-colors">{s.label}</p>
                    <p className="text-xs text-[var(--text-muted)]">{s.handle}</p>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-[var(--text-muted)] group-hover:text-[var(--highlight)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

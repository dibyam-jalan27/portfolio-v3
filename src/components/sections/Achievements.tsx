import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { achievements } from '../../data/resume'

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const anim = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.4, delay },
  })

  return (
    <section id="achievements" ref={ref}>
      <div className="section">
        <motion.p {...anim(0)} className="section-label">Achievements</motion.p>
        <motion.h2 {...anim(0.05)} className="section-title mb-10">
          Highlights
        </motion.h2>

        <div className="space-y-0">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              {...anim(0.1 + i * 0.05)}
              className="flex items-start gap-4 py-5 border-t border-[var(--border)] group"
            >
              <span className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace] pt-0.5 w-8 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-xl grayscale group-hover:grayscale-0 transition-all pt-0.5 shrink-0">
                {a.icon}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text)] group-hover:text-[var(--highlight)] transition-colors">
                  {a.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{a.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

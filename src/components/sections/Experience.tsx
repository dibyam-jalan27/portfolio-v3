import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { experience, education } from '../../data/resume'
import { ChevronDown } from 'lucide-react'

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const anim = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.4, delay },
  })

  return (
    <section id="experience" ref={ref}>
      <div className="section">
        <motion.p {...anim(0)} className="section-label">Experience</motion.p>
        <motion.h2 {...anim(0.05)} className="section-title mb-12">
          Where I've worked
        </motion.h2>

        <div className="space-y-0">
          {experience.map((exp, i) => (
            <ExpItem key={exp.company + exp.role} exp={exp} index={i} anim={anim} />
          ))}

          {/* Education */}
          <motion.div
            {...anim(0.35)}
            className="py-6 border-t border-[var(--border)] group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-4">
                <span className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace] w-20 shrink-0">
                  {education.period}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text)]">{education.degree}</h3>
                  <p className="text-xs text-[var(--text-muted)]">{education.school}</p>
                </div>
              </div>
              <span className="badge">GPA: {education.gpa}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ExpItem({ exp, index, anim }: { exp: typeof experience[0]; index: number; anim: (d: number) => Record<string, any> }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <motion.div
      {...anim(0.1 + index * 0.07)}
      className="py-6 border-t border-[var(--border)] group"
    >
      <div
        className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-start gap-4">
          <span className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace] w-20 shrink-0 pt-0.5">
            {exp.period.split('—')[0].trim()}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[var(--text)] group-hover:text-[var(--highlight)] transition-colors">
                {exp.role}
              </h3>
              {exp.current && (
                <span className="flex items-center gap-1 text-[10px] font-[JetBrains_Mono,monospace] text-[var(--highlight)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--highlight)] animate-pulse" />
                  now
                </span>
              )}
            </div>
            <p className="text-xs text-[var(--text-muted)]">{exp.company} · {exp.type}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {exp.impact && (
            <span className="text-xs text-[var(--highlight)] font-[JetBrains_Mono,monospace]">
              {exp.impact}
            </span>
          )}
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={14} className="text-[var(--text-muted)]" />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <div className="pl-24 pt-4">
          <ul className="space-y-2 mb-4">
            {exp.highlights.map((h, j) => (
              <li key={j} className="flex gap-2 text-sm text-[var(--text-muted)] leading-relaxed">
                <span className="text-[var(--highlight)] mt-1 flex-shrink-0 text-xs">▸</span>
                {h}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {exp.tech.map((t) => (
              <span key={t} className="badge">{t}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

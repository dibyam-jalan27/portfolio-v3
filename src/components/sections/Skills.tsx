import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { skillCategories } from '../../data/resume'

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [activeCategory, setActiveCategory] = useState(0)

  const anim = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.4, delay },
  })

  return (
    <section id="skills" ref={ref}>
      <div className="section">
        <motion.p {...anim(0)} className="section-label">Skills</motion.p>
        <motion.h2 {...anim(0.05)} className="section-title mb-10">
          My toolkit
        </motion.h2>

        {/* Category tabs */}
        <motion.div {...anim(0.1)} className="flex flex-wrap gap-2 mb-8">
          {skillCategories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(i)}
              className={`px-4 py-2 rounded-full text-xs font-[JetBrains_Mono,monospace] transition-all magnetic ${
                i === activeCategory
                  ? 'bg-[var(--text)] text-[var(--bg)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)] bg-transparent border border-[var(--border)]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Active category skills */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
        >
          {skillCategories[activeCategory].items.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="group flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] hover:border-[var(--border-hover)] transition-all magnetic"
            >
              <skill.icon
                className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[color:var(--skill-color)] transition-colors shrink-0"
                style={{ '--skill-color': skill.color } as React.CSSProperties}
              />
              <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text)] transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

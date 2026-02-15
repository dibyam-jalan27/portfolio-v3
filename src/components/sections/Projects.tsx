import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, Star, ArrowRight } from 'lucide-react'
import { projects } from '../../data/resume'

export default function Projects() {
  // Projects data updated
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const scrollRef = useRef<HTMLDivElement>(null)

  const anim = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, delay },
  })

  return (
    <section id="projects" ref={ref}>
      <div className="section !pr-0">
        <div className="pr-6">
          <motion.p {...anim(0)} className="section-label">Projects</motion.p>
          <motion.h2 {...anim(0.05)} className="section-title mb-3">
            Selected work
          </motion.h2>
          <motion.div {...anim(0.08)} className="flex items-center justify-between mb-10 pr-6">
            <p className="section-desc">
              Swipe to explore what I've built.
            </p>
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-[var(--text-muted)] hidden sm:flex items-center gap-1 text-xs font-[JetBrains_Mono,monospace]"
            >
              scroll <ArrowRight size={12} />
            </motion.div>
          </motion.div>
        </div>

        {/* Horizontal scroll */}
        <motion.div
          {...anim(0.12)}
          ref={scrollRef}
          className="projects-scroll pl-0"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} inView={inView} />
          ))}
          {/* End spacer */}
          <div className="min-w-[1.5rem] flex-shrink-0" />
        </motion.div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, inView }: { project: typeof projects[0]; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
      className="project-card card group"
    >
      {/* Top: project number */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-2">
          {project.featured && (
            <Star size={12} className="text-[var(--highlight)] fill-[var(--highlight)]" />
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
          >
            <Github size={14} />
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-[var(--text)] mb-1 group-hover:text-[var(--highlight)] transition-colors">
        {project.name}
      </h3>
      <p className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace] mb-4">
        {project.tagline}
      </p>

      {/* Description */}
      <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6 line-clamp-3">
        {project.description}
      </p>

      {/* Tech */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.tech.map((t) => (
          <span key={t} className="badge">{t}</span>
        ))}
      </div>
    </motion.div>
  )
}

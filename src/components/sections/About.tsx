import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { personal, skillCategories } from '../../data/resume'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const anim = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, delay },
  })

  const allSkillNames = skillCategories.flatMap(c => c.items.map(s => s.name))
  const totalSkills = allSkillNames.length

  // Code-style about — makes it unique and personal
  const codeLines = [
    { num: 1, content: <><span className="comment">{'// about.ts'}</span></> },
    { num: 2, content: <></> },
    { num: 3, content: <><span className="keyword">const</span> <span className="property">dibyam</span> <span className="punctuation">= {'{'}</span></> },
    { num: 4, content: <>&nbsp;&nbsp;<span className="property">location</span><span className="punctuation">:</span> <span className="string">"{personal.location}"</span><span className="punctuation">,</span></> },
    { num: 5, content: <>&nbsp;&nbsp;<span className="property">role</span><span className="punctuation">:</span> <span className="string">"App Engineer @ Swiss Re"</span><span className="punctuation">,</span></> },
    { num: 6, content: <>&nbsp;&nbsp;<span className="property">education</span><span className="punctuation">:</span> <span className="string">"B.Tech, MIT Manipal"</span><span className="punctuation">,</span></> },
    { num: 7, content: <>&nbsp;&nbsp;<span className="property">technologies</span><span className="punctuation">:</span> <span className="value">{totalSkills}</span><span className="punctuation">,</span></> },
    { num: 8, content: <>&nbsp;&nbsp;<span className="property">coffee</span><span className="punctuation">:</span> <span className="value">Infinity</span><span className="punctuation">,</span></> },
    { num: 9, content: <><span className="punctuation">{'}'}</span><span className="punctuation">;</span></> },
    { num: 10, content: <></> },
    { num: 11, content: <><span className="comment">{'// '}{personal.bio}</span></> },
  ]

  return (
    <section id="about" ref={ref}>
      <div className="section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — text */}
          <div>
            <motion.p {...anim(0)} className="section-label">About</motion.p>
            <motion.h2 {...anim(0.05)} className="section-title mb-6">
              A bit about me
            </motion.h2>
            <motion.p {...anim(0.1)} className="text-[var(--text-muted)] leading-relaxed mb-6">
              I'm a full-stack engineer who loves clean architecture,
              impactful performance optimizations, and shipping products
              that people actually enjoy using. I've saved companies
              $1,000+/month in cloud costs, made searches 10x faster,
              and I'm always looking for the next interesting problem.
            </motion.p>
            <motion.p {...anim(0.15)} className="text-[var(--text-muted)] leading-relaxed mb-8">
              When I'm not writing code, you'll find me exploring cloud
              architectures, building developer tools, or nerding out
              about observability.
            </motion.p>

            {/* Stats — inline, not a grid */}
            <motion.div {...anim(0.2)} className="flex flex-wrap gap-8">
              {[
                { value: '$1k+', label: '/mo saved' },
                { value: '10x', label: 'faster search' },
                { value: '1', label: 'yrs experience' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-bold text-[var(--text)] font-[JetBrains_Mono,monospace]">
                    {s.value}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — code block */}
          <motion.div {...anim(0.15)} className="code-block">
            <div className="code-header">
              <div className="dot" style={{ background: '#ff5f57' }} />
              <div className="dot" style={{ background: '#ffbd2e' }} />
              <div className="dot" style={{ background: '#28c840' }} />
              <span className="ml-3 text-[10px] text-[var(--text-muted)]">about.ts</span>
            </div>
            <div className="code-body">
              {codeLines.map((line, i) => (
                <motion.div
                  key={line.num}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  className="whitespace-pre-wrap break-words"
                >
                  <span className="line-num">{line.num}</span>
                  {line.content}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech marquee */}
        <motion.div {...anim(0.35)} className="mt-16 marquee-container py-4">
          <div className="marquee-track">
            {[...allSkillNames, ...allSkillNames].map((name, i) => (
              <span key={`${name}-${i}`} className="badge mx-2 whitespace-nowrap">
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

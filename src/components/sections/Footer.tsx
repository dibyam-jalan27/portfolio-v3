import { ArrowUp } from 'lucide-react'
import { personal } from '../../data/resume'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="section !py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold font-[JetBrains_Mono,monospace] text-[var(--text)]">
              dj<span className="text-[var(--highlight)]">.</span>
            </span>
            <p className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace]">
              © {new Date().getFullYear()} {personal.name}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[var(--text-muted)] font-[JetBrains_Mono,monospace]">
              react + typescript + tailwind
            </span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--highlight)] border border-[var(--border)] transition-all magnetic"
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

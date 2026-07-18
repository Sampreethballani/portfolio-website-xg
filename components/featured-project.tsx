import { ScrollReveal } from './scroll-reveal'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './brand-icons'

const TECH = [
  'Python',
  'LangGraph',
  'Gemini API',
  'SQLite',
  'GitHub Actions',
  'Telegram Bot API',
]

export function FeaturedProject() {
  return (
    <section id="work" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-heading text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Featured Project
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <article className="group relative mt-8 overflow-hidden rounded-[28px] border bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--accent-violet)] sm:p-12">
            {/* soft glow accent */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
              style={{
                background:
                  'radial-gradient(circle, #8b5cf6, transparent 70%)',
              }}
            />

            <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              AI Career Operating System
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Problem
                </h3>
                <p className="mt-3 leading-relaxed text-foreground/90">
                  Job and opportunity hunting across scattered sources —
                  internships, courses, scholarships, hackathons — is slow,
                  manual, and easy to miss things on.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  What I built
                </h3>
                <p className="mt-3 leading-relaxed text-foreground/90">
                  A multi-agent AI system in Python and LangGraph that runs
                  specialized agents across internships, jobs, courses,
                  scholarships, certifications, and hackathons — using the
                  Gemini API to filter and rank real opportunities, then pushing
                  alerts to Telegram and Email through automated GitHub Actions
                  workflows.
                </p>
              </div>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {TECH.map((tech) => (
                <li
                  key={tech}
                  className="glass rounded-full px-3 py-1.5 text-sm text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <a
              href="https://github.com/Sampreethballani/Ai-Career-OS"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[#050505] transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--accent-cyan)' }}
            >
              <GithubIcon className="h-4 w-4" /> View on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </article>
        </ScrollReveal>
      </div>
    </section>
  )
}

import { ScrollReveal } from './scroll-reveal'
import { Mail } from 'lucide-react'
import { LinkedinIcon } from './brand-icons'

const EMAIL = 'ballanisampreeth@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/sampreeth-ballani-53606b34b/'

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 py-28 sm:py-36"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[50vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 30% 40%, #00d4ff, transparent 60%), radial-gradient(circle at 70% 60%, #8b5cf6, transparent 60%)',
        }}
      />
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
            Looking for an intern who can actually ship?{' '}
            <span className="text-gradient">Let&apos;s talk.</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={120}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-[#050505] transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--accent-blue)' }}
            >
              <Mail className="h-4 w-4" /> Email me
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--accent-violet)]"
            >
              <LinkedinIcon className="h-4 w-4" /> Connect on LinkedIn
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

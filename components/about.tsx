import { ScrollReveal } from './scroll-reveal'

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <p className="font-heading text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            About
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <p className="mt-6 font-heading text-2xl leading-snug text-balance sm:text-3xl lg:text-4xl">
            I&apos;m an incoming third-year B.Tech CSE student at{' '}
            <span className="text-gradient">Amrita Vishwa Vidyapeetham</span>.
            Instead of following a set curriculum, I&apos;m running my own
            24-week, self-directed roadmap into AI/LLM engineering — DSA to
            production systems — and documenting the whole build in public under{' '}
            <span className="text-gradient">#0to100xEngineer</span>.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-muted-foreground">
            <span className="font-heading font-semibold text-gradient">8.24</span>
            <span>CGPA</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

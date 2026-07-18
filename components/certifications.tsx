import { ScrollReveal } from './scroll-reveal'

const SKILLS = [
  'Exploratory data analysis and risk profiling',
  'Predicting delinquency with AI',
  'Business report and data storytelling for collections strategy',
  'Implementing an AI-driven collections strategy',
]

export function Certifications() {
  return (
    <section className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-heading text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Certifications
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5">
          <ScrollReveal>
            <div className="group glass h-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--accent-blue)] sm:p-8">
              <h3 className="font-heading text-xl font-semibold text-foreground">
                GenAI Powered Data Analytics Job Simulation
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Tata (via Forage)
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Completed: July 2026
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border px-3 py-1.5 text-sm text-muted-foreground transition-colors group-hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

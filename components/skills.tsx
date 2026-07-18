import { ScrollReveal } from './scroll-reveal'

const groups = [
  {
    title: 'AI & LLM',
    items: ['Gemini API', 'LangGraph', 'Prompt Engineering'],
  },
  {
    title: 'Languages & Backend',
    items: ['Python', 'SQL'],
  },
  {
    title: 'Data & Automation',
    items: ['SQLite', 'BeautifulSoup', 'feedparser'],
  },
  {
    title: 'DevOps',
    items: ['GitHub Actions (CI/CD)', 'Git', 'GitHub'],
  },
  {
    title: 'Tools',
    items: ['VS Code'],
  },
]

export function Skills() {
  return (
    <section className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-heading text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Skills
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            The stack I build with
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, i) => (
            <ScrollReveal key={group.title} delay={i * 80}>
              <div className="group glass h-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--accent-blue)]">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border px-3 py-1.5 text-sm text-muted-foreground transition-colors group-hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { ScrollReveal } from './scroll-reveal'

const USER = 'Sampreethballani'

const statsUrl = `https://github-profile-summary-cards.vercel.app/api/cards/stats?username=${USER}&theme=github_dark`
const streakUrl = `https://streak-stats.demolab.com/?user=${USER}&hide_border=true&background=00000000&stroke=8B5CF6&ring=00D4FF&fire=00FFC6&currStreakLabel=00D4FF&sideLabels=F8F8F8&currStreakNum=F8F8F8&sideNums=F8F8F8&dates=A1A1AA`
const langsUrl = `https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=${USER}&theme=github_dark`
const graphUrl = `https://github-readme-activity-graph.vercel.app/graph?username=${USER}&bg_color=00000000&color=F8F8F8&title_color=00D4FF&line=8B5CF6&point=00FFC6&area=true&area_color=8B5CF6&hide_border=true`

export function GithubActivity() {
  return (
    <section className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-heading text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            GitHub Activity
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Building in public, live
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <ScrollReveal>
            <div className="glass flex items-center justify-center rounded-3xl p-6">
              <img
                src={statsUrl || '/placeholder.svg'}
                alt={`Live GitHub stats for ${USER}`}
                loading="lazy"
                className="h-auto w-full max-w-md"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <div className="glass flex items-center justify-center rounded-3xl p-6">
              <img
                src={streakUrl || '/placeholder.svg'}
                alt={`Live GitHub contribution streak for ${USER}`}
                loading="lazy"
                className="h-auto w-full max-w-md"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="glass flex items-center justify-center rounded-3xl p-6">
              <img
                src={langsUrl || '/placeholder.svg'}
                alt={`Most used languages on GitHub for ${USER}`}
                loading="lazy"
                className="h-auto w-full max-w-md"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <div className="glass flex items-center justify-center overflow-hidden rounded-3xl p-6">
              <img
                src={graphUrl || '/placeholder.svg'}
                alt={`Live GitHub contribution activity graph for ${USER}`}
                loading="lazy"
                className="h-auto w-full"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

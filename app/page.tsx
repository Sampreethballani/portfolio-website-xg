import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Certifications } from '@/components/certifications'
import { FeaturedProject } from '@/components/featured-project'
import { GithubActivity } from '@/components/github-activity'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background bg-grid">
      <SiteNav />
      <Hero />
      <About />
      <Skills />
      <Certifications />
      <FeaturedProject />
      <GithubActivity />
      <Contact />
      <footer className="border-t px-4 py-8 text-center text-sm text-muted-foreground">
        Sampreeth Ballani · Building #0to100xEngineer in public
      </footer>
    </main>
  )
}

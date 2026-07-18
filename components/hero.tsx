'use client'

import { useEffect, useRef, useState } from 'react'
import { Mail, ArrowDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './brand-icons'

const EMAIL = 'ballanisampreeth@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/sampreeth-ballani-53606b34b/'
const GITHUB = 'https://github.com/Sampreethballani'
const ROADMAP_START = new Date(2026, 6, 8) // July 8, 2026 (month is 0-indexed)

function roadmapDay() {
  const now = new Date()
  const start = new Date(
    ROADMAP_START.getFullYear(),
    ROADMAP_START.getMonth(),
    ROADMAP_START.getDate(),
  )
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const diff = Math.floor((today.getTime() - start.getTime()) / 86400000) + 1
  return Math.max(1, diff)
}

export function Hero() {
  const glowRef = useRef<HTMLDivElement | null>(null)
  const [day, setDay] = useState<number | null>(null)

  useEffect(() => {
    setDay(roadmapDay())
  }, [])

  useEffect(() => {
    const el = glowRef.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    let frame = 0
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${e.clientX}px`)
        el.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-16 sm:pt-32"
    >
      {/* Aurora */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="aurora absolute left-1/2 top-1/3 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #00d4ff, transparent 60%), radial-gradient(circle at 70% 70%, #8b5cf6, transparent 60%)',
          }}
        />
        <div
          className="aurora absolute right-[10%] top-[20%] h-[40vh] w-[40vh] rounded-full opacity-30 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, #00ffc6, transparent 65%)',
            animationDelay: '-6s',
          }}
        />
      </div>

      {/* Mouse-following glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
        style={{
          background:
            'radial-gradient(400px circle at var(--mx, 50%) var(--my, 40%), rgba(0,212,255,0.10), transparent 65%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        {/* Text */}
        <div className="order-2 md:order-1">
          <div
            className="reveal-line glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-foreground"
            style={{ animationDelay: '0.05s' }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: 'var(--accent-cyan)' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--accent-cyan)' }}
              />
            </span>
            Open to AI/LLM Engineering Internships
          </div>

          <h1
            className="reveal-line font-heading text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '0.15s' }}
          >
            I build <span className="text-gradient">multi-agent AI systems</span>{' '}
            — and I&apos;m gearing up for my first AI/LLM engineering internship
            at Atlassian.
          </h1>

          <p
            className="reveal-line mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: '0.3s' }}
          >
            Incoming 3rd-year B.Tech CS student, self-teaching production AI
            engineering one shipped project at a time.
          </p>

          <div
            className="reveal-line mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-foreground"
            style={{
              animationDelay: '0.42s',
              borderColor: 'rgba(0,212,255,0.25)',
              background: 'rgba(0,212,255,0.06)',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-blue)' }}
            />
            {day === null ? (
              <span className="text-muted-foreground">
                Calculating roadmap progress…
              </span>
            ) : (
              <span>
                <span className="font-semibold text-gradient">Day {day}</span> of
                a 24-week self-directed AI engineering roadmap
              </span>
            )}
          </div>

          <div
            className="reveal-line mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '0.54s' }}
          >
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[#050505] transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--accent-blue)' }}
            >
              <Mail className="h-4 w-4" /> Email me
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--accent-violet)]"
            >
              <LinkedinIcon className="h-4 w-4" /> Connect on LinkedIn
            </a>
          </div>

          <div
            className="reveal-line mt-8 flex items-center gap-4"
            style={{ animationDelay: '0.66s' }}
          >
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="reveal-line order-1 flex justify-center md:order-2" style={{ animationDelay: '0.2s' }}>
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-full opacity-70 blur-2xl"
              style={{
                background:
                  'conic-gradient(from 180deg, #00d4ff, #8b5cf6, #00ffc6, #00d4ff)',
              }}
            />
            <div
              className="relative rounded-full p-[3px]"
              style={{
                background:
                  'linear-gradient(135deg, #00d4ff, #8b5cf6 55%, #00ffc6)',
              }}
            >
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Sampreeth Ballani"
                width={340}
                height={340}
                className="h-56 w-56 rounded-full object-cover object-top sm:h-72 sm:w-72 lg:h-80 lg:w-80"
                style={{ backgroundColor: 'var(--surface)' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown className="animate-bob h-5 w-5" />
      </a>
    </section>
  )
}

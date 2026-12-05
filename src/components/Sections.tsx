import { useState } from 'react'
import { achievements, education, experience, interests, profile, projects, socials, tech, type TimelineItem } from '../data/profile'
import { ArrowUpRight, Check, Copy, Download, SocialIcon } from './Icons'

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="reveal mb-12 text-center">
      <h2 className="text-5xl font-semibold tracking-tight sm:text-6xl">{title}</h2>
      <p className="mt-4 text-muted">{subtitle}</p>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="pt-32">
      <SectionTitle title="Featured projects" subtitle="A selection of recent work — from design to production" />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => {
          // First card is featured; the last one also spans full width if it would sit alone in its row.
          const wide = i === 0 || (i === projects.length - 1 && (projects.length - 1) % 2 === 1)
          return (
          <a
            key={p.title}
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className={`reveal card group flex flex-col overflow-hidden p-2.5 transition hover:border-white/10 ${
              wide ? 'md:col-span-2' : ''
            }`}
          >
            <div className={`overflow-hidden rounded-[20px] bg-card-2 ${wide ? 'aspect-[16/10] md:aspect-[16/8]' : 'aspect-[16/10]'}`}>
              <img
                src={p.image}
                alt={`${p.title} preview`}
                loading="lazy"
                className="size-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-start gap-4 p-5 sm:p-6">
              <div className="flex-1">
                <p className="eyebrow">{p.tags.join(' · ')}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{p.description}</p>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/[0.06] transition group-hover:bg-accent group-hover:text-accent-ink">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </a>
          )
        })}
      </div>
      <div className="reveal mt-8 flex justify-center">
        <a
          href="https://github.com/iamalabisunday"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
        >
          <SocialIcon name="github" className="size-4" /> More on GitHub
        </a>
      </div>
    </section>
  )
}

export function Stack() {
  return (
    <section id="stack" className="pt-32">
      <SectionTitle title="Tech stack" subtitle="Building modern web experiences with industry-leading tools" />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {tech.map((t) => (
          <li key={t.name} className="reveal card flex flex-col items-center gap-4 px-4 py-8 transition hover:-translate-y-1 hover:border-white/10">
            <img src={t.icon} alt="" className={`size-12 ${t.invert ? 'invert' : ''}`} loading="lazy" />
            <span className="text-sm font-semibold text-soft">{t.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Timeline({ heading, items }: { heading: string; items: TimelineItem[] }) {
  if (!items.length) return null
  return (
    <div className="reveal card p-7 sm:p-8">
      <p className="eyebrow">{heading}</p>
      <ol className="mt-6 space-y-8">
        {items.map((it) => (
          <li key={it.title + it.org} className="relative border-l border-line pl-6">
            <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-accent" />
            <p className="text-xs font-semibold text-muted">{it.period}</p>
            <h3 className="mt-1.5 text-lg font-semibold">{it.title}</h3>
            <p className="text-sm text-soft">{it.org}</p>
            {it.points.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                {it.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-muted" />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Experience() {
  if (!experience.length && !education.length) return null
  return (
    <section id="experience" className="pt-32">
      <SectionTitle title="Experience" subtitle="Where I've worked and what I've learned" />
      <div className="grid items-start gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Timeline heading="Work" items={experience} />
        <div className="grid gap-4">
          <Timeline heading="Achievements" items={achievements} />
          <Timeline heading="Education" items={education} />
        </div>
      </div>
      <div className="reveal mt-8 flex justify-center">
        <a
          href={profile.cv}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-soft"
        >
          <Download className="size-4" /> Download full CV
        </a>
      </div>
    </section>
  )
}

export function Story() {
  return (
    <section id="story" className="pt-32">
      <SectionTitle title="My story" subtitle="Design sensibility, engineering precision" />
      <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal card relative min-h-[360px] overflow-hidden">
          <img src={profile.avatar} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="reveal card flex flex-col justify-center gap-5 p-7 text-[17px] leading-relaxed text-soft sm:p-10">
          {profile.about.map((para) => (
            <p key={para.slice(0, 20)}>{para}</p>
          ))}
          <ul className="flex flex-wrap gap-2 pt-2">
            {interests.map((i) => (
              <li key={i} className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-soft">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="pt-32">
      <div className="reveal card relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[480px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <p className="eyebrow relative">Contact</p>
        <h2 className="relative mx-auto mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Let's build something amazing
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-muted">
          Have a project in mind or want to discuss opportunities? I'm always open to connecting with fellow developers,
          designers, and potential clients.
        </p>

        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-bold text-accent-ink transition hover:brightness-110"
          >
            <SocialIcon name="whatsapp" className="size-5" /> Let's talk
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-6 py-3.5 font-semibold transition hover:bg-white/10"
          >
            {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
            {copied ? 'Copied!' : profile.email}
          </button>
        </div>

        <p className="relative mt-6 text-sm text-muted">
          or call <a href={profile.phoneHref} className="font-semibold text-soft hover:text-white">{profile.phone}</a>
        </p>

        <ul className="relative mt-10 flex justify-center gap-2">
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="grid size-11 place-items-center rounded-full bg-white/[0.06] text-soft transition hover:bg-white/10 hover:text-white"
              >
                <SocialIcon name={s.icon} className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-3 py-10 text-sm text-muted sm:flex-row">
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      <p>Built with React, TypeScript & Tailwind CSS</p>
    </footer>
  )
}

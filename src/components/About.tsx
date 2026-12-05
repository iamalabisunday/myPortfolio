import { profile, tech } from '../data/profile'
import { ArrowDown, SocialIcon } from './Icons'

export function About() {
  return (
    <section id="about" className="grid gap-4 md:grid-cols-2">
      {/* Photo card */}
      <div className="reveal card relative min-h-[460px] overflow-hidden md:row-span-2 md:min-h-0">
        <img
          src={profile.photo}
          alt={profile.name}
          className="absolute inset-0 size-full object-cover object-top"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="absolute right-6 bottom-6 left-6">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{profile.name}</h1>
          {profile.openToWork && (
            <span className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-sm font-semibold text-accent backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              #OpenToWork
            </span>
          )}
        </div>
      </div>

      {/* Who am I */}
      <div className="reveal card relative overflow-hidden p-7 sm:p-8">
        <p className="eyebrow">Who am I?</p>
        <div className="absolute top-6 right-6 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-accent to-emerald-600 text-2xl font-extrabold text-accent-ink rotate-6 shadow-lg shadow-accent/20">
          SA
        </div>
        <p className="mt-10 text-3xl font-semibold tracking-tight sm:text-4xl">{profile.role}</p>
        {profile.subRoles.map((r) => (
          <p key={r} className="mt-1 text-2xl font-medium tracking-tight text-muted sm:text-[28px]">
            {r}
          </p>
        ))}
      </div>

      {/* Based in */}
      <div className="reveal card relative min-h-[220px] overflow-hidden p-7 sm:p-8">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.22) 1.2px, transparent 1.5px)',
            backgroundSize: '14px 14px',
            maskImage: 'radial-gradient(ellipse at 60% 60%, black 20%, transparent 75%)',
          }}
        />
        <p className="eyebrow relative">Based in</p>
        <div className="absolute top-[58%] left-[58%] flex -translate-x-3 -translate-y-1/2 items-center gap-3">
          <span className="relative grid size-6 place-items-center">
            <span className="absolute size-full animate-ping rounded-full bg-accent/40" />
            <span className="size-3.5 rounded-full border-[3px] border-ink bg-accent ring-2 ring-accent/50" />
          </span>
          <span className="rounded-lg bg-ink/90 px-3 py-1.5 text-sm font-semibold whitespace-nowrap">{profile.location}</span>
        </div>
        <p className="absolute bottom-5 left-7 text-xs text-muted sm:left-8">Remote-friendly · WAT (UTC+1)</p>
      </div>

      {/* Highlight */}
      <div className="reveal card flex flex-col p-7 sm:p-8">
        <p className="eyebrow">Experience</p>
        <p className="mt-6 flex items-baseline gap-3">
          <span className="text-6xl font-semibold tracking-tight">{profile.highlight.value}</span>
          <span className="max-w-[8rem] text-xl leading-tight font-medium">{profile.highlight.label}</span>
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{profile.highlightBlurb}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:bg-soft"
          >
            <SocialIcon name="whatsapp" className="size-4" />
            Message me
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2.5 text-sm font-semibold transition hover:bg-white/10"
          >
            Projects <ArrowDown className="size-4" />
          </a>
        </div>
      </div>

      {/* Tools */}
      <div className="reveal card p-7 sm:p-8">
        <p className="eyebrow">Tools</p>
        <p className="mt-6 text-lg leading-snug font-medium text-soft">{profile.toolsBlurb}</p>
        <ul className="mt-6 grid grid-cols-5 gap-2.5">
          {tech.map((t) => (
            <li
              key={t.name}
              title={t.name}
              className="grid aspect-square place-items-center rounded-2xl bg-card-2 transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <img src={t.icon} alt={t.name} className={`size-1/2 ${t.invert ? 'invert' : ''}`} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { profile, sections, socials } from '../data/profile'
import { useClock } from '../hooks/useScroll'
import { Close, Menu, SocialIcon } from './Icons'

export function Header({ active }: { active: string }) {
  const time = useClock(profile.timeZone)
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="flex w-full max-w-fit items-center gap-1 rounded-full border border-white/[0.06] bg-card/80 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <a href="#about" className="flex items-center gap-2.5 rounded-full py-0.5 pr-3 pl-0.5 transition hover:bg-white/5">
          <img src={profile.avatar} alt="" className="size-8 rounded-full object-cover" />
          <span className="text-sm font-semibold whitespace-nowrap">{profile.name}</span>
        </a>

        <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
        <span className="hidden items-center gap-2 px-2 text-sm text-muted sm:flex">
          {profile.timeLabel}
          <span className="font-semibold text-soft tabular-nums">{time}</span>
        </span>
        <span className="mx-1 hidden h-5 w-px bg-line sm:block" />

        <a
          href={profile.cv}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-white/[0.06] px-4 py-2 text-sm font-semibold transition hover:bg-white/10 sm:block"
        >
          CV
        </a>
        <a
          href="#contact"
          className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-ink transition hover:brightness-110"
        >
          Contact
        </a>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="grid size-9 place-items-center rounded-full bg-white/[0.06] lg:hidden"
        >
          {open ? <Close className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="absolute top-16 right-4 left-4 rounded-3xl border border-white/[0.06] bg-card/95 p-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-3 text-base font-medium transition hover:bg-white/5 ${
                  active === s.id ? 'text-accent' : 'text-soft'
                }`}
              >
                {s.label}
              </a>
            ))}
            <a href={profile.cv} target="_blank" rel="noreferrer" className="rounded-xl px-3 py-3 text-base font-medium text-soft hover:bg-white/5">
              Download CV
            </a>
          </nav>
          <div className="mt-3 flex gap-2 border-t border-line pt-4">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} className="grid size-10 place-items-center rounded-full bg-white/[0.06] text-soft">
                <SocialIcon name={s.icon} className="size-4" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

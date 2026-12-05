import { sections, socials } from '../data/profile'
import { SocialIcon } from './Icons'

export function SideNav({ active }: { active: string }) {
  return (
    <aside className="fixed top-0 bottom-0 left-0 z-40 hidden w-52 flex-col justify-between px-8 pt-40 pb-8 lg:flex">
      <nav aria-label="Sections">
        <ul className="space-y-1">
          {sections.map((s) => {
            const on = active === s.id
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={on ? 'true' : undefined}
                  className={`group flex items-center gap-3 py-2 text-[13px] transition ${on ? 'text-white' : 'text-muted hover:text-soft'}`}
                >
                  <span
                    className={`h-px transition-all duration-300 ${on ? 'w-6 bg-accent' : 'w-2 bg-muted/60 group-hover:w-4'}`}
                  />
                  {s.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <ul className="flex flex-wrap gap-2">
        {socials.map((s) => (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.name}
              title={s.name}
              className="grid size-8 place-items-center rounded-full bg-white/[0.06] text-muted transition hover:bg-white/10 hover:text-white"
            >
              <SocialIcon name={s.icon} className="size-3.5" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

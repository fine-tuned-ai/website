import { Link, useLocation } from 'react-router-dom'
import { hasLink, site } from '../../config'
import { Logo } from '../brand/Logo'
import { Instagram, YouTube } from '../ui/icons'
import { navLinks } from './nav'

const YEAR = new Date().getFullYear()

const socials = [
  { href: site.links.youtube, label: 'YouTube', icon: <YouTube size={22} /> },
  { href: site.links.instagram, label: 'Instagram', icon: <Instagram size={22} /> },
].filter((s) => hasLink(s.href))

export function Footer() {
  const { pathname } = useLocation()
  // The home page ends on its own colour band, so the footer sits right under it.
  const flush = pathname === '/'
  return (
    <footer className={`bg-night text-cream dark:bg-night-depth ${flush ? '' : 'mt-24 sm:mt-32'}`}>
      <div className="container-ft grid gap-10 pb-10 pt-14 sm:pt-16 md:grid-cols-[1.5fr_1fr] md:items-end">
        <div>
          <Logo tone="night" height={46} />
          <p className="mt-5 font-display text-[clamp(2rem,1.5rem+2vw,3rem)] font-bold leading-[1.02] text-white">
            Tune your mind <span className="text-orange">to AI.</span>
          </p>
        </div>

        <div className="flex flex-col gap-6 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[{ to: '/', label: 'Home' }, ...navLinks].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex min-h-11 items-center font-display text-[1.25rem] font-semibold text-cream transition-colors hover:text-orange">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {socials.length > 0 && (
            <ul className="flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`finetuned on ${s.label}`}
                    className="grid size-12 place-items-center rounded-[14px] bg-white/10 text-cream transition-colors hover:bg-orange hover:text-night"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t-2 border-white/10">
        <div className="container-ft py-6 text-sm font-semibold text-cream/75">
          <p>© {YEAR} finetuned</p>
        </div>
      </div>
    </footer>
  )
}

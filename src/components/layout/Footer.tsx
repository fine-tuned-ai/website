import { Link } from 'react-router-dom'
import { site } from '../../config'
import { seasons } from '../../data/seasons'
import { Logo } from '../brand/Logo'
import { Tuni } from '../characters/Tuni'
import { Countdown } from '../ui/Countdown'
import { Instagram, YouTube } from '../ui/icons'
import { Reveal } from '../ui/Reveal'
import { navLinks } from './nav'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative mt-24 bg-night text-cream sm:mt-32 dark:bg-night-depth" style={{ ['--ground' as string]: '#0F0D22' }}>
      {/* Closing panel sits half over the footer edge */}
      <div className="container-ft relative -top-16 sm:-top-20">
        <Reveal>
          <div className="panel relative grid items-center gap-6 overflow-hidden bg-orange px-6 py-9 text-night sm:px-10 md:grid-cols-[1fr_auto] md:py-12 lg:px-14" style={{ boxShadow: '0 8px 0 #D9530A' }}>
            <div className="relative z-10">
              <span className="tag !bg-night !text-white ![box-shadow:0_3px_0_#0F0D22]">Saturday</span>
              <p className="mt-4 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.02]">
                <span className="text-white text-raised">A new AI experiment</span>
                <br />
                every Saturday.
              </p>
              <p className="mt-5 text-sm font-extrabold text-night/80">Next episode in</p>
              <Countdown className="mt-2 [&>div]:!bg-white [&>div]:![box-shadow:0_5px_0_#D9530A]" />
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.links.youtube} target="_blank" rel="noreferrer" className="btn btn-night">
                  <YouTube size={20} /> Subscribe on YouTube
                </a>
                <Link to="/try-it" className="btn btn-white">
                  Try an experiment
                </Link>
              </div>
            </div>
            <div className="relative z-10 hidden justify-self-center md:block" style={{ ['--ground' as string]: '#D9530A' }}>
              <div className="bob">
                <Tuni mood="got-it" tune={1} size={210} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container-ft -mt-6 grid gap-10 pb-10 sm:-mt-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo tone="night" height={38} />
          <p className="mt-4 max-w-xs font-semibold text-cream/75">
            {site.tagline} {site.promise}.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="tag tag-white">For Class 5–10</span>
            <span className="tag tag-orange">No coding needed</span>
          </div>
        </div>
        <FooterCol title="Explore" links={navLinks.map((l) => ({ to: l.to, label: l.label }))} />
        <FooterCol title="Seasons" links={seasons.map((s) => ({ to: `/seasons/${s.slug}`, label: `S${s.n} · ${s.name}`, dot: s.n === 7 ? '#FFF4EA' : s.color }))} />
        <div>
          <p className="eyebrow !text-cream/60">Follow along</p>
          <ul className="mt-4 grid gap-2.5">
            <li>
              <a href={site.links.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 font-bold text-cream/85 transition-colors hover:text-orange">
                <YouTube size={20} /> YouTube
              </a>
            </li>
            <li>
              <a href={site.links.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 font-bold text-cream/85 transition-colors hover:text-orange">
                <Instagram size={20} /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-white/10">
        <div className="container-ft flex flex-col gap-2 py-6 text-sm font-semibold text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {YEAR} finetuned. Made for curious students, parents and teachers.</p>
          <p>Every video tunes your thinking a little.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string; dot?: string }[] }) {
  return (
    <div>
      <p className="eyebrow !text-cream/60">{title}</p>
      <ul className="mt-4 grid gap-2.5">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="inline-flex items-center gap-2.5 font-bold text-cream/85 transition-colors hover:text-orange">
              {l.dot && <span className="size-2.5 rounded-full" style={{ background: l.dot }} aria-hidden />}
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

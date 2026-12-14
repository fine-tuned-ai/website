import { Link } from 'react-router-dom'
import type { Episode } from '../../data/episodes'
import { seasonByNumber } from '../../data/seasons'
import { LogoBadge } from '../brand/Logo'
import { EpisodeThumb } from './EpisodeThumb'
import { Play } from './icons'

export function EpisodeCard({ episode, eager = false }: { episode: Episode; eager?: boolean }) {
  const season = seasonByNumber(episode.season)
  return (
    <Link to={`/episodes/${episode.ep}`} className="group block rounded-[20px] focus-visible:outline-offset-4" aria-label={`Episode ${episode.ep}: ${episode.title}`}>
      <div className="relative overflow-hidden rounded-[20px] transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-translate-y-1" style={{ boxShadow: `0 6px 0 ${season.depth}` }}>
        <div className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.035]">
          <EpisodeThumb episode={episode} eager={eager} />
        </div>
        {!episode.image && <span className="absolute bottom-3 right-3 rounded-md bg-night/90 px-1.5 py-0.5 text-xs font-extrabold text-white">{episode.duration}</span>}
        <span className="pointer-events-none absolute inset-0 grid place-items-center">
          <span
            className="grid size-16 scale-50 place-items-center rounded-2xl bg-orange text-night opacity-0 transition-all duration-300 ease-[var(--ease-spring)] group-hover:scale-100 group-hover:opacity-100"
            style={{ boxShadow: '0 5px 0 #D9530A' }}
          >
            <Play size={28} />
          </span>
        </span>
      </div>
      <div className="mt-4 flex gap-3">
        <LogoBadge size={38} className="mt-0.5 shrink-0" />
        <div className="min-w-0">
          <h3 className="font-display text-[1.15rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent-text">{episode.title}</h3>
          <p className="mt-1 text-sm font-bold text-ink-muted">
            Ep {episode.ep} · S{season.n} · {season.name}
          </p>
        </div>
      </div>
    </Link>
  )
}

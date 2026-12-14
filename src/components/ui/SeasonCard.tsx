import { Link } from 'react-router-dom'
import { episodesForSeason } from '../../data/episodes'
import type { Season } from '../../data/seasons'
import { ArrowRight } from './icons'

/** Season tile: season colour, chunky, raised with its own depth shade. */
export function SeasonCard({ season, compact = false }: { season: Season; compact?: boolean }) {
  const count = episodesForSeason(season.n).length
  const onDark = season.ink === '#FFFFFF'
  return (
    <Link
      to={`/seasons/${season.slug}`}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-5 transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-1.5 active:translate-y-1 sm:p-6"
      style={{ background: season.color, color: season.ink, boxShadow: `0 6px 0 ${season.depth}` }}
    >
      {/* the season's wave, faint, slides on hover */}
      <svg viewBox="0 0 200 60" className="pointer-events-none absolute -right-6 bottom-3 w-[70%] opacity-25 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-x-4" aria-hidden>
        <path d="M5 40 C20 40 22 15 40 15 C60 15 62 48 82 48 C104 48 108 8 132 8 C158 8 160 50 185 42" fill="none" stroke={onDark ? '#fff' : '#1D1B3A'} strokeWidth="7" strokeLinecap="round" />
      </svg>
      <div className="relative">
        <p className="font-display text-[1.45rem] font-bold leading-tight sm:text-[1.6rem]">
          S{season.n} · {season.name}
        </p>
        {!compact && <p className={`mt-2 text-[0.98rem] font-semibold leading-snug ${onDark ? 'text-white/85' : 'text-night/80'}`}>{season.question}</p>}
      </div>
      <div className="relative mt-6 flex items-center justify-between gap-3">
        <span className={`text-sm font-extrabold ${onDark ? 'text-white/85' : 'text-night/75'}`}>{count > 0 ? `${count} episode${count > 1 ? 's' : ''}` : 'Coming soon'}</span>
        <span
          className="grid size-10 place-items-center rounded-xl transition-transform duration-300 ease-[var(--ease-spring)] group-hover:translate-x-1"
          style={{ background: onDark ? '#fff' : '#1D1B3A', color: onDark ? '#1D1B3A' : '#fff' }}
        >
          <ArrowRight size={20} />
        </span>
      </div>
    </Link>
  )
}

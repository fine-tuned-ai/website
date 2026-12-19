import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { episodePath, type Episode } from '../../episodes'
import { seasonByNumber } from '../../episodes/seasons'
import { restartActivity, useActivityStatus } from '../../lib/progress'
import { TuniStage } from './TuniStage'
import { EpTag, EpisodeThumb, StatusBadge } from './EpisodeBits'
import { ArrowRight, Clock } from './icons'
import { TuneWave } from './TuneWave'

/**
 * One episode's activity as a card: big thumbnail with the Ep tag and this browser's progress on it,
 * a band in the season colour, the activity's name, its one-line pitch and time.
 * `layout="wide"` puts the thumbnail beside the words (for a featured card spanning two columns).
 */
export function EpisodeCard({
  episode,
  eager = false,
  headingLevel = 3,
  layout = 'tall',
  showPitch = true,
}: {
  episode: Episode
  eager?: boolean
  headingLevel?: 2 | 3
  layout?: 'tall' | 'wide'
  showPitch?: boolean
}) {
  const status = useActivityStatus(episode.slug)
  const s = seasonByNumber(episode.season)
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const action = status.kind === 'done' ? 'Do it again' : status.kind === 'started' ? 'Continue' : 'Start'
  const wide = layout === 'wide'
  return (
    <article
      className={`card lift group relative flex h-full overflow-hidden outline-offset-4 has-[a:focus-visible]:outline-[3px] has-[a:focus-visible]:outline-orange flex-col`}
    >
      <div className="relative" style={{ background: s.colour }}>
        <EpisodeThumb
          episode={episode}
          eager={eager}
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className={`flex flex-1 flex-col border-t-[6px] p-5 sm:p-6 ${wide ? 'md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-x-10 md:p-8' : ''}`} style={{ borderColor: s.colour }}>
        <div>
        <div className="flex flex-wrap items-center gap-2">
          <EpTag episode={episode} />
          <StatusBadge slug={episode.slug} showDay={false} />
        </div>
        <H className={`mt-4 ${wide ? 'text-h1' : 'text-h3'}`}>
          {/* the link stretches over the whole card */}
          <Link
            to={`${episodePath(episode)}#activity`}
            onClick={status.kind === 'done' ? () => restartActivity(episode.slug) : undefined}
            className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
          >
            {episode.activity.name}
          </Link>
        </H>
        {showPitch && <p className={`mt-3 font-semibold text-ink-muted ${wide ? 'max-w-xl text-[1.1rem]' : 'line-clamp-3'}`}>{episode.activity.pitch}</p>}
        </div>
        <div className={`mt-auto flex items-center justify-between gap-3 pt-6 ${wide ? 'md:flex-col md:items-end md:gap-4' : ''}`}>
          <span className="inline-flex items-center gap-1.5 text-[0.95rem] font-extrabold text-ink-muted">
            <Clock size={17} /> About {episode.activity.minutes} min
          </span>
          <span
            className="pointer-events-none inline-flex min-h-11 items-center gap-1.5 rounded-[12px] bg-orange px-4 font-extrabold text-night shadow-[0_4px_0_var(--color-orange-depth)] transition-transform group-hover:-translate-y-0.5"
            aria-hidden
          >
            {action} <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  )
}

/** Stands in the grid while there are only a few activities: the next one comes with the next episode. */
export function NextActivityCard({ children, first = false }: { children?: ReactNode; first?: boolean }) {
  return (
    <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-[20px] border-[3px] border-dashed border-line px-6 py-10 text-center">
      <div className="bob">
        <TuniStage mood="learning" size={128} />
      </div>
      <TuneWave loop width={320} height={80} strokeWidth={9} stroke="var(--color-orange)" dotInk="var(--color-bg)" className="mt-4 w-44" />
      <p className="mt-4 font-display text-[1.45rem] font-bold leading-tight">{first ? 'The first one is tuning up' : 'Next one is tuning up'}</p>
      <p className="mt-1.5 max-w-xs font-semibold text-ink-muted">{first ? 'It arrives with the first episode.' : 'It arrives with the next episode.'}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}

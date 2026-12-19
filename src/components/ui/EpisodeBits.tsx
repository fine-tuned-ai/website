import { Link } from 'react-router-dom'
import { episodePath, type Episode } from '../../episodes'
import { seasonByNumber } from '../../episodes/seasons'
import { formatDay, restartActivity, useActivityStatus } from '../../lib/progress'
import { Tuni } from '../brand/Tuni'
import { ArrowRight, Check, Clock, Sparkle } from './icons'

/** "Episode 1" in the season's colour. On a coloured background pass `onColour` for a white tag. */
export function EpTag({ episode, onColour = false, short = false }: { episode: Pick<Episode, 'number' | 'season'>; onColour?: boolean; short?: boolean }) {
  const s = seasonByNumber(episode.season)
  const label = short ? `Ep ${episode.number}` : `Episode ${episode.number}`
  if (onColour) return <span className="tag tag-white">{label}</span>
  return (
    <span className="tag" style={{ background: s.colour, color: s.ink, boxShadow: `0 3px 0 ${s.depth}` }}>
      {label}
    </span>
  )
}

/** The episode's thumbnail at 16:9, or a branded stand-in in the season colour when there isn't one yet. */
export function EpisodeThumb({
  episode,
  eager = false,
  className = '',
  imgClassName = '',
}: {
  episode: Episode
  eager?: boolean
  className?: string
  /** extra classes for the image itself, e.g. a hover zoom */
  imgClassName?: string
}) {
  const s = seasonByNumber(episode.season)
  return (
    <div className={`relative aspect-video overflow-hidden ${className}`} style={{ background: s.colour }}>
      {episode.thumbnail ? (
        <img
          src={episode.thumbnail}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          width={1280}
          height={720}
          className={`absolute inset-0 size-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 flex items-end justify-between p-[6%]" aria-hidden>
          <span className="font-display text-[clamp(2.5rem,9vw,5rem)] font-bold leading-none" style={{ color: s.ink }}>
            Ep {episode.number}
          </span>
          <Tuni mood="learning" size={96} className="w-[24%]! max-w-[120px]" />
        </div>
      )}
    </div>
  )
}

/** New · In progress · Done (with the day it was finished). Saved in this browser only. Readable on any background. */
export function StatusBadge({ slug, showDay = true }: { slug: string; showDay?: boolean }) {
  const status = useActivityStatus(slug)
  if (status.kind === 'done') {
    const day = showDay ? formatDay(status.at) : ''
    return (
      <span className="tag">
        <Check size={14} /> Done{day && <span className="font-bold opacity-80"> · {day}</span>}
      </span>
    )
  }
  if (status.kind === 'started') return <span className="tag tag-orange">In progress</span>
  return (
    <span className="tag tag-white">
      <Sparkle size={14} className="text-orange-depth" /> New
    </span>
  )
}

/** "About 10 min" and what you need, as small chips. */
export function ActivityMeta({ episode, onColour = false, className = '' }: { episode: Episode; onColour?: boolean; className?: string }) {
  const chip = onColour
    ? 'inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-extrabold text-night'
    : 'inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-surface px-3 py-1 text-sm font-extrabold text-ink'
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="About this activity">
      <li className={chip}>
        <Clock size={16} /> About {episode.activity.minutes} min
      </li>
      {episode.activity.needs && <li className={chip}>{episode.activity.needs}</li>}
    </ul>
  )
}

/**
 * The main button for an activity, which knows where this browser is with it:
 * "Start the activity", "Continue the activity", or a Done badge with "Do it again".
 */
export function ActivityAction({ episode, size = 'lg' }: { episode: Episode; size?: 'lg' | 'md' }) {
  const status = useActivityStatus(episode.slug)
  const to = `${episodePath(episode)}#activity`
  const big = size === 'lg' ? 'btn-lg' : ''
  if (status.kind === 'done') {
    const day = formatDay(status.at)
    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex min-h-12 items-center gap-2 rounded-[12px] bg-night px-4 font-extrabold text-white shadow-[0_5px_0_var(--color-night-depth)] dark:bg-cream dark:text-night dark:shadow-[0_5px_0_#cdbba8]">
          <Check size={18} /> Done{day && <span className="font-bold opacity-75"> on {day}</span>}
        </span>
        <Link to={to} onClick={() => restartActivity(episode.slug)} className={`btn btn-outline ${big}`}>
          Do it again
        </Link>
      </div>
    )
  }
  return (
    <Link to={to} className={`btn ${big}`}>
      {status.kind === 'started' ? 'Continue the activity' : 'Start the activity'} <ArrowRight size={20} />
    </Link>
  )
}

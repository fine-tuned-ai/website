import { Link } from 'react-router-dom'
import { useDone, useStarted } from '../../activity-kit'
import { episodePath, episodes, type Episode } from '../../episodes'
import { seasonByNumber } from '../../episodes/seasons'
import { restartActivity } from '../../lib/progress'
import { Tuni } from '../brand/Tuni'
import { Reveal } from '../ui/Reveal'
import { ArrowRight, Check, Clock, Sparkle } from '../ui/icons'

/** Every episode's activity on one shelf, with how far this browser has got. */
export function ActivityShelf() {
  const done = useDone()
  const finished = episodes.filter((e) => done[e.slug]).length
  return (
    <section aria-labelledby="shelf-heading" className="container-ft py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <p className="label-accent">Learn by doing</p>
          <h2 id="shelf-heading" className="mt-3 text-h1">
            Try it yourself.
          </h2>
          <p className="mt-3 text-[1.15rem] font-bold text-ink-muted">One activity for every episode. Nothing to sign up for.</p>
        </Reveal>
        <Reveal delay={0.08} className="flex items-center gap-3">
          <Progress done={finished} total={episodes.length} />
        </Reveal>
      </div>

      <div className="-mx-[clamp(1.125rem,4vw,2.5rem)] mt-10 overflow-x-auto px-[clamp(1.125rem,4vw,2.5rem)] pb-4 [scrollbar-width:none]">
        <ul className="flex snap-x snap-mandatory gap-5">
          {[...episodes].reverse().map((e, i) => (
            <Reveal as="li" key={e.slug} delay={i * 0.06} className="w-[min(82vw,360px)] shrink-0 snap-start">
              <ShelfCard episode={e} done={!!done[e.slug]} />
            </Reveal>
          ))}
          <Reveal as="li" delay={0.1} className="w-[min(70vw,280px)] shrink-0 snap-start">
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 rounded-[24px] border-[3px] border-dashed border-line p-6 text-center">
              <Tuni mood="learning" size={86} className="dark:rounded-2xl dark:bg-[#E9E6F7] dark:p-1.5" />
              <p className="font-display text-[1.3rem] font-bold leading-tight">More on the way</p>
              <p className="font-hand text-[1.1rem] leading-tight text-ink-muted">a new one with every episode</p>
            </div>
          </Reveal>
        </ul>
      </div>

      <Link to="/activities" className="btn btn-outline mt-6">
        All activities <ArrowRight size={18} />
      </Link>
    </section>
  )
}

function Progress({ done, total }: { done: number; total: number }) {
  const r = 22
  const c = 2 * Math.PI * r
  const pct = total ? done / total : 0
  return (
    <div className="flex items-center gap-3 rounded-2xl border-2 border-line bg-surface py-2 pl-2 pr-4" style={{ boxShadow: '0 4px 0 var(--depth)' }}>
      <svg width="54" height="54" viewBox="0 0 54 54" aria-hidden>
        <circle cx="27" cy="27" r={r} fill="none" stroke="var(--line)" strokeWidth="7" />
        <circle cx="27" cy="27" r={r} fill="none" stroke="#FF6B1A" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 27 27)" />
      </svg>
      <div className="leading-tight">
        <p className="font-display text-[1.35rem] font-bold">
          {done} of {total} done
        </p>
        <p className="text-sm font-bold text-ink-muted">saved in this browser</p>
      </div>
    </div>
  )
}

function ShelfCard({ episode, done }: { episode: Episode; done: boolean }) {
  const started = useStarted(episode.slug)
  const s = seasonByNumber(episode.season)
  return (
    <Link
      to={`${episodePath(episode)}#activity`}
      onClick={done ? () => restartActivity(episode.slug) : undefined}
      className="card lift group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-video overflow-hidden" style={{ background: s.colour }}>
        {episode.thumbnail && <img src={episode.thumbnail} alt="" width={1280} height={720} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />}
        <span className="absolute left-3 top-3">
          {done ? (
            <span className="tag">
              <Check size={14} /> Done
            </span>
          ) : started ? (
            <span className="tag tag-orange">In progress</span>
          ) : (
            <span className="tag tag-white">
              <Sparkle size={14} /> New
            </span>
          )}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-extrabold text-ink-muted">
          Episode {episode.number} · <Clock size={14} className="-mt-0.5 inline" /> {episode.activity.minutes} min
        </p>
        <h3 className="mt-1 text-h3">{episode.activity.name}</h3>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-extrabold text-accent-text">
          {done ? 'Do it again' : started ? 'Continue' : 'Start'} <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

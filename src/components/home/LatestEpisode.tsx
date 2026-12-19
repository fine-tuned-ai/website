import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { episodePath, type Episode } from '../../episodes'
import { seasonByNumber } from '../../episodes/seasons'
import { Reveal } from '../ui/Reveal'
import { Clock, Flask, Play } from '../ui/icons'

/** The newest episode, big and cinematic: thumbnail first, then Watch / Try. */
export function LatestEpisode({ episode }: { episode: Episode }) {
  const season = seasonByNumber(episode.season)
  const path = episodePath(episode)
  const released = episode.youtubeId.trim().length > 0
  const to = released ? `${path}#the-episode` : path

  // gentle tilt toward the pointer
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 20 })
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section aria-labelledby="latest-heading" className="relative overflow-hidden bg-night py-20 text-cream sm:py-28 dark:bg-night-depth">
      {/* season-colour stripe */}
      <div className="absolute inset-x-0 top-0 h-2" style={{ background: season.colour }} aria-hidden />
      <div className="container-ft grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Reveal>
          <Link to={to} className="group block rounded-[28px] [perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave} aria-label={`Episode ${episode.number}: ${episode.title}`}>
            <motion.div className="relative overflow-hidden rounded-[28px] border-4 border-cream bg-cream" style={{ rotateX: rx, rotateY: ry, boxShadow: `0 12px 0 ${season.colour}` }}>
              <div className="relative aspect-video" style={{ background: season.colour }}>
                {episode.thumbnail && (
                  <img src={episode.thumbnail} alt="" width={1280} height={720} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                )}
                <span
                  className="absolute bottom-2.5 right-2.5 grid size-11 place-items-center rounded-full bg-orange text-night transition-transform duration-300 group-hover:scale-110 sm:bottom-5 sm:right-5 sm:size-16 lg:size-20"
                  style={{ boxShadow: '0 5px 0 #D9530A' }}
                  aria-hidden
                >
                  {released ? <Play size={26} className="translate-x-[2px]" /> : <Flask size={24} />}
                </span>
              </div>
            </motion.div>
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="tag tag-orange">{released ? 'Out now' : 'Coming soon to YouTube'}</span>
            <span className="inline-flex items-center gap-2 font-extrabold text-cream/75">
              <span className="size-3 rounded-full" style={{ background: season.colour }} aria-hidden />
              Episode {episode.number} · {season.name}
            </span>
          </div>
          <h2 id="latest-heading" className="mt-4 text-h1 text-cream">
            {episode.title}
          </h2>

          <div className="mt-6 flex items-center gap-3 rounded-[18px] bg-white/[0.07] p-3 pr-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-orange text-night" style={{ boxShadow: '0 4px 0 #D9530A' }}>
              <Flask size={24} />
            </span>
            <div className="min-w-0">
              <p className="font-hand text-[1.05rem] leading-tight text-orange">then you try it:</p>
              <p className="font-display text-[1.3rem] font-bold leading-tight">{episode.activity.name}</p>
            </div>
            <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-cream/70">
              <Clock size={16} /> {episode.activity.minutes} min
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {released && (
              <Link to={`${path}#the-episode`} className="btn btn-lg">
                <Play size={18} /> Watch the episode
              </Link>
            )}
            <Link to={`${path}#activity`} className={released ? 'btn btn-white btn-lg ![--btn-depth:#0E0D22] dark:![--btn-bg:var(--color-cream)]' : 'btn btn-lg'}>
              <Flask size={20} /> Try the activity
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { createElement, Suspense } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ActivityProvider } from '../activity-kit'
import { Tuni } from '../components/brand/Tuni'
import { ActivityBoundary } from '../components/ui/ActivityBoundary'
import { ActivityMeta, EpTag, EpisodeThumb, StatusBadge } from '../components/ui/EpisodeBits'
import { EpisodeVideo } from '../components/ui/EpisodeVideo'
import { ArrowDown, ArrowLeft, ArrowRight, Play } from '../components/ui/icons'
import { Reveal } from '../components/ui/Reveal'
import { TuneWave } from '../components/ui/TuneWave'
import { TuniStage } from '../components/ui/TuniStage'
import { activityFor, episodeByNumber, episodePath, type Episode } from '../episodes'
import { seasonByNumber, type Season } from '../episodes/seasons'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'

/** /ep/:n — accepts /ep/1 and /ep/01; anything else that isn't an episode is a 404. */
export default function EpisodePage() {
  const { n = '' } = useParams()
  const { search, hash } = useLocation()
  const episode = /^\d{1,3}$/.test(n) ? episodeByNumber(Number(n)) : undefined
  if (!episode) return <NotFound />
  if (n !== String(episode.number)) return <Navigate to={{ pathname: episodePath(episode), search, hash }} replace />
  return <EpisodeView key={episode.slug} episode={episode} />
}

/** White big type only where it stays readable at display size (orange, violet, night); else the season's own ink. */
const bigInk = (s: Season) => (s.ink === '#FFFFFF' || s.n === 1 ? '#FFFFFF' : s.ink)

function scrollToEpisode() {
  const el = document.getElementById('the-episode')
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  el.focus({ preventScroll: true })
}

function EpisodeView({ episode }: { episode: Episode }) {
  usePageTitle(`${episode.activity.name} · Episode ${episode.number}`, `${episode.activity.pitch} The activity for Episode ${episode.number} of finetuned.`)
  const season = seasonByNumber(episode.season)
  const Activity = activityFor(episode.slug)
  const prev = episodeByNumber(episode.number - 1)
  const next = episodeByNumber(episode.number + 1)
  const raised = bigInk(season) === '#FFFFFF' ? { textShadow: `0 0.06em 0 ${season.depth}` } : undefined
  const watchLabel = episode.youtubeId ? 'Watch the episode' : 'About the episode'

  return (
    <>
      {/* Cinematic header in the season colour: the episode's world, then straight into the activity. */}
      <section
        className="relative overflow-hidden border-b-[10px] pb-9 pt-[calc(64px+2.75rem)] sm:pb-14 sm:pt-[calc(70px+3rem)] lg:pt-[calc(70px+4.5rem)]"
        style={{ background: season.colour, color: season.ink, borderColor: season.depth }}
      >
        <TuneWave
          loop
          duration={2.4}
          stroke={season.depth}
          dotInk={season.colour}
          strokeWidth={18}
          width={900}
          height={260}
          className="pointer-events-none absolute -left-40 bottom-0 w-[160%] max-w-none opacity-60 sm:-left-16 sm:w-[75%]"
        />
        <div className="container-ft relative grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-2.5">
              <EpTag episode={episode} onColour />
              <StatusBadge slug={episode.slug} />
            </motion.div>

            {/* On phones the thumbnail sits small beside the title, so the activity stays near the top. */}
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mt-5 flex items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToEpisode}
                className="group relative w-[116px] shrink-0 overflow-hidden rounded-[12px] border-[3px] border-white lg:hidden"
                style={{ boxShadow: `0 4px 0 ${season.depth}` }}
                aria-label={watchLabel}
              >
                <EpisodeThumb episode={episode} eager />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-8 place-items-center rounded-full bg-white text-night">
                    {episode.youtubeId ? <Play size={16} className="translate-x-px" /> : <ArrowDown size={16} />}
                  </span>
                </span>
              </button>
              <p className="font-display text-[1.05rem] font-semibold leading-snug sm:text-[1.3rem]">{episode.title}</p>
            </motion.div>

            <motion.h1
              className="mt-6 font-display text-[clamp(2.75rem,1.6rem+4.6vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.015em]"
              style={{ color: bigInk(season), ...raised }}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 150, damping: 18, delay: 0.1 }}
            >
              <span className="sr-only">Activity: </span>
              {episode.activity.name}
            </motion.h1>

            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
              <ActivityMeta episode={episode} onColour />
            </motion.div>
          </div>

          {/* Wide screens: the thumbnail, big and tilted, as the poster for this episode. */}
          <motion.button
            type="button"
            onClick={scrollToEpisode}
            className="group relative hidden justify-self-center lg:block"
            initial={{ opacity: 0, rotate: 0, y: 30 }}
            animate={{ opacity: 1, rotate: 2.5, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 140, damping: 16, delay: 0.15 }}
            aria-label={watchLabel}
          >
            <span className="block overflow-hidden rounded-[22px] border-[6px] border-white bg-white" style={{ boxShadow: `0 10px 0 ${season.depth}` }}>
              <EpisodeThumb episode={episode} eager className="w-[min(520px,40vw)]" />
            </span>
            <span className="absolute -bottom-5 left-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-extrabold text-night shadow-[0_4px_0_rgba(29,27,58,0.3)]">
              {episode.youtubeId ? <Play size={16} /> : <ArrowDown size={16} />} {watchLabel}
            </span>
          </motion.button>
        </div>
      </section>

      {/* The activity */}
      <section id="activity" aria-labelledby="activity-heading" className="container-ft scroll-mt-24 pt-8 sm:pt-12">
        <h2 id="activity-heading" className="sr-only">
          The activity: {episode.activity.name}
        </h2>
        {Activity ? (
          <ActivityBoundary slug={episode.slug}>
            <ActivityProvider episode={episode}>
              {/* activityFor() caches one lazy component per episode, so this is the same component on every render */}
              <Suspense fallback={<ActivityLoading />}>{createElement(Activity)}</Suspense>
            </ActivityProvider>
          </ActivityBoundary>
        ) : (
          <div className="card flex flex-col items-center px-6 py-12 text-center sm:py-16">
            <TuniStage mood="learning" size={140} className="bob" />
            <p className="mt-5 text-h3">This activity is on its way.</p>
            <p className="mt-2 max-w-md font-semibold text-ink-muted">The episode tells the story behind it.</p>
          </div>
        )}
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={scrollToEpisode} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-extrabold text-ink-muted transition-colors hover:text-ink">
            {watchLabel} <ArrowDown size={18} />
          </button>
        </div>
      </section>

      {/* The episode: a cinema band */}
      <section
        id="the-episode"
        tabIndex={-1}
        aria-labelledby="episode-heading"
        className="mt-10 scroll-mt-20 bg-night py-16 text-cream outline-none sm:mt-14 sm:py-24 dark:bg-night-depth"
      >
        <div className="container-ft">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-orange">Episode {episode.number}</p>
              <h2 id="episode-heading" className="mt-2 max-w-3xl text-h2 text-cream">
                {episode.title}
              </h2>
            </div>
          </Reveal>
          <div className="mt-9 grid items-start gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
            <Reveal>
              <EpisodeVideo episode={episode} />
            </Reveal>
            <Reveal delay={0.1}>
              <figure className="relative -rotate-1 rounded-[20px] bg-[#fffbe6] px-6 pb-7 pt-6 text-night shadow-[0_6px_0_#ecdfb4] [background-image:repeating-linear-gradient(to_bottom,transparent_0_1.95rem,rgba(42,168,242,0.18)_1.95rem_2rem)]">
                <figcaption className="font-sans text-sm font-extrabold uppercase tracking-[0.1em] text-[#c2490a]">The big idea</figcaption>
                <blockquote className="mt-2 font-hand text-[1.3rem] leading-[2rem]">{episode.idea}</blockquote>
                <Tuni mood="happy" size={86} className="absolute -bottom-8 -right-3 rotate-6" />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* More episodes */}
      <nav aria-label="More episodes" className="container-ft pt-12 sm:pt-16">
        <div className={`grid gap-4 ${prev ? 'sm:grid-cols-2' : 'mx-auto max-w-xl'}`}>
          {prev && <EpisodeLink episode={prev} direction="prev" />}
          {next ? (
            <EpisodeLink episode={next} direction="next" />
          ) : (
            <Link to="/activities" className="card lift flex items-center justify-between gap-4 p-5 sm:p-6">
              <span>
                <span className="eyebrow block">Try more</span>
                <span className="mt-1 block font-display text-[1.35rem] font-bold leading-tight">Every activity</span>
              </span>
              <ArrowRight size={26} className="shrink-0 text-accent-text" />
            </Link>
          )}
        </div>
      </nav>
    </>
  )
}

function EpisodeLink({ episode, direction }: { episode: Episode; direction: 'prev' | 'next' }) {
  const isNext = direction === 'next'
  const s = seasonByNumber(episode.season)
  return (
    <Link to={episodePath(episode)} className={`card lift flex items-center gap-4 overflow-hidden p-3 pr-5 ${isNext ? 'flex-row-reverse text-end pl-5 pr-3' : ''}`}>
      <span className="w-28 shrink-0 overflow-hidden rounded-[12px] sm:w-36" style={{ boxShadow: `0 3px 0 ${s.depth}` }}>
        <EpisodeThumb episode={episode} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="eyebrow flex items-center gap-1.5" style={{ justifyContent: isNext ? 'flex-end' : undefined }}>
          {!isNext && <ArrowLeft size={14} />}
          {isNext ? 'Next' : 'Previous'} · Ep {episode.number}
          {isNext && <ArrowRight size={14} />}
        </span>
        <span className="mt-1 block font-display text-[1.25rem] font-bold leading-tight">{episode.activity.name}</span>
      </span>
    </Link>
  )
}

function ActivityLoading() {
  return (
    <div role="status" className="card flex min-h-[380px] flex-col items-center justify-center px-6 py-12 text-center">
      <TuniStage mood="learning" size={130} className="bob" />
      <p className="mt-5 font-display text-[1.35rem] font-bold">Getting the activity ready…</p>
    </div>
  )
}

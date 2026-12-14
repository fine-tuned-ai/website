import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Tuni } from '../components/characters/Tuni'
import { site } from '../config'
import { EpisodeCard } from '../components/ui/EpisodeCard'
import { EpisodeThumb } from '../components/ui/EpisodeThumb'
import { ArrowLeft, Clock, Flask, Play, YouTube } from '../components/ui/icons'
import { Reveal, Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { VerdictChip } from '../components/ui/VerdictChip'
import { episodeByNumber, episodes } from '../data/episodes'
import { seasonByNumber } from '../data/seasons'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'

export default function Episode() {
  const { ep = '' } = useParams()
  const episode = episodeByNumber(Number(ep))
  usePageTitle(episode ? `Ep ${episode.ep} · ${episode.title}` : 'Episode not found', episode?.summary)
  const [playing, setPlaying] = useState(false)
  if (!episode) return <NotFound />

  const season = seasonByNumber(episode.season)
  const x = episode.experiment
  const sorted = [...episodes].sort((a, b) => a.ep - b.ep)
  const idx = sorted.findIndex((e) => e.ep === episode.ep)
  const upNext = [...sorted.slice(idx + 1), ...sorted.slice(0, idx)].slice(0, 3)

  return (
    <>
      <section className="relative pt-[calc(64px+2rem)] sm:pt-[calc(70px+3rem)]">
        {/* season colour band behind the player */}
        <div className="absolute inset-x-0 top-0 h-[min(62vw,520px)] sm:h-[480px]" style={{ background: season.color, boxShadow: `inset 0 -10px 0 ${season.depth}` }} aria-hidden />
        <div className="container-ft relative">
          <Link
            to={`/seasons/${season.slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-extrabold text-night transition-transform hover:-translate-x-0.5"
            style={{ boxShadow: '0 3px 0 rgba(29,27,58,0.25)' }}
          >
            <ArrowLeft size={16} /> S{season.n} · {season.name}
          </Link>

          <motion.div
            className="relative mt-6 overflow-hidden rounded-[28px] bg-cinema"
            style={{ boxShadow: '0 8px 0 #1D1B3A' }}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          >
            {playing && episode.videoId ? (
              <div className="aspect-video">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${episode.videoId}?autoplay=1&rel=0`}
                  title={episode.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                type="button"
                className="group relative block w-full text-left"
                onClick={() => (episode.videoId ? setPlaying(true) : window.open(site.links.youtube, '_blank', 'noopener'))}
                aria-label={`Play episode ${episode.ep}: ${episode.title}`}
              >
                <EpisodeThumb episode={episode} eager className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]" />
                <span className="absolute inset-0 grid place-items-center bg-night/0 transition-colors group-hover:bg-night/15">
                  <span
                    className="grid size-20 place-items-center rounded-[22px] bg-orange text-night transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-110 group-active:translate-y-1 sm:size-24"
                    style={{ boxShadow: '0 6px 0 #D9530A' }}
                  >
                    <Play size={40} />
                  </span>
                </span>
              </button>
            )}
          </motion.div>
        </div>
      </section>

      <section className="container-ft grid gap-12 pt-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <span className="tag">EP {episode.ep}</span>
              <span className="tag" style={{ background: season.color, color: season.ink, boxShadow: `0 3px 0 ${season.depth}` }}>
                Season {season.n}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink-muted">
                <Clock size={16} /> {episode.duration}
              </span>
            </div>
            <h1 className="mt-5 text-h1">{episode.title}</h1>
            <p className="mt-5 text-[1.15rem] font-semibold leading-relaxed text-ink-muted">{episode.summary}</p>
            {episode.verdict && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="text-sm font-extrabold text-ink-muted">The AI said:</span>
                <VerdictChip right={episode.verdict.right} text={episode.verdict.text} />
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#try" className="btn">
                <Flask size={20} /> Try it at home
              </a>
              <a href={site.links.youtube} target="_blank" rel="noreferrer" className="btn btn-outline">
                <YouTube size={20} /> Watch on YouTube
              </a>
            </div>
          </Reveal>

          {/* The experiment */}
          <Reveal className="mt-14" as="section">
            <div id="try" className="scroll-mt-28">
              <p className="label-accent">Try it at home</p>
              <h2 className="mt-2 text-h2">{x.question}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="tag tag-soft">
                  <Clock size={14} /> {x.time}
                </span>
                <span className="tag tag-soft">No coding needed</span>
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-[1fr_1.5fr]">
              <div className="card p-6">
                <p className="eyebrow">You need</p>
                <ul className="mt-4 grid gap-3">
                  {x.youNeed.map((n) => (
                    <li key={n} className="flex gap-3 font-bold">
                      <span className="mt-2 size-2.5 shrink-0 rounded-full bg-orange" aria-hidden />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6">
                <p className="eyebrow">Steps</p>
                <ol className="mt-4 grid gap-4">
                  {x.steps.map((s, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-night font-display text-lg font-bold text-white dark:bg-cream dark:text-night" style={{ boxShadow: '0 3px 0 var(--depth)' }}>
                        {i + 1}
                      </span>
                      <span className="pt-1 font-semibold">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-[20px] bg-surface-2 p-6">
                <p className="eyebrow">What usually happens</p>
                <p className="mt-3 font-semibold">{x.whatHappens}</p>
              </div>
              <div className="rounded-[20px] bg-night p-6 text-cream dark:bg-surface" style={{ boxShadow: '0 6px 0 #0F0D22' }}>
                <p className="label-accent !text-orange">Name it last</p>
                <p className="mt-2 font-display text-2xl font-bold">{x.nameIt.term}</p>
                <p className="mt-2 font-semibold text-cream/80">{x.nameIt.meaning}</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Side: Tuni's take */}
        <aside className="lg:pt-2">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <div className="card flex flex-col items-center p-6 text-center">
                <div className="char-card w-full rounded-[16px] pb-2 pt-4">
                <Tuni mood={episode.verdict && !episode.verdict.right ? 'sure-wrong' : 'learning'} tune={0.4} size={150} />
                </div>
                <p className="mt-3 font-display text-xl font-bold">“Easy! I’ve got this. 99% sure.”</p>
                <p className="mt-2 text-sm font-semibold text-ink-muted">Tuni starts every episode a bit wrong and a bit too sure, and ends it a little better tuned, just like you.</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-5 rounded-[20px] p-6" style={{ background: season.soft, color: '#1D1B3A' }}>
                <p className="text-sm font-extrabold uppercase tracking-[0.1em] text-night/70">Season {season.n}</p>
                <p className="mt-1 font-display text-2xl font-bold">{season.name}</p>
                <p className="mt-2 font-semibold text-night/80">{season.question}</p>
                <Link to={`/seasons/${season.slug}`} className="btn btn-night btn-sm mt-4">
                  See the season
                </Link>
              </div>
            </Reveal>
          </div>
        </aside>
      </section>

      <section className="container-ft pt-24">
        <SectionHeading eyebrow="Keep going" title="Up next" />
        <Stagger className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {upNext.map((e, i) => (
            <motion.div key={e.ep} variants={staggerItem} className={i === 2 ? 'sm:max-lg:hidden' : ''}>
              <EpisodeCard episode={e} />
            </motion.div>
          ))}
        </Stagger>
      </section>
    </>
  )
}

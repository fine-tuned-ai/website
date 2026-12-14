import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { Noise } from '../components/characters/Noise'
import { Tuni } from '../components/characters/Tuni'
import { EpisodeCard } from '../components/ui/EpisodeCard'
import { ArrowLeft, ArrowRight } from '../components/ui/icons'
import { PageHero } from '../components/ui/PageHero'
import { Reveal, Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { episodesForSeason } from '../data/episodes'
import { seasonBySlug, seasons } from '../data/seasons'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'

export default function Season() {
  const { slug = '' } = useParams()
  const season = seasonBySlug(slug)
  usePageTitle(season ? `S${season.n} · ${season.name}` : 'Season not found', season?.blurb)
  if (!season) return <NotFound />

  const eps = episodesForSeason(season.n)
  const prev = seasons.find((s) => s.n === season.n - 1)
  const next = seasons.find((s) => s.n === season.n + 1)
  const noiseSeason = season.n === 3 || season.n === 6
  const lightInk = season.ink === '#FFFFFF'

  return (
    <>
      <PageHero
        color={season.color}
        depth={season.depth}
        ink={season.ink}
        eyebrow={
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-extrabold text-night" style={{ boxShadow: '0 3px 0 rgba(29,27,58,0.25)' }}>
            Season {season.n} of 7
          </span>
        }
        title={
          <>
            S{season.n} · {season.name}
          </>
        }
        intro={season.blurb}
        visual={
          <div className="relative mx-auto aspect-square w-full max-w-[380px]">
            <div className="absolute inset-x-[12%] bottom-0 top-[8%]" style={{ background: lightInk ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.32)', borderRadius: '999px 999px 0 0' }} />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-2" style={{ ['--ground' as string]: 'rgba(29,27,58,0.18)' }}>
              {noiseSeason ? (
                <>
                  <div className="bob">
                    <Tuni mood="confused" tune={0.25} size={180} />
                  </div>
                  <Noise mood="sneaky" size={150} />
                </>
              ) : (
                <div className="bob">
                  <Tuni mood={season.n === 7 ? 'got-it' : 'happy'} tune={Math.min(1, season.n / 7)} size={230} />
                </div>
              )}
            </div>
          </div>
        }
      >
        <p className={`font-display text-[1.4rem] font-bold ${lightInk ? 'text-white' : 'text-night'}`}>{season.question}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {season.topics.map((t) => (
            <span key={t} className="tag tag-white">
              {t}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="container-ft pt-16 sm:pt-24">
        <SectionHeading eyebrow={`Season ${season.n} episodes`} title={eps.length ? `${eps.length} experiment${eps.length > 1 ? 's' : ''} to try` : 'Coming soon'} />
        {eps.length ? (
          <Stagger className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {eps.map((e, i) => (
              <motion.div key={e.ep} variants={staggerItem}>
                <EpisodeCard episode={e} eager={i === 0} />
              </motion.div>
            ))}
          </Stagger>
        ) : (
          <Reveal className="mt-10">
            <div className="card flex flex-col items-center gap-6 px-6 py-12 text-center sm:flex-row sm:text-left">
              <div className="char-card shrink-0 rounded-[20px] px-4 pb-2 pt-4">
                <Tuni mood="learning" tune={0.35} size={140} />
              </div>
              <div>
                <p className="text-h3">This season is still in training.</p>
                <p className="mt-2 max-w-lg font-semibold text-ink-muted">Tuni is busy learning. New episodes land every Saturday, so check back soon or start with another season.</p>
                <Link to="/seasons" className="btn btn-sm mt-5">
                  Browse all seasons <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        )}

        {noiseSeason && (
          <Reveal className="mt-14">
            <div className="panel grid items-center gap-6 bg-night p-6 text-cream sm:grid-cols-[auto_1fr] sm:p-8" style={{ boxShadow: '0 8px 0 #0F0D22', ['--noise-rim' as string]: '#57529A', ['--ground' as string]: '#0F0D22' }}>
              <div className="mx-auto">
                <Noise mood="smug" size={120} />
              </div>
              <div>
                <p className="label-accent !text-orange">Watch out for Noise</p>
                <p className="mt-2 text-h3">{season.n === 3 ? 'Noise feeds Tuni bad or too little data, and Tuni learns the wrong thing.' : 'Deepfakes, voice clones and hidden instructions. Noise tries; you learn to catch it.'}</p>
                <p className="mt-2 font-semibold text-cream/75">Noise never wins the episode. The student always spots the trick.</p>
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* prev / next season */}
      <nav className="container-ft mt-20 grid gap-4 sm:grid-cols-2" aria-label="Other seasons">
        {prev ? (
          <Link to={`/seasons/${prev.slug}`} className="group flex items-center gap-4 rounded-[20px] p-5 transition-transform hover:-translate-y-1" style={{ background: prev.color, color: prev.ink, boxShadow: `0 6px 0 ${prev.depth}` }}>
            <ArrowLeft size={24} className="transition-transform group-hover:-translate-x-1" />
            <span>
              <span className="block text-sm font-extrabold opacity-80">Previous season</span>
              <span className="font-display text-xl font-bold">
                S{prev.n} · {prev.name}
              </span>
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link to={`/seasons/${next.slug}`} className="group flex items-center justify-end gap-4 rounded-[20px] p-5 text-right transition-transform hover:-translate-y-1" style={{ background: next.color, color: next.ink, boxShadow: `0 6px 0 ${next.depth}` }}>
            <span>
              <span className="block text-sm font-extrabold opacity-80">Next season</span>
              <span className="font-display text-xl font-bold">
                S{next.n} · {next.name}
              </span>
            </span>
            <ArrowRight size={24} className="transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </nav>
    </>
  )
}

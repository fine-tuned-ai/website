import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Tuni } from '../components/characters/Tuni'
import { ArrowRight, Clock, Flask } from '../components/ui/icons'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Reveal, Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { episodes } from '../data/episodes'
import { seasonByNumber, seasons } from '../data/seasons'
import { usePageTitle } from '../lib/usePageTitle'

/** "Guess: can a torch fool an AI?": the Story poll from the guide. */
function TorchPoll() {
  const [vote, setVote] = useState<'yes' | 'no' | null>(null)
  return (
    <div className="panel relative overflow-hidden bg-night p-6 text-cream sm:p-10" style={{ boxShadow: '0 8px 0 #0F0D22' }}>
      <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <span className="tag tag-orange">Guess first</span>
          <p className="mt-5 font-display text-[clamp(1.8rem,4vw,2.75rem)] font-bold leading-tight">Guess: can a torch fool an AI?</p>
          <div className="mt-7 grid max-w-md grid-cols-2 gap-3">
            {(['yes', 'no'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVote(v)}
                aria-pressed={vote === v}
                className={`btn btn-lg ${vote && vote !== v ? 'opacity-60' : ''}`}
                style={{ ['--btn-bg' as string]: v === 'yes' ? '#2CCB8A' : '#FF4B6E', ['--btn-depth' as string]: v === 'yes' ? '#1F9E69' : '#D6304F', ['--btn-ink' as string]: '#1D1B3A' }}
              >
                {v === 'yes' ? 'Yes' : 'No way'}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="min-h-[5.5rem]">
            <AnimatePresence>
              {vote && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                  <p className="font-bold text-cream/90">
                    {vote === 'yes' ? 'Good instinct. ' : 'Plenty of people think so too. '}
                    The answer is in Episode 12, and you can test it yourself tonight.
                  </p>
                  <Link to="/episodes/12#try" className="btn btn-sm mt-4">
                    Try the torch experiment <ArrowRight size={16} />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="char-card hidden rounded-[24px] px-6 pb-4 pt-6 md:block">
          <Tuni mood={vote ? 'sure-wrong' : 'happy'} tune={0.2} size={170} />
        </div>
      </div>
    </div>
  )
}

export default function TryIt() {
  usePageTitle('Try it at home', 'At-home AI experiments for Class 5–10. No coding needed.')
  const [season, setSeason] = useState<number | 'all'>('all')
  const list = [...episodes].sort((a, b) => a.ep - b.ep).filter((e) => season === 'all' || e.season === season)
  const usedSeasons = seasons.filter((s) => episodes.some((e) => e.season === s.n))

  return (
    <>
      <PageHero
        eyebrow={<HeroEyebrow>Our promise</HeroEyebrow>}
        title="Try it at home"
        intro="Every video gives you one experiment you can try at home. Grab a phone, a torch, a friend. Guess first, then test it."
        visual={
          <div className="relative mx-auto grid max-w-[380px] place-items-center [--ground:rgba(29,27,58,0.2)] dark:[--ground:#D2CDE6]">
            <div className="stage-arch absolute inset-x-[8%] bottom-0 top-[10%]" />
            <div className="bob relative">
              <Tuni mood="learning" tune={0.55} size={230} />
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap gap-2">
          <span className="tag tag-white">
            <Flask size={14} /> {episodes.length} experiments
          </span>
          <span className="tag !bg-night !text-white ![box-shadow:0_3px_0_#0F0D22] dark:!bg-cream dark:!text-night">No coding needed</span>
        </div>
      </PageHero>

      <section className="container-ft pt-16 sm:pt-24">
        <Reveal>
          <TorchPoll />
        </Reveal>
      </section>

      <section className="container-ft pt-24">
        <SectionHeading eyebrow="The lab" title="Pick an experiment" aside="Experiments that use a chatbot are best done with a parent or teacher." />
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by season">
          {[{ n: 'all' as const, label: 'All', color: '#1D1B3A', ink: '#fff', depth: '#0F0D22' }, ...usedSeasons.map((s) => ({ n: s.n, label: `S${s.n} · ${s.name}`, color: s.color, ink: s.ink, depth: s.depth }))].map((f) => (
            <button
              key={f.n}
              type="button"
              onClick={() => setSeason(f.n)}
              aria-pressed={season === f.n}
              className="rounded-xl border-2 px-4 py-2 text-[0.95rem] font-extrabold transition-all active:translate-y-[2px]"
              style={season === f.n ? { background: f.color, color: f.ink, borderColor: f.color, boxShadow: `0 4px 0 ${f.depth}` } : { background: 'var(--surface)', color: 'var(--ink)', borderColor: 'var(--line)' }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <Stagger key={String(season)} className="mt-8 grid gap-5 md:grid-cols-2" gap={0.06}>
          {list.map((e) => {
            const s = seasonByNumber(e.season)
            return (
              <motion.article key={e.ep} variants={staggerItem} className="card lift group relative flex flex-col overflow-hidden p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="tag" style={{ background: s.color, color: s.ink, boxShadow: `0 3px 0 ${s.depth}` }}>
                    EP {e.ep}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink-muted">
                    <Clock size={15} /> {e.experiment.time}
                  </span>
                </div>
                <h3 className="mt-4 text-h3">{e.experiment.question}</h3>
                <p className="mt-2 text-[0.98rem] font-semibold text-ink-muted">You need: {e.experiment.youNeed.join(' · ')}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="text-sm font-extrabold text-ink-muted">Name it last: {e.experiment.nameIt.term}</span>
                  <Link to={`/episodes/${e.ep}#try`} className="btn btn-sm" aria-label={`Open experiment: ${e.experiment.question}`}>
                    Try it <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </Stagger>
      </section>
    </>
  )
}

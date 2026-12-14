import { LayoutGroup, motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Tuni } from '../components/characters/Tuni'
import { EpisodeCard } from '../components/ui/EpisodeCard'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SeasonCard } from '../components/ui/SeasonCard'
import { episodes } from '../data/episodes'
import { seasons } from '../data/seasons'
import { usePageTitle } from '../lib/usePageTitle'

export default function Seasons() {
  usePageTitle('Seasons', 'Seven seasons of hands-on AI experiments, each with its own colour.')
  const [filter, setFilter] = useState<number | 'all'>('all')
  const list = [...episodes].sort((a, b) => a.ep - b.ep).filter((e) => filter === 'all' || e.season === filter)

  return (
    <>
      <PageHero
        eyebrow={<HeroEyebrow>7 seasons · one experiment per episode</HeroEyebrow>}
        title="Pick a season. Binge the experiments."
        intro="Each season gets its own bright colour, so a series is easy to spot and binge. Start anywhere, or go in order from Is That AI? to Build."
        visual={
          <div className="relative mx-auto grid max-w-[420px] grid-cols-4 gap-3" aria-hidden>
            {seasons.map((s, i) => (
              <motion.div
                key={s.n}
                className={`grid aspect-square place-items-center rounded-[18px] font-display text-2xl font-bold ${i === 0 ? 'col-span-2 row-span-2 text-5xl' : ''}`}
                style={{ background: s.n === 1 ? '#FFFFFF' : s.color, color: s.n === 1 ? '#FF6B1A' : s.ink, boxShadow: `0 6px 0 ${s.n === 1 ? '#D9530A' : s.depth}` }}
                initial={{ opacity: 0, y: 30, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.2 + i * 0.07 }}
                whileHover={{ y: -6 }}
              >
                S{s.n}
              </motion.div>
            ))}
            <div className="char-card col-span-1 grid aspect-square place-items-center rounded-[18px]" style={{ boxShadow: '0 6px 0 rgba(29,27,58,0.2)' }}>
              <Tuni size={62} tune={0.9} ground={false} wave={false} />
            </div>
          </div>
        }
      />

      <section className="container-ft pt-16 sm:pt-24">
        <SectionHeading eyebrow="Season colours" title="Every thumbnail in a season uses its colour" />
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
          {seasons.map((s) => (
            <motion.div key={s.n} variants={staggerItem} className="min-h-[13rem]">
              <SeasonCard season={s} />
            </motion.div>
          ))}
        </Stagger>
      </section>

      <section className="container-ft pt-24 sm:pt-32" id="episodes">
        <SectionHeading eyebrow="All episodes" title="Every experiment so far" aside="Filter by season. Each one comes with something to try, break or build." />
        <LayoutGroup>
          <div className="mt-8 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Filter episodes by season">
            {[{ key: 'all' as const, label: 'All', color: '#1D1B3A', ink: '#fff', depth: '#0F0D22' }, ...seasons.map((s) => ({ key: s.n, label: `S${s.n} · ${s.name}`, color: s.color, ink: s.ink, depth: s.depth }))].map((f) => {
              const active = filter === f.key
              return (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className="relative shrink-0 rounded-xl px-4 py-2.5 text-[0.95rem] font-extrabold transition-transform active:translate-y-[2px]"
                  style={{ color: active ? f.ink : 'var(--ink)' }}
                >
                  {active && <motion.span layoutId="season-filter" className="absolute inset-0 rounded-xl" style={{ background: f.color, boxShadow: `0 4px 0 ${f.depth}` }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                  {!active && <span className="absolute inset-0 rounded-xl border-2 border-line bg-surface" />}
                  <span className="relative">{f.label}</span>
                </button>
              )
            })}
          </div>
          <motion.div layout className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((e) => (
                <motion.div key={e.ep} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
                  <EpisodeCard episode={e} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {list.length === 0 && (
            <div className="card mt-2 flex flex-col items-center gap-4 p-10 text-center">
              <div className="char-card rounded-[20px] px-4 pb-2 pt-4">
                <Tuni mood="learning" tune={0.3} size={130} />
              </div>
              <p className="text-h3">This season is still in training.</p>
              <p className="font-semibold text-ink-muted">New episodes land every Saturday. Check back soon.</p>
            </div>
          )}
        </LayoutGroup>
      </section>
    </>
  )
}

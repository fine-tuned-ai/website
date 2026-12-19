import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { forgetEverything, useDone } from '../activity-kit'
import { Tuni } from '../components/brand/Tuni'
import { EpisodeCard, NextActivityCard } from '../components/ui/EpisodeCard'
import { Check, Lock, YouTube } from '../components/ui/icons'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Reveal, Stagger } from '../components/ui/Reveal'
import { hasLink, site } from '../config'
import { episodes } from '../episodes'
import { staggerItem } from '../lib/motion'
import { usePageTitle } from '../lib/usePageTitle'

export default function Activities() {
  usePageTitle('Activities', 'Every finetuned activity, one for each episode. Try an AI idea with your own hands, right in your browser. Free, no sign-up.')
  const done = useDone()
  const doneCount = episodes.filter((e) => done[e.slug]).length
  // Newest first; the newest is featured wide while there are only a few.
  const list = [...episodes].reverse()
  const featureFirst = list.length > 0 && list.length % 3 !== 0

  return (
    <>
      <PageHero
        eyebrow={<HeroEyebrow>Activities</HeroEyebrow>}
        title="Your turn to try."
        intro="Watched an episode? Now test its idea with your own hands."
        visual={<Tuni mood="proud" size={230} className="bob w-[124px]! md:w-[230px]!" />}
      >
        {episodes.length > 0 && <Tally done={doneCount} total={episodes.length} />}
      </PageHero>

      <section aria-label="All activities" className="container-ft pt-12 sm:pt-16">
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7" gap={0.08}>
          {list.map((e, i) => {
            const wide = featureFirst && i === 0
            return (
              <motion.div key={e.slug} variants={staggerItem} className={wide ? 'md:col-span-2' : ''}>
                <EpisodeCard episode={e} eager={i < 3} headingLevel={2} layout={wide ? 'wide' : 'tall'} />
              </motion.div>
            )
          })}
          {list.length < 3 && (
            <motion.div variants={staggerItem} className={list.length === 1 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <NextActivityCard first={list.length === 0}>
                {hasLink(site.links.youtube) && (
                  <a href={site.links.youtube} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">
                    <YouTube size={18} /> Follow on YouTube
                  </a>
                )}
              </NextActivityCard>
            </motion.div>
          )}
        </Stagger>
      </section>

      <section aria-labelledby="progress-heading" className="container-ft pt-14 sm:pt-20">
        <Reveal>
          <ProgressNote />
        </Reveal>
      </section>
    </>
  )
}

/** "1 of 3 done" as a chunky counter on the hero, with a dot per activity. */
function Tally({ done, total }: { done: number; total: number }) {
  return (
    <div className="inline-flex flex-wrap items-center gap-3 rounded-[16px] bg-night px-4 py-3 text-white shadow-[0_5px_0_var(--color-night-depth)]">
      <span className="font-display text-[1.6rem] font-bold leading-none">
        {done}
        <span className="text-white/60"> / {total}</span>
      </span>
      <span className="text-[0.95rem] font-extrabold">done in this browser</span>
      <span className="flex gap-1.5" aria-hidden>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`grid size-5 place-items-center rounded-full ${i < done ? 'bg-orange text-night' : 'border-2 border-white/40'}`}>
            {i < done && <Check size={12} />}
          </span>
        ))}
      </span>
    </div>
  )
}

/** Where progress lives, and a way to wipe it (asks first). */
function ProgressNote() {
  const [step, setStep] = useState<'idle' | 'confirm' | 'cleared'>('idle')
  return (
    <div className="flex flex-col gap-5 rounded-[28px] bg-surface p-6 shadow-[0_6px_0_var(--color-depth)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex items-center gap-4 sm:gap-5">
        <span className="grid size-14 shrink-0 place-items-center rounded-[16px] bg-orange text-night shadow-[0_4px_0_var(--color-orange-depth)]" aria-hidden>
          <Lock size={26} />
        </span>
        <div>
          <h2 id="progress-heading" className="font-display text-[1.4rem] font-bold leading-tight">
            Your progress stays in this browser.
          </h2>
          <p className="mt-1 font-semibold text-ink-muted">Nothing to sign up for, and you can clear it any time.</p>
        </div>
      </div>

      <div className="shrink-0" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {step === 'idle' && (
            <motion.div key="idle" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
              <button type="button" className="btn btn-outline" onClick={() => setStep('confirm')}>
                Clear my progress
              </button>
            </motion.div>
          )}
          {step === 'confirm' && (
            <motion.div key="confirm" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="flex flex-wrap items-center gap-2.5">
              <p className="w-full font-extrabold sm:w-auto">Start every activity fresh?</p>
              <button
                type="button"
                className="btn btn-night"
                onClick={() => {
                  forgetEverything()
                  setStep('cleared')
                }}
              >
                Yes, clear it
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setStep('idle')} autoFocus>
                Cancel
              </button>
            </motion.div>
          )}
          {step === 'cleared' && (
            <motion.p key="cleared" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 font-extrabold">
              <Check size={20} className="text-accent-text" /> All clear. A fresh start.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

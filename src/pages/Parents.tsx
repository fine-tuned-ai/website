import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, Flask, Shield, Users } from '../components/ui/icons'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Reveal, Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { aaravExcitedImg, meeraImg } from '../data/cast'
import { seasons } from '../data/seasons'
import { usePageTitle } from '../lib/usePageTitle'

const RULES = [
  { t: 'Keep it private', d: 'Never type your full name, address, school, phone number or passwords into a chatbot.' },
  { t: 'Check the age rules', d: 'Many AI chat apps are for 13+ and need a parent’s OK. Use them together until then.' },
  { t: 'Double-check facts', d: 'Chatbots can sound sure and still be wrong. Check anything important in a book or a trusted site.' },
  { t: 'Learn, don’t copy', d: 'Use it to explain an idea or quiz you, not to write your homework for you.' },
  { t: 'Tell an adult', d: 'If something feels weird, scary or too good to be true, stop and show a grown-up.' },
]

const FAQ = [
  { q: 'Who is finetuned for?', a: 'Curious students in Class 5–10, and the parents and teachers who guide them. Younger kids enjoy it with an adult; older kids can watch on their own.' },
  { q: 'Does my child need to code?', a: 'No coding needed. Every experiment uses things you already have: a phone, a torch, paper, a friend.' },
  { q: 'Is it safe?', a: 'Yes. We show where AI fails as often as where it wins, and Season 6 is all about staying safe from deepfakes, voice clones and scams. Experiments that use a chatbot say so up front and are best done with an adult.' },
  { q: 'How long is each episode?', a: 'Most episodes are 10 to 17 minutes, plus an experiment that takes 10 to 20 minutes.' },
  { q: 'Can teachers use it in class?', a: 'Yes. One episode plus its experiment fits neatly into a single lesson, and the "Name it last" box gives you the key word to teach.' },
]

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="grid gap-3">
      {FAQ.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className="card overflow-hidden" style={{ boxShadow: `0 ${isOpen ? 6 : 4}px 0 var(--depth)` }}>
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-[1.2rem] font-semibold sm:px-6 sm:py-5"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {f.q}
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 22 }} className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-orange text-night" style={{ boxShadow: '0 3px 0 #D9530A' }} aria-hidden>
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
                  <p className="px-5 pb-5 font-semibold text-ink-muted sm:px-6">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export default function Parents() {
  usePageTitle('For parents and teachers', 'How finetuned helps Class 5–10 students understand AI, safely and hands-on.')
  return (
    <>
      <PageHero
        eyebrow={<HeroEyebrow>For parents and teachers</HeroEyebrow>}
        title="Screen time that makes them think"
        intro="We help students understand AI by playing with it, breaking it and building it. Honest about what AI gets wrong, and always with something to try together."
        visual={
          <div className="relative mx-auto flex max-w-[420px] items-end justify-center">
            <div className="stage-arch absolute inset-x-[6%] bottom-0 top-[6%]" />
            <img src={aaravExcitedImg} alt="Aarav, excited" className="relative h-[220px] w-auto sm:h-[260px]" />
            <img src={meeraImg} alt="Meera" className="relative -ml-4 h-[230px] w-auto sm:h-[270px]" />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/try-it" className="btn btn-night dark:!bg-orange dark:!text-night dark:![--btn-depth:#D9530A]">
            <Flask size={18} /> Try an experiment together
          </Link>
          <Link to="/safety" className="btn btn-white">
            <Shield size={18} /> Safety basics
          </Link>
        </div>
      </PageHero>

      <section className="container-ft pt-16 sm:pt-24">
        <Stagger className="grid gap-5 md:grid-cols-3" gap={0.08}>
          {[
            { icon: <Flask size={22} />, t: 'One experiment per video', d: 'Every episode ends with something to try at home: guess, test, and talk about it.' },
            { icon: <Users size={22} />, t: 'Made for Class 5–10', d: 'Clear for 10-year-olds, never childish for 15-year-olds. Easy for adults to join in.' },
            { icon: <Shield size={22} />, t: 'Honest, not hype', d: 'We show where AI fails as often as where it wins, so kids learn to question it.' },
          ].map((c) => (
            <motion.div key={c.t} variants={staggerItem} className="card lift p-6 sm:p-7">
              <span className="grid size-12 place-items-center rounded-[14px] bg-orange text-night" style={{ boxShadow: '0 4px 0 #D9530A' }}>
                {c.icon}
              </span>
              <h2 className="mt-5 text-h3">{c.t}</h2>
              <p className="mt-2 font-semibold text-ink-muted">{c.d}</p>
            </motion.div>
          ))}
        </Stagger>
      </section>

      {/* 5 rules */}
      <section className="container-ft pt-24 sm:pt-32" id="rules">
        <SectionHeading eyebrow="Save this" title="5 rules for kids using ChatGPT" aside="Print it, stick it on the fridge, or go through it together before they try any chatbot." />
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" gap={0.07}>
          {RULES.map((r, i) => (
            <motion.div key={r.t} variants={staggerItem} className="card lift flex flex-col p-6">
              <span className="font-display text-[2.6rem] font-bold leading-none text-accent-text">{i + 1}</span>
              <h3 className="mt-4 text-[1.25rem] font-bold">{r.t}</h3>
              <p className="mt-2 text-[0.98rem] font-semibold text-ink-muted">{r.d}</p>
            </motion.div>
          ))}
        </Stagger>
      </section>

      {/* What they learn */}
      <section className="container-ft pt-24 sm:pt-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14 [&>*]:min-w-0">
          <SectionHeading eyebrow="The journey" title="What your child learns, season by season" aside="From spotting AI in everyday life to building their own small projects." className="self-start lg:sticky lg:top-28 lg:!grid-cols-1 lg:[&_p:last-child]:!justify-self-start lg:[&_p:last-child]:!text-left" />
          <Stagger className="grid min-w-0 grid-cols-1 gap-3 [&>*]:min-w-0" gap={0.05}>
            {seasons.map((s) => (
              <motion.div key={s.n} variants={staggerItem}>
                <Link to={`/seasons/${s.slug}`} className="group flex items-center gap-4 rounded-[18px] bg-surface p-3 pr-5 transition-transform hover:translate-x-1" style={{ boxShadow: '0 4px 0 var(--depth)' }}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-[14px] font-display text-lg font-bold" style={{ background: s.color, color: s.ink, boxShadow: `0 3px 0 ${s.depth}` }}>
                    S{s.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold">{s.name}</span>
                    <span className="block truncate text-sm font-semibold text-ink-muted">{s.question}</span>
                  </span>
                  <ArrowRight size={20} className="shrink-0 text-ink-muted transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Teachers */}
      <section className="container-ft pt-24 sm:pt-32" id="teachers">
        <Reveal>
          <div className="panel grid gap-8 bg-night p-6 text-cream sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:p-14" style={{ boxShadow: '0 8px 0 #0F0D22' }}>
            <div>
              <span className="tag tag-orange">For teachers</span>
              <h2 className="mt-5 text-h2">One episode, one lesson</h2>
              <p className="mt-4 font-semibold text-cream/80">Each episode is built to slot into a class period. No accounts, no setup, no coding.</p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3">
              {[
                { t: 'Watch', d: 'Play the episode together.', time: '10–17 min' },
                { t: 'Try', d: 'Run the experiment in small groups.', time: '10–20 min' },
                { t: 'Name it', d: 'Teach the AI word from the “Name it last” box.', time: '5 min' },
              ].map((s, i) => (
                <li key={s.t} className="rounded-[20px] bg-[#27244B] p-5" style={{ boxShadow: '0 5px 0 #0F0D22' }}>
                  <span className="font-display text-3xl font-bold text-orange">0{i + 1}</span>
                  <p className="mt-3 font-display text-xl font-bold">{s.t}</p>
                  <p className="mt-1 text-[0.95rem] font-semibold text-cream/75">{s.d}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-cream/60">
                    <Clock size={14} /> {s.time}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="container-ft pt-24 sm:pt-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div>
            <SectionHeading eyebrow="Questions" title="Things parents ask us" className="lg:!grid-cols-1" />
            <Reveal className="mt-6">
              <ul className="grid gap-3 font-bold">
                {['Free to watch', 'No coding needed', 'New experiment every Saturday'].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="grid size-7 place-items-center rounded-lg bg-orange text-night">
                      <Check size={16} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>
    </>
  )
}

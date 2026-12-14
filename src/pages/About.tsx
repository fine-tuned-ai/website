import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo, LogoBadge } from '../components/brand/Logo'
import { ArrowRight } from '../components/ui/icons'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Reveal, Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { waveEnd, wavePath } from '../lib/wave'
import { usePageTitle } from '../lib/usePageTitle'

const PERSONALITY = [
  { t: 'Curious', not: 'not show-off', d: 'We ask “why?” out loud and chase the answer on camera.' },
  { t: 'Playful', not: 'not childish', d: 'Jokes, games and bloopers, but we never talk down.' },
  { t: 'Honest', not: 'not hype', d: 'We show where AI fails as often as where it wins.' },
  { t: 'Hands-on', not: 'not lecture-y', d: 'Every idea comes with something to try, break or build.' },
]

/** The logo story, animated: a messy line that turns smooth and lands on one clear point. */
function TuningLine() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const reduce = useReducedMotion()
  const mess = useMotionValue(1)
  const [m, setM] = useState(1)
  useMotionValueEvent(mess, 'change', setM)
  useEffect(() => {
    if (!inView) return
    const c = animate(mess, 0.08, { duration: reduce ? 0 : 3, ease: [0.45, 0, 0.2, 1], delay: 0.3 })
    return () => c.stop()
  }, [inView, mess, reduce])
  const W = 640
  const H = 220
  const [ex, ey] = waveEnd(m, W, H, 26)
  return (
    <div ref={ref} className="panel relative overflow-hidden bg-night p-6 text-cream sm:p-10" style={{ boxShadow: '0 8px 0 #0F0D22' }}>
      <p className="font-display text-xl font-bold sm:text-2xl">How the mark works</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" aria-label="A messy line turning into a smooth wave that lands on a dot">
        <path d={wavePath(m, W, H, 26, 120)} fill="none" stroke="#FF6B1A" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={ex} cy={ey} r="24" fill="#FF6B1A" />
        <circle cx={ex} cy={ey} r="13" fill="#3a2b3a" />
      </svg>
      <div className="mt-2 flex justify-between text-sm font-extrabold text-cream/70">
        <span>before tuning</span>
        <span>after tuning</span>
        <span className="text-orange">the answer</span>
      </div>
      <button type="button" className="btn btn-sm mt-6" onClick={() => animate(mess, [1, 0.08], { duration: 3, ease: [0.45, 0, 0.2, 1] })}>
        Tune it again
      </button>
    </div>
  )
}

export default function About() {
  usePageTitle('About', 'finetuned helps students understand AI by playing with it, breaking it and building it.')
  return (
    <>
      <PageHero
        eyebrow={<HeroEyebrow>Who we are</HeroEyebrow>}
        title="Every video tunes your thinking a little"
        intro="Fine-tuning is how an AI model gets better at one job. finetuned is how curious students get better at understanding AI: by playing with it, breaking it and building it."
        visual={
          <div className="relative mx-auto grid max-w-[420px] place-items-center rounded-[28px] bg-white p-10 dark:bg-surface" style={{ boxShadow: '0 8px 0 #D9530A' }}>
            <LogoBadge size={150} />
            <div className="mt-6">
              <Logo height={40} />
            </div>
          </div>
        }
      />

      <section className="container-ft pt-16 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">01 · Brand platform</p>
              <p className="mt-4 font-display text-[clamp(1.9rem,1.2rem+2.4vw,2.9rem)] font-bold leading-[1.1]">
                We help students understand AI by <span className="text-accent-text">playing with it, breaking it and building it.</span>
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <dl className="mt-10 divide-y-2 divide-line border-y-2 border-line">
                {[
                  ['Name', 'Fine-tuning is how an AI model gets better at one job. Every video tunes your thinking a little.'],
                  ['Audience', 'Students in Class 5–10, plus the parents and teachers who guide them.'],
                  ['Promise', 'Every video gives you one experiment you can try at home.'],
                  ['Tagline', 'Learn AI by doing.'],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
                    <dt className="label-accent pt-1">{k}</dt>
                    <dd className="text-[1.08rem] font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div>
            <p className="eyebrow">Personality: this, not that</p>
            <Stagger className="mt-4 grid gap-4 sm:grid-cols-2" gap={0.07}>
              {PERSONALITY.map((p) => (
                <motion.div key={p.t} variants={staggerItem} className="card lift p-6">
                  <h3 className="text-h3">{p.t}</h3>
                  <p className="mt-1 text-[0.95rem] font-extrabold text-accent-text">{p.not}</p>
                  <p className="mt-3 font-semibold text-ink-muted">{p.d}</p>
                </motion.div>
              ))}
            </Stagger>
            <Stagger className="mt-4 grid gap-4 sm:grid-cols-2" gap={0.07}>
              <motion.div variants={staggerItem} className="rounded-[20px] p-6 text-night" style={{ background: '#2CCB8A', boxShadow: '0 6px 0 #1F9E69' }}>
                <p className="text-sm font-extrabold">✓ Sounds like us</p>
                <p className="mt-2 text-[1.15rem] font-extrabold">“Let’s fool this AI with a torch and see what happens.”</p>
              </motion.div>
              <motion.div variants={staggerItem} className="rounded-[20px] p-6 text-night" style={{ background: '#FF4B6E', boxShadow: '0 6px 0 #D6304F' }}>
                <p className="text-sm font-extrabold">✗ Not us</p>
                <p className="mt-2 text-[1.15rem] font-extrabold">“Unlock the mind-blowing power of AI today!”</p>
              </motion.div>
            </Stagger>
            <Reveal className="mt-5">
              <p className="font-semibold text-ink-muted">
                <strong className="text-ink">Words we use:</strong> try, guess, break, build, why, let’s test it.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-ft pt-24 sm:pt-32">
        <SectionHeading eyebrow="02 · Logo" title="A messy line that lands on one clear point" aside="That’s fine-tuning, and it’s what happens in a student’s head in every video." />
        <Reveal className="mt-10">
          <TuningLine />
        </Reveal>
      </section>

      <section className="container-ft pt-24 sm:pt-32">
        <Reveal>
          <div className="panel flex flex-col items-start justify-between gap-6 bg-surface p-6 sm:p-10 md:flex-row md:items-center" style={{ boxShadow: '0 8px 0 var(--depth)' }}>
            <div>
              <h2 className="text-h2">Play first. Explain second. Name it last.</h2>
              <p className="mt-2 font-semibold text-ink-muted">Ready to try one? Pick an experiment and test it tonight.</p>
            </div>
            <Link to="/try-it" className="btn btn-lg shrink-0">
              Try it at home <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}

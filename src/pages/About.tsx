import { AnimatePresence, motion } from 'framer-motion'
import { useState, type CSSProperties, type ReactNode, type SVGProps } from 'react'
import { Link } from 'react-router-dom'
import { Tuni, type TuniMood } from '../components/brand/Tuni'
import { ArrowDown, ArrowRight, Bulb, Flask, Lock, Mail, Play, Printer, Shield } from '../components/ui/icons'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Reveal, Stagger } from '../components/ui/Reveal'
import { TuneWave } from '../components/ui/TuneWave'
import { TuniStage } from '../components/ui/TuniStage'
import { episodePath, latestEpisode } from '../episodes'
import { seasons } from '../episodes/seasons'
import { staggerItem } from '../lib/motion'
import { usePageTitle } from '../lib/usePageTitle'

const svg = (size = 30): SVGProps<SVGSVGElement> => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true })
const Eye = ({ size }: { size?: number }) => (
  <svg {...svg(size)}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const BEATS = [
  { n: 1, icon: <Play size={34} />, title: 'A story', line: 'Someone meets AI without even noticing.', bg: '#FF6B1A', depth: '#D9530A' },
  { n: 2, icon: <Bulb size={36} />, title: 'One idea', line: 'Explained in plain words.', bg: '#FFC83D', depth: '#E0A410' },
  { n: 3, icon: <Flask size={36} />, title: 'Your turn', line: 'Try it yourself, right here.', bg: '#2AA8F2', depth: '#1A86C4' },
]

const PERSONALITY: { is: string; not: string; style: CSSProperties; tilt: number }[] = [
  { is: 'Curious', not: 'show-off', style: { background: '#FF6B1A', color: '#1D1B3A', boxShadow: '0 8px 0 #D9530A' }, tilt: -2 },
  { is: 'Playful', not: 'childish', style: { background: '#FFF4EA', color: '#1D1B3A', boxShadow: '0 8px 0 #CDBBA8' }, tilt: 1.5 },
  { is: 'Honest', not: 'hype', style: { background: '#FFC83D', color: '#1D1B3A', boxShadow: '0 8px 0 #E0A410' }, tilt: 1 },
  { is: 'Hands-on', not: 'lecture-y', style: { background: '#7B5CFF', color: '#FFFFFF', boxShadow: '0 8px 0 #5B3FDB' }, tilt: -1.5 },
]

const MOODS: { mood: TuniMood; label: string }[] = [
  { mood: 'happy', label: 'Ready' },
  { mood: 'learning', label: 'Learning' },
  { mood: 'confused', label: 'Confused' },
  { mood: 'wrong', label: 'Wrong' },
  { mood: 'proud', label: 'Got it' },
]

const PROMISES: { icon: ReactNode; title: string; line: string; bg: string; ink: string; depth: string }[] = [
  { icon: <Eye size={30} />, title: 'Honest', line: "Made-up stories, real facts. AI's mistakes shown, not hidden.", bg: '#FFC83D', ink: '#1D1B3A', depth: '#E0A410' },
  { icon: <Shield size={30} />, title: 'Safe', line: 'Made for young learners. Easy to watch as a family.', bg: '#2AA8F2', ink: '#1D1B3A', depth: '#1A86C4' },
  { icon: <Lock size={30} />, title: 'Private', line: 'Nothing to sign up for. Your progress stays in your browser.', bg: '#FF6B1A', ink: '#1D1B3A', depth: '#D9530A' },
]

const HOW_TO = [
  { icon: <Play size={26} />, title: 'Watch together' },
  { icon: <Flask size={28} />, title: 'Do the activity' },
  { icon: <Printer size={28} />, title: 'Print the worksheet for class' },
]

export default function About() {
  usePageTitle('About', 'Short animated stories that help you understand the AI you already use, each with a hands-on activity. Honest, safe and private.')
  const latest = latestEpisode()
  const current = latest?.season

  return (
    <>
      <PageHero
        eyebrow={<HeroEyebrow>About us</HeroEyebrow>}
        title="Hi, we're finetuned."
        intro="Short animated stories that help you understand the AI you already use. Made for students, parents, teachers and anyone completely new to AI."
        visual={<Tuni mood="proud" size={240} className="bob w-[128px]! md:w-[240px]!" />}
      />

      {/* Why the name: try the tuning yourself */}
      <section aria-labelledby="name-heading" className="container-ft grid items-center gap-10 pt-16 sm:pt-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal>
          <p className="label-accent">Why the name</p>
          <h2 id="name-heading" className="mt-3 text-h1">
            Fine-tuning: extra training for one job.
          </h2>
          <p className="mt-4 max-w-md text-[1.2rem] font-bold text-ink-muted">Every episode tunes your thinking a little.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Tuner />
        </Reveal>
      </section>

      {/* How an episode works: three beats */}
      <section aria-labelledby="beats-heading" className="container-ft pt-20 sm:pt-28">
        <Reveal className="text-center">
          <p className="label-accent">Every episode</p>
          <h2 id="beats-heading" className="mt-3 text-h1">
            Watch. Get it. Try it.
          </h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch md:gap-3 lg:gap-5" gap={0.14}>
          {BEATS.map((b, i) => (
            <BeatTile key={b.n} beat={b} last={i === BEATS.length - 1} />
          ))}
        </Stagger>
        {latest && (
          <Reveal className="mt-8 flex justify-center">
            <Link to={episodePath(latest)} className="group inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line bg-surface px-5 py-2 font-extrabold shadow-[0_4px_0_var(--color-depth)] transition-transform hover:-translate-y-0.5">
              Try one now: <span className="text-accent-text">{latest.activity.name}</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        )}
      </section>

      {/* Personality: this, not that */}
      <section aria-labelledby="like-heading" className="mt-20 bg-night py-16 text-cream sm:mt-28 sm:py-24 dark:bg-night-depth">
        <div className="container-ft">
          <Reveal>
            <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-orange">Our style</p>
            <h2 id="like-heading" className="mt-3 text-h1 text-cream">
              What we're like.
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4" gap={0.09}>
            {PERSONALITY.map((p) => (
              <motion.div
                key={p.is}
                variants={staggerItem}
                whileHover={{ rotate: 0, y: -6 }}
                style={{ ...p.style, rotate: p.tilt }}
                className="flex min-h-[150px] flex-col justify-between rounded-[24px] p-5 sm:min-h-[200px] sm:p-7"
              >
                <p className="font-display text-[clamp(1.7rem,1.2rem+2vw,2.6rem)] font-bold leading-none">{p.is},</p>
                <p className="mt-4 text-[1.05rem] font-extrabold sm:text-[1.2rem]">
                  not <span className="line-through decoration-2 decoration-current/60">{p.not}</span>
                </p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Meet Tuni: a light stage in both modes */}
      <section aria-labelledby="tuni-heading" className="bg-orange-soft py-16 text-night sm:py-24">
        <div className="container-ft text-center">
          <Reveal>
            <h2 id="tuni-heading" className="text-h1">
              Meet Tuni.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[1.15rem] font-bold text-[#5d5a78]">Tuni plays the AI in our stories, and never says a word.</p>
          </Reveal>
          <Stagger className="mt-10 flex flex-wrap items-end justify-center gap-x-3 gap-y-6 sm:gap-x-8" gap={0.07}>
            {MOODS.map((m, i) => (
              <motion.figure key={m.mood} variants={staggerItem} className="flex w-[30%] flex-col items-center sm:w-auto">
                <motion.div whileHover={{ y: -14, rotate: i % 2 ? 6 : -6 }} whileTap={{ y: -18, scale: 1.05 }} transition={{ type: 'spring', stiffness: 420, damping: 12 }} className="cursor-pointer">
                  <Tuni mood={m.mood} size={i === 2 ? 150 : 124} className={i === 2 ? 'w-[110px]! sm:w-[150px]!' : 'w-[92px]! sm:w-[124px]!'} />
                </motion.div>
                <figcaption className="mt-2 rounded-full bg-white px-3 py-1 text-sm font-extrabold text-night shadow-[0_3px_0_#eadbc9]">{m.label}</figcaption>
              </motion.figure>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Promises */}
      <section aria-labelledby="promises-heading" className="container-ft pt-20 sm:pt-28">
        <Reveal>
          <p className="label-accent">Our promise to you</p>
          <h2 id="promises-heading" className="mt-3 text-h1">
            Honest. Safe. Private.
          </h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6" gap={0.1}>
          {PROMISES.map((p) => (
            <motion.article key={p.title} variants={staggerItem} className="card flex items-start gap-5 p-6 sm:p-7 md:flex-col">
              <span className="grid size-16 shrink-0 place-items-center rounded-[18px]" style={{ background: p.bg, color: p.ink, boxShadow: `0 5px 0 ${p.depth}` }}>
                {p.icon}
              </span>
              <div>
                <h3 className="text-h3">{p.title}</h3>
                <p className="mt-1.5 font-semibold text-ink-muted">{p.line}</p>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </section>

      {/* Parents and teachers */}
      <section id="parents-and-teachers" aria-labelledby="parents-heading" className="container-ft scroll-mt-28 pt-20 sm:pt-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-surface p-7 shadow-[0_8px_0_var(--color-depth)] sm:p-10 lg:p-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="label-accent">For parents &amp; teachers</p>
                <h2 id="parents-heading" className="mt-3 text-h1">
                  Learn it together.
                </h2>
                <p className="mt-3 max-w-md text-[1.1rem] font-bold text-ink-muted">No accounts to set up. Ready in a minute.</p>
              </div>
              <span className="hidden sm:block">
                <TuniStage mood="happy" size={128} />
              </span>
            </div>
            <ol className="relative mt-10 grid gap-6 md:grid-cols-3 md:gap-6">
              {/* the dashed path joining the steps */}
              <span className="absolute left-[30px] top-8 bottom-8 border-l-[3px] border-dashed border-line md:inset-x-[16%] md:bottom-auto md:left-[16%] md:top-[30px] md:border-l-0 md:border-t-[3px]" aria-hidden />
              {HOW_TO.map((h, i) => (
                <li key={h.title} className="relative flex items-center gap-4 md:flex-col md:text-center">
                  <span className="relative grid size-[62px] shrink-0 place-items-center rounded-full bg-orange text-night shadow-[0_5px_0_var(--color-orange-depth)]">
                    {h.icon}
                    <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-night font-display text-sm font-bold text-white dark:bg-cream dark:text-night">{i + 1}</span>
                  </span>
                  <span className="font-display text-[1.3rem] font-bold leading-tight sm:text-[1.45rem]">{h.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* The seasons road */}
      <section aria-labelledby="road-heading" className="container-ft pt-20 sm:pt-28">
        <Reveal>
          <p className="label-accent">Where we're headed</p>
          <h2 id="road-heading" className="mt-3 text-h1">
            From spotting AI to building it.
          </h2>
          <p className="mt-3 max-w-lg text-[1.1rem] font-bold text-ink-muted">Seven seasons, one step up at a time.</p>
        </Reveal>
        <SeasonStairs current={current} />
      </section>

      {/* Say hello */}
      <section aria-labelledby="hello-heading" className="container-ft pt-20 sm:pt-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-orange px-7 py-10 text-night shadow-[0_8px_0_var(--color-orange-depth)] sm:px-12 sm:py-14">
            <TuneWave loop width={900} height={260} strokeWidth={18} stroke="var(--color-orange-depth)" dotInk="var(--color-orange)" className="pointer-events-none absolute -right-20 -bottom-8 w-[130%] max-w-none opacity-70 sm:w-[60%]" />
            <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
              <h2 id="hello-heading" className="text-h1 text-white text-raised">
                Questions? Ideas?
              </h2>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-night btn-lg">
                  <Mail size={20} /> Say hello
                </Link>
                <Link to="/activities" className="btn btn-white btn-lg">
                  Try an activity <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}

/** Drag from noisy to tuned: the brand's wave, and Tuni's mood, follow along. */
function Tuner() {
  const [t, setT] = useState(8)
  const mood: TuniMood = t >= 100 ? 'proud' : t >= 70 ? 'happy' : t >= 35 ? 'learning' : 'confused'
  return (
    <div className="rounded-[28px] bg-night p-6 text-cream shadow-[0_8px_0_var(--color-night-depth)] sm:p-8 dark:bg-surface dark:shadow-[0_8px_0_var(--color-depth)]">
      <div className="flex items-center gap-3 sm:gap-5">
        <TuneWave mess={1 - t / 100} width={600} height={220} strokeWidth={15} stroke="var(--color-orange)" dotInk="#1D1B3A" className="min-w-0 flex-1" />
        <div className="grid size-[92px] shrink-0 place-items-center rounded-full bg-cream sm:size-[120px]" aria-hidden>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={mood} initial={{ scale: 0.5, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 16 }}>
              <Tuni mood={mood} size={84} className="w-[64px]! sm:w-[84px]!" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <label htmlFor="tune-it" className="mt-5 flex items-center justify-between gap-3 font-display text-[1.25rem] font-bold">
        {t >= 100 ? 'Tuned!' : 'Drag to tune it'}
        {t < 100 && <ArrowDown size={18} className="-rotate-90 text-orange" />}
      </label>
      <input
        id="tune-it"
        type="range"
        min={0}
        max={100}
        value={t}
        onChange={(e) => setT(Number(e.target.value))}
        aria-valuetext={t >= 100 ? 'Fully tuned' : `${t}% tuned`}
        className="tune-range mt-2"
        style={{ '--fill': `${t}%` } as CSSProperties}
      />
      <div className="mt-1 flex justify-between text-sm font-extrabold uppercase tracking-[0.1em] opacity-75" aria-hidden>
        <span>Noisy</span>
        <span>Tuned</span>
      </div>
    </div>
  )
}

function BeatTile({ beat, last }: { beat: (typeof BEATS)[number]; last: boolean }) {
  return (
    <>
      <motion.article
        variants={staggerItem}
        whileHover={{ y: -6 }}
        className="relative flex min-h-[170px] items-center gap-5 overflow-hidden rounded-[24px] p-6 text-night md:min-h-[300px] md:flex-col md:items-start md:justify-between md:p-8"
        style={{ background: beat.bg, boxShadow: `0 8px 0 ${beat.depth}` }}
      >
        <span className="pointer-events-none absolute -right-1 -top-5 font-display text-[7rem] font-bold leading-none md:text-[10rem]" style={{ color: beat.depth }} aria-hidden>
          {beat.n}
        </span>
        <span className="relative grid size-16 shrink-0 place-items-center rounded-[18px] bg-white text-night shadow-[0_5px_0_rgba(29,27,58,0.2)] md:size-20">{beat.icon}</span>
        <div className="relative min-w-0 md:w-full">
          <h3 className="font-display text-[1.75rem] font-bold leading-none md:text-[2.25rem]">{beat.title}</h3>
          <p className="mt-2 text-[1.05rem] font-bold">{beat.line}</p>
        </div>
      </motion.article>
      {!last && (
        <motion.span variants={staggerItem} className="grid place-items-center text-accent-text" aria-hidden>
          <ArrowDown size={30} className="md:-rotate-90" />
        </motion.span>
      )}
    </>
  )
}

/** Seven seasons as a staircase (columns on wide screens, a climbing path on phones). Tuni marks where we are now. */
function SeasonStairs({ current }: { current?: number }) {
  return (
    <Stagger className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-7 lg:items-end lg:gap-3" gap={0.07}>
      {seasons.map((s, i) => {
        const now = s.n === current
        return (
          <motion.article
            key={s.n}
            variants={staggerItem}
            whileHover={{ y: -6 }}
            data-night={s.ink === '#FFFFFF' && s.n === 7 ? '' : undefined}
            className={`season-step relative flex items-center gap-4 rounded-[20px] px-5 py-4 ${now ? 'pt-6 lg:pt-5' : ''} lg:flex-col lg:items-start lg:justify-between lg:px-4 lg:py-5`}
            style={{ background: s.colour, color: s.ink, boxShadow: `0 6px 0 ${s.depth}`, '--i': i } as CSSProperties}
          >
            <span className="font-display text-[2.4rem] font-bold leading-none lg:text-[3.25rem]" aria-hidden>
              {s.n}
            </span>
            <div className="min-w-0">
              <span className="sr-only">Season {s.n}: </span>
              <h3 className="font-display text-[1.25rem] font-bold leading-tight lg:text-[1.3rem]">{s.name}</h3>
              <p className="mt-1 text-[0.9rem] font-semibold leading-snug lg:mt-2 lg:text-[0.85rem]">{s.goal}</p>
            </div>
            {now && (
              <span className="absolute right-4 top-0 flex -translate-y-1/2 items-end gap-1 lg:-top-[92px] lg:left-1/2 lg:right-auto lg:-translate-x-1/2 lg:translate-y-0 lg:flex-col lg:items-center">
                {/* TuniStage sets its own display, so the phone/desktop switch lives on a wrapper */}
                <span className="hidden lg:block">
                  <TuniStage mood="happy" size={72} className="bob" />
                </span>
                <span className="tag tag-white whitespace-nowrap">We're here</span>
              </span>
            )}
          </motion.article>
        )
      })}
    </Stagger>
  )
}

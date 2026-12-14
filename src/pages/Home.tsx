import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Hero } from '../components/home/Hero'
import { AiOrNot } from '../components/home/AiOrNot'
import { WordsMarquee } from '../components/home/WordsMarquee'
import { WaveDivider } from '../components/brand/Wave'
import { CastCard } from '../components/ui/CastCard'
import { EpisodeCard } from '../components/ui/EpisodeCard'
import { ArrowRight, Check, Shield, Users } from '../components/ui/icons'
import { Reveal, Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SeasonCard } from '../components/ui/SeasonCard'
import { cast, meeraExplainingImg } from '../data/cast'
import { latestEpisodes } from '../data/episodes'
import { seasons } from '../data/seasons'
import { waveEnd, wavePath } from '../lib/wave'
import { usePageTitle } from '../lib/usePageTitle'

const STEPS = [
  { n: '01', title: 'Play first.', body: 'Every episode starts with an experiment. We poke the AI, try to fool it and see what it does.', mess: 1, label: 'Untrained' },
  { n: '02', title: 'Explain second.', body: 'Then we figure out why it happened, with drawings, games and examples from your day.', mess: 0.5, label: 'Learning' },
  { n: '03', title: 'Name it last.', body: 'Only once you get it do we give it its proper AI name. The word sticks because you lived it.', mess: 0, label: 'Tuned' },
]

export default function Home() {
  usePageTitle()
  const latest = latestEpisodes(3)
  return (
    <>
      <Hero />
      <WordsMarquee />

      {/* Latest episodes */}
      <section className="container-ft pt-20 sm:pt-28">
        <SectionHeading
          eyebrow="Fresh from the lab"
          title="Latest experiments"
          aside="Every thumbnail tells you the season by its colour, one huge word, and what the AI got wrong."
        />
        <Stagger className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((e, i) => (
            <motion.div key={e.ep} variants={staggerItem} className={i === 2 ? 'sm:max-lg:hidden' : ''}>
              <EpisodeCard episode={e} eager={i === 0} />
            </motion.div>
          ))}
        </Stagger>
        <Reveal className="mt-10 flex justify-center">
          <Link to="/seasons" className="btn btn-outline">
            See every season <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>

      {/* How every episode works */}
      <section className="container-ft pt-24 sm:pt-32">
        <SectionHeading
          eyebrow="How every episode works"
          title={
            <>
              We help students understand AI by <span className="text-accent-text">playing with it, breaking it and building it.</span>
            </>
          }
          aside="Everything we make should feel like a smart older sibling showing you something cool, then letting you try it."
        />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3" gap={0.12}>
          {STEPS.map((s) => (
            <motion.article key={s.n} variants={staggerItem} className="card lift relative flex flex-col overflow-hidden p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-display text-[2.6rem] font-bold leading-none text-accent-text">{s.n}</span>
                <span className="tag tag-soft">{s.label}</span>
              </div>
              <svg viewBox="0 0 220 64" className="mt-6 h-16 w-full" aria-hidden>
                <g transform="translate(6 6)" className="text-ink">
                  <path d={wavePath(s.mess, 196, 50, 4, 64)} fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx={waveEnd(s.mess, 196, 50, 4)[0]} cy={waveEnd(s.mess, 196, 50, 4)[1]} r="7.5" fill="#FF6B1A" stroke="currentColor" strokeWidth="3" />
                </g>
              </svg>
              <h3 className="mt-6 text-h3">{s.title}</h3>
              <p className="mt-2 font-semibold text-ink-muted">{s.body}</p>
            </motion.article>
          ))}
        </Stagger>
      </section>

      {/* Seasons */}
      <section className="pt-24 sm:pt-32">
        <div className="container-ft">
          <SectionHeading
            eyebrow="Seven seasons"
            title="Pick a colour, binge a season"
            aside="Each season gets its own bright colour, so a series is easy to spot and binge."
          />
        </div>
        {/* mobile: swipeable row · desktop: grid */}
        <div className="mt-10 overflow-x-auto pb-4 [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          <Stagger className="container-ft flex snap-x snap-mandatory gap-4 lg:grid lg:grid-cols-4 lg:gap-5" gap={0.06}>
            {seasons.map((s, i) => (
              <motion.div key={s.n} variants={staggerItem} className={`w-[72vw] max-w-[300px] shrink-0 snap-start sm:w-[42vw] lg:w-auto lg:max-w-none ${i === 0 ? 'lg:col-span-2' : ''}`}>
                <SeasonCard season={s} />
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Quick experiment */}
      <section className="container-ft pt-24 sm:pt-32">
        <SectionHeading eyebrow="One word, one minute" title="Quick: AI or not?" aside="A one-minute game. Guess first, then we tell you why." />
        <Reveal className="mt-10">
          <AiOrNot />
        </Reveal>
      </section>

      {/* Cast */}
      <section className="mt-24 bg-orange py-20 text-night sm:mt-32 sm:py-28 dark:bg-night-depth dark:text-cream">
        <div className="container-ft">
          <SectionHeading
            eyebrow="Characters"
            onColor
            titleClassName="text-white text-raised dark:text-cream dark:[text-shadow:none]"
            title="Meet the cast"
            aside="Hand-drawn but grown-up. They can explain a whole video on their own, or sit beside you as sidekicks."
            className="[&_.eyebrow]:dark:!text-cream/70 [&_p:last-child]:dark:!text-cream/80"
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
            {cast.map((c) => (
              <motion.div key={c.id} variants={staggerItem} style={{ ['--card-depth' as string]: '#D9530A' }} className="dark:[--card-depth:#000]">
                <CastCard member={c} />
              </motion.div>
            ))}
          </Stagger>
          <Reveal className="mt-12 flex justify-center">
            <Link to="/cast" className="btn btn-night btn-lg dark:!bg-orange dark:!text-night dark:![--btn-depth:#D9530A]">
              Get to know them <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Parents & teachers */}
      <section className="container-ft pt-24 sm:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="panel relative mx-auto grid aspect-[5/4] max-w-[520px] place-items-end overflow-hidden bg-s2 pt-8">
              <div className="absolute bottom-0 left-1/2 h-[82%] w-[64%] -translate-x-1/2 bg-white/30" style={{ borderRadius: '999px 999px 0 0' }} />
              <img src={meeraExplainingImg} alt="Meera explaining an idea" className="absolute bottom-0 left-1/2 h-[86%] w-auto max-w-none -translate-x-1/2 object-contain" loading="lazy" />
              <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                <span className="tag tag-white">For parents</span>
              </div>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="For parents and teachers" title="Screen time that makes them think" />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl font-semibold text-ink-muted">
                We show where AI fails as often as where it wins. Kids learn to test, question and stay safe, with experiments you can do together at the kitchen table or in class.
              </p>
              <ul className="mt-7 grid gap-3.5">
                {[
                  { icon: <Check size={18} />, t: 'One hands-on experiment in every video' },
                  { icon: <Users size={18} />, t: 'Made for Class 5–10, easy for adults to join in' },
                  { icon: <Shield size={18} />, t: 'Honest about AI risks: deepfakes, scams and made-up facts' },
                ].map((b) => (
                  <li key={b.t} className="flex items-start gap-3 font-bold">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[10px] bg-orange text-night" style={{ boxShadow: '0 3px 0 #D9530A' }}>
                      {b.icon}
                    </span>
                    {b.t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/parents" className="btn">
                  Guide for parents <ArrowRight size={18} />
                </Link>
                <Link to="/safety" className="btn btn-outline">
                  AI safety basics
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="flex justify-center pt-20" aria-hidden>
        <WaveDivider width={150} dot="var(--answer-dot)" />
      </div>
    </>
  )
}

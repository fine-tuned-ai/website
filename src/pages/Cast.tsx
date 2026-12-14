import { motion } from 'framer-motion'
import { lazy, useRef, useState } from 'react'
import { Noise, type NoiseMood } from '../components/characters/Noise'
import { Tuni, type TuniMood } from '../components/characters/Tuni'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Reveal, Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { cast } from '../data/cast'
import { wavePath } from '../lib/wave'
import { usePageTitle } from '../lib/usePageTitle'
import { Stage3D } from '../three/Stage3D'

const CharacterScene = lazy(() => import('../three/CharacterScene'))

const TUNI_MOODS: { mood: TuniMood; label: string }[] = [
  { mood: 'sure-wrong', label: 'Sure, but wrong' },
  { mood: 'confused', label: 'Confused' },
  { mood: 'learning', label: 'Learning' },
  { mood: 'got-it', label: 'Got it!' },
]
const NOISE_MOODS: { mood: NoiseMood; label: string }[] = [
  { mood: 'sneaky', label: 'Sneaky' },
  { mood: 'smug', label: 'Smug' },
  { mood: 'caught', label: 'Caught!' },
  { mood: 'defeated', label: 'Defeated' },
]

function SheetRows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y-2 divide-line border-t-2 border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
          <dt className="label-accent pt-0.5">{k}</dt>
          <dd className="font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function TuniTuner() {
  const [tune, setTune] = useState(0.15)
  const tuneRef = useRef(0.15)
  const label = tune > 0.92 ? 'Tuned · end of the episode' : tune > 0.45 ? 'Learning · the experiment' : 'Untrained · start of an episode'
  return (
    <div className="panel grid overflow-hidden bg-surface lg:grid-cols-[1.1fr_1fr]" style={{ boxShadow: '0 8px 0 var(--depth)' }}>
      <div className="relative min-h-[360px] bg-mist sm:min-h-[440px] dark:bg-[#E9E6F7]">
        <div className="absolute inset-x-[16%] bottom-0 top-[10%] bg-orange/15" style={{ borderRadius: '999px 999px 0 0' }} />
        <Stage3D
          className="absolute inset-0"
          fallback={
            <div style={{ ['--ground' as string]: '#E0DCEC' }}>
              <Tuni mood={tune > 0.92 ? 'got-it' : 'happy'} tune={tune} size={230} />
            </div>
          }
        >
          {(active) => <CharacterScene who="tuni" active={active} tune={tuneRef} ground="#E0DCEC" />}
        </Stage3D>
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <p className="label-accent">Try it</p>
        <h3 className="mt-2 text-h2">The antenna shows how tuned Tuni is</h3>
        <p className="mt-3 font-semibold text-ink-muted">Drag the slider. A messy zigzag means untrained; a smooth wave means Tuni finally gets it.</p>
        <label htmlFor="tune" className="mt-8 flex items-center justify-between text-sm font-extrabold">
          <span>{label}</span>
          <span className="tabular-nums text-ink-muted">{Math.round(tune * 100)}%</span>
        </label>
        <input
          id="tune"
          type="range"
          min={0}
          max={100}
          value={Math.round(tune * 100)}
          onChange={(e) => {
            const v = Number(e.target.value) / 100
            tuneRef.current = v
            setTune(v)
          }}
          className="ft-range mt-3 w-full"
          style={{ ['--pct' as string]: `${tune * 100}%` }}
        />
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { m: 1, l: 'Untrained' },
            { m: 0.5, l: 'Learning' },
            { m: 0, l: 'Tuned' },
          ].map((s) => (
            <button
              key={s.l}
              type="button"
              onClick={() => {
                tuneRef.current = 1 - s.m
                setTune(1 - s.m)
              }}
              className="rounded-[14px] border-2 border-line bg-bg p-3 text-left transition-transform active:translate-y-[2px]"
            >
              <svg viewBox="0 0 100 40" className="h-8 w-full text-ink" aria-hidden>
                <path d={wavePath(s.m, 92, 34, 3, 40)} transform="translate(4 3)" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="mt-1 block text-xs font-extrabold">{s.l}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Cast() {
  usePageTitle('Meet the cast', 'Tuni the AI, Noise the troublemaker, and students Aarav and Meera.')
  const [tuni, noise, aarav, meera] = cast
  return (
    <>
      <PageHero
        eyebrow={<HeroEyebrow>Characters</HeroEyebrow>}
        title="Meet the cast"
        intro="Hand-drawn but grown-up: clean navy lines, flat brand colours, solid eyes, no cartoon extras. They can explain a whole video without a face on camera, or sit beside you as sidekicks."
        visual={
          <div className="relative mx-auto flex max-w-[460px] items-end justify-center gap-1 pt-6 [--ground:rgba(29,27,58,0.18)] dark:[--ground:#D2CDE6] dark:[--noise-rim:#1D1B3A]">
            <div className="stage-arch absolute inset-x-0 -bottom-3 top-0 !rounded-[28px]" />
            {aarav.image && <motion.img src={aarav.image} alt="" className="relative h-[150px] w-auto sm:h-[190px]" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, type: 'spring' }} />}
            <motion.div className="relative" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
              <Tuni size={150} tune={0.7} />
            </motion.div>
            <motion.div className="relative" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, type: 'spring' }}>
              <Noise size={110} />
            </motion.div>
            {meera.image && <motion.img src={meera.image} alt="" className="relative h-[150px] w-auto sm:h-[190px]" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, type: 'spring' }} />}
          </div>
        }
      />

      {/* Tuni */}
      <section className="container-ft pt-16 sm:pt-24" id="tuni">
        <SectionHeading eyebrow="07A · Character sheet" title="Tuni, the AI" aside="The star of every video. Tuni starts each episode a bit wrong and a bit too sure, and ends it a little better tuned, just like the viewer." />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <div className="card h-full p-6 sm:p-7">
              <SheetRows rows={[['Is', tuni.is], ['Says', tuni.says], ['Look', tuni.look]]} />
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-4" gap={0.07}>
            {TUNI_MOODS.map((m) => (
              <motion.div key={m.mood} variants={staggerItem} className="card char-card lift flex flex-col items-center justify-center p-4 pt-6">
                <Tuni mood={m.mood} tune={m.mood === 'got-it' ? 1 : m.mood === 'learning' ? 0.55 : 0.05} size={150} wave={false} />
                <span className="mt-2 font-extrabold">{m.label}</span>
              </motion.div>
            ))}
          </Stagger>
        </div>
        <Reveal className="mt-8">
          <TuniTuner />
        </Reveal>
      </section>

      {/* Noise */}
      <section className="mt-24 bg-night py-20 text-cream sm:mt-32 sm:py-28 dark:bg-night-depth" id="noise" style={{ ['--noise-rim' as string]: '#57529A', ['--ground' as string]: '#0F0D22' }}>
        <div className="container-ft">
          <SectionHeading
            eyebrow="07B · Character sheet"
            title="Noise, the troublemaker"
            titleClassName="text-cream"
            className="[&_.eyebrow]:!text-cream/60 [&_p:last-child]:!text-cream/75"
            aside="The messy zigzag from the logo, come to life. Noise stands for bad data, bias, tricks and hackers. Mischievous, never scary, and always caught by the end."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <div className="panel relative min-h-[340px] overflow-hidden bg-mist sm:min-h-[420px]" style={{ boxShadow: '0 8px 0 #0F0D22', ['--noise-rim' as string]: '#1D1B3A', ['--ground' as string]: '#E6E2EA' }}>
                <div className="absolute inset-x-[14%] bottom-0 top-[12%] bg-white" style={{ borderRadius: '999px 999px 0 0' }} />
                <Stage3D className="absolute inset-0" fallback={<Noise mood="sneaky" size={220} />}>
                  {(active) => <CharacterScene who="noise" active={active} ground="#E6E2EA" rim="#1D1B3A" />}
                </Stage3D>
                <span className="absolute left-5 top-5 tag tag-orange">Move your pointer: Noise is watching</span>
              </div>
            </Reveal>
            <div className="grid content-start gap-5">
              <Reveal>
                <div className="rounded-[20px] bg-[#27244B] p-6 [&_dd]:text-cream [&_dl]:border-white/10 [&_dl]:divide-white/10" style={{ boxShadow: '0 6px 0 #0F0D22' }}>
                  <SheetRows rows={[['Is', noise.is], ['Says', noise.says], ['Look', noise.look]]} />
                </div>
              </Reveal>
              <Stagger className="grid grid-cols-4 gap-3" gap={0.06}>
                {NOISE_MOODS.map((m) => (
                  <motion.div key={m.mood} variants={staggerItem} className="flex flex-col items-center justify-end rounded-[16px] bg-white p-2 pb-3 pt-4 text-night" style={{ boxShadow: '0 5px 0 #0F0D22', ['--noise-rim' as string]: '#1D1B3A', ['--ground' as string]: '#E6E2EA' }}>
                    <Noise mood={m.mood} size={84} />
                    <span className="mt-1 text-center text-xs font-extrabold sm:text-sm">{m.label}</span>
                  </motion.div>
                ))}
              </Stagger>
            </div>
          </div>
          <Stagger className="mt-6 grid gap-5 sm:grid-cols-2" gap={0.06}>
            {[
              ['Season 3', 'Feeds Tuni bad or too little data, and Tuni learns the wrong thing.'],
              ['Season 6', 'Deepfakes, voice clones and hidden instructions. Noise tries; viewers learn to catch it.'],
              ['Rule', 'Noise never wins the episode. The student always spots the trick.'],
              ['Tone', 'Sly and a bit smug, like a con artist. Never a monster, never scary.'],
            ].map(([k, v]) => (
              <motion.div key={k} variants={staggerItem} className="rounded-[20px] bg-[#27244B] p-5 font-semibold" style={{ boxShadow: '0 5px 0 #0F0D22' }}>
                <span className="font-extrabold text-orange">{k}:</span> {v}
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Students */}
      <section className="container-ft pt-24 sm:pt-32" id="students">
        <SectionHeading
          eyebrow="07C · Character sheet"
          title="Aarav and Meera, the students"
          aside="They stand in for the viewer: one rushes in to try things, the other asks the hard question."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {[aarav, meera].map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.08}>
              <article className="card h-full p-6 sm:p-8">
                <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
                  <div className="mx-auto grid h-[210px] w-[150px] place-items-end rounded-[20px] pb-2" style={{ background: idx === 0 ? '#FFE3D1' : '#D6EEFC' }}>
                    <img src={p.image} alt={`${p.name}, ${p.role}`} className="mx-auto h-[190px] w-auto" loading="lazy" />
                  </div>
                  <div>
                    <h3 className="text-h2">{p.name}</h3>
                    <span className="tag tag-soft mt-2">{p.role}</span>
                    <div className="mt-4">
                      <SheetRows rows={[['Says', p.says], ['Look', p.look]]} />
                    </div>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-4 gap-2.5 rounded-[18px] bg-surface-2 p-2.5">
                  {p.expressions?.map((ex) => (
                    <figure key={ex.label} className="group flex flex-col items-center rounded-[14px] bg-white px-1 pb-2 pt-3">
                      <img src={ex.image} alt={`${p.name} looking ${ex.label.toLowerCase()}`} className="h-[96px] w-auto transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-translate-y-1 sm:h-[120px]" loading="lazy" />
                      <figcaption className="mt-1.5 text-center text-xs font-extrabold text-night sm:text-sm">{ex.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

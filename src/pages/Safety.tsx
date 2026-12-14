import { motion } from 'framer-motion'
import { lazy } from 'react'
import { Link } from 'react-router-dom'
import { Noise } from '../components/characters/Noise'
import { EpisodeCard } from '../components/ui/EpisodeCard'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Reveal, Stagger, staggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { episodeByNumber } from '../data/episodes'
import { usePageTitle } from '../lib/usePageTitle'
import { Stage3D } from '../three/Stage3D'
import { useTheme } from '../theme/ThemeProvider'

const CharacterScene = lazy(() => import('../three/CharacterScene'))

const TRICKS = [
  {
    t: 'Deepfakes',
    trick: 'Photos and videos made or changed by AI to look real.',
    spot: 'Zoom in on hands, ears, teeth, text and backgrounds. Ask: where did this come from?',
    beat: 'Pause before you share. If a picture makes you feel a big emotion fast, check it first.',
    ep: 43,
  },
  {
    t: 'Voice clones',
    trick: 'AI can copy a voice from a few seconds of someone talking.',
    spot: 'Urgent calls asking for money, codes or secrets, even in a voice you know.',
    beat: 'Agree on a family safe word. Hang up and call back on the number you have saved.',
    ep: 44,
  },
  {
    t: 'Made-up facts',
    trick: 'Chatbots sometimes invent facts, quotes and books that do not exist.',
    spot: 'Very specific details with no source, said with total confidence.',
    beat: 'Check anything important in a book or on a trusted website.',
    ep: 34,
  },
  {
    t: 'Hidden instructions',
    trick: 'Text hidden in a web page or file that tries to make an AI do something you did not ask.',
    spot: 'An AI tool suddenly asking for passwords or doing something odd after reading a page.',
    beat: 'Never give an AI tool your passwords. Stop and tell an adult if it acts strangely.',
  },
  {
    t: 'Oversharing',
    trick: 'Things you type into a chatbot may be stored and used to train it.',
    spot: 'Any app asking for your name, school, photos or location.',
    beat: 'Keep personal details out of chats. Use a nickname, never your address.',
  },
]

export default function Safety() {
  usePageTitle('AI safety', 'Deepfakes, voice clones, made-up facts and more: how kids can spot AI tricks and stay safe.')
  const { theme } = useTheme()
  const dark = theme === 'dark'
  const related = [43, 44, 34].map((n) => episodeByNumber(n)!).filter(Boolean)
  return (
    <>
      <PageHero
        tone="night"
        eyebrow={<HeroEyebrow light>Season 6 · AI &amp; Us</HeroEyebrow>}
        title={
          <>
            Noise never wins. <span className="text-orange">You spot the trick.</span>
          </>
        }
        intro="Noise stands for bad data, tricks and hackers. Here is how to catch every one of its moves, explained simply, with one thing to do for each."
        visual={
          <div className="relative mx-auto aspect-square w-full max-w-[400px]" style={{ ['--noise-rim' as string]: '#1D1B3A', ['--ground' as string]: '#E9DCCD' }}>
            <div className="absolute inset-x-[10%] bottom-0 top-[8%] bg-cream" style={{ borderRadius: '999px 999px 0 0', boxShadow: '0 8px 0 #0F0D22' }} />
            <Stage3D className="absolute inset-0" fallback={<Noise mood="caught" size={220} />}>
              {(active) => <CharacterScene who="noise" active={active} caught ground="#E9DCCD" rim="#1D1B3A" />}
            </Stage3D>
            <motion.span
              className="absolute right-[6%] top-[14%] rounded-xl bg-orange px-3 py-1.5 font-display text-lg font-bold text-night"
              style={{ boxShadow: '0 4px 0 #D9530A' }}
              initial={{ scale: 0, rotate: -12 }}
              animate={{ scale: 1, rotate: 6 }}
              transition={{ delay: 0.8, type: 'spring', stiffness: 300, damping: 12 }}
            >
              Caught!
            </motion.span>
          </div>
        }
      />

      <section className="container-ft pt-16 sm:pt-24">
        <SectionHeading eyebrow="Noise's tricks" title="Spot it. Beat it." aside="Mischievous, never scary. Every trick has a simple counter-move." />
        <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.07}>
          {TRICKS.map((t, i) => (
            <motion.article key={t.t} variants={staggerItem} className={`card lift flex flex-col p-6 sm:p-7 ${i === 0 ? 'lg:col-span-2' : ''}`}>
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-h3">{t.t}</h3>
                <div style={{ ['--ground' as string]: 'transparent', ['--noise-rim' as string]: dark ? '#57529A' : '#1D1B3A' }}>
                  <Noise mood={i % 2 ? 'smug' : 'sneaky'} size={56} ground={false} />
                </div>
              </div>
              <p className="mt-2 font-semibold text-ink-muted">{t.trick}</p>
              <div className="mt-5 grid gap-3">
                <div className="rounded-[14px] bg-surface-2 p-4">
                  <p className="label-accent">Spot it</p>
                  <p className="mt-1 font-semibold">{t.spot}</p>
                </div>
                <div className="rounded-[14px] p-4 text-night" style={{ background: '#D3F5E7' }}>
                  <p className="text-[0.8125rem] font-extrabold uppercase tracking-[0.08em] text-[#137a50]">Beat it</p>
                  <p className="mt-1 font-semibold">{t.beat}</p>
                </div>
              </div>
              {t.ep && (
                <Link to={`/episodes/${t.ep}`} className="mt-5 self-start text-sm font-extrabold text-accent-text underline decoration-2 underline-offset-4 hover:no-underline">
                  Watch Ep {t.ep} →
                </Link>
              )}
            </motion.article>
          ))}
        </Stagger>
      </section>

      <section className="container-ft pt-24 sm:pt-32">
        <Reveal>
          <div className="panel grid items-center gap-8 bg-orange p-6 text-night sm:p-10 md:grid-cols-[1fr_auto] lg:p-14" style={{ boxShadow: '0 8px 0 #D9530A' }}>
            <div>
              <span className="tag !bg-night !text-white ![box-shadow:0_3px_0_#0F0D22]">Do this today</span>
              <h2 className="mt-5 text-h2 text-white text-raised">Make a family safe word</h2>
              <p className="mt-4 max-w-xl font-bold">Pick a word only your family knows. If anyone calls asking for help or money, even in a voice you recognise, ask for the word. No word, no deal: hang up and call back.</p>
              <Link to="/episodes/44" className="btn btn-night mt-7">
                Watch Ep 44: Fake call
              </Link>
            </div>
            <div className="mx-auto grid size-40 place-items-center rounded-[28px] bg-white font-display text-3xl font-bold text-night sm:size-48" style={{ boxShadow: '0 8px 0 #D9530A' }} aria-hidden>
              <span className="text-center leading-tight">
                <span className="block text-sm font-extrabold uppercase tracking-[0.12em] text-night/60">Safe word</span>
                ••••••
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-ft pt-24 sm:pt-32">
        <SectionHeading eyebrow="Watch next" title="Episodes that train your eye" />
        <Stagger className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((e, i) => (
            <motion.div key={e.ep} variants={staggerItem} className={i === 2 ? 'sm:max-lg:hidden' : ''}>
              <EpisodeCard episode={e} />
            </motion.div>
          ))}
        </Stagger>
      </section>
    </>
  )
}

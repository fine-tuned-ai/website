import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { hasLink, site } from '../../config'
import { episodePath, latestEpisode } from '../../episodes'
import { Stage3D } from '../../three/Stage3D'
import { useTheme } from '../../theme/theme'
import { Tuni } from '../brand/Tuni'
import { Flask, Play, YouTube } from '../ui/icons'

const HeroScene = lazy(() => import('../../three/HeroScene'))

const word = {
  hidden: { opacity: 0, y: 44, rotate: 5 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring' as const, stiffness: 160, damping: 15 } },
}

/**
 * The home hero: "Tune your mind to AI." beside 3D Tuni, who tunes from noisy to smooth.
 * Orange in light mode, Night in dark; Tuni always stands on a light arch so the ink lines read.
 */
export function Hero() {
  const { theme } = useTheme()
  const dark = theme === 'dark'
  const reduce = useReducedMotion()
  const latest = latestEpisode()

  // Tuning progress 0..1, shared with the 3D scene through a ref. The % text and bar are written
  // straight to the DOM, so the hero (and the 3D tree inside it) re-renders only when the stage changes.
  const tuneRef = useRef(0)
  const tune = useMotionValue(0)
  const pctText = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<0 | 1 | 2>(0)
  useMotionValueEvent(tune, 'change', (v) => {
    tuneRef.current = v
    const pct = Math.round(v * 100)
    if (pctText.current) pctText.current.textContent = `${pct}% tuned`
    if (fill.current) fill.current.style.width = `${pct}%`
    bar.current?.setAttribute('aria-valuenow', String(pct))
    const next = pct >= 93 ? 2 : pct >= 40 ? 1 : 0
    setStage((s) => (s === next ? s : next))
  })

  const runTuning = useCallback(
    (delay = 0.9) => {
      tune.set(0)
      return animate(tune, 1, { duration: reduce ? 0.01 : 4.2, delay: reduce ? 0 : delay, ease: [0.45, 0, 0.2, 1] })
    },
    [tune, reduce],
  )
  const running = useRef<ReturnType<typeof animate> | null>(null)
  useEffect(() => {
    running.current = runTuning()
    return () => running.current?.stop()
  }, [runTuning])
  const again = () => {
    running.current?.stop()
    running.current = runTuning(0.15)
  }

  const status = (['Untrained', 'Learning…', 'Got it!'] as const)[stage]
  const mood = (['confused', 'learning', 'proud'] as const)[stage]
  const released = latest ? latest.youtubeId.trim().length > 0 : false
  const channel = hasLink(site.links.youtube) ? site.links.youtube : ''

  return (
    <section className="hero relative overflow-hidden bg-orange text-night dark:bg-night dark:text-cream">
      {/* a big faint wave behind everything: the brand's signature, noisy to tuned */}
      <svg className="pointer-events-none absolute -bottom-6 left-0 h-[46%] w-full text-orange-depth/55 dark:text-white/[0.05]" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden>
        <path d="M-20 190 L40 120 L90 230 L140 110 L190 220 L240 140 C420 -40 600 -10 760 170 S1180 330 1460 90" fill="none" stroke="currentColor" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div className="container-ft relative grid items-center gap-4 pb-16 pt-[calc(66px+2.25rem)] sm:pt-[calc(78px+3rem)] md:pb-20 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:pb-24">
        {/* Words */}
        <div className="relative z-10 max-lg:text-center">
          <motion.h1
            className="hero-title font-display font-bold"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } } }}
          >
            <span className="sr-only">Tune your mind to AI.</span>
            <span aria-hidden className="block">
              {['Tune', 'your'].map((w) => (
                <motion.span key={w} variants={word} className="mr-[0.2em] inline-block text-white text-raised dark:text-cream dark:[text-shadow:0_0.06em_0_#0E0D22]">
                  {w}
                </motion.span>
              ))}
            </span>
            <span aria-hidden className="block">
              {['mind', 'to', 'AI.'].map((w) => (
                <motion.span key={w} variants={word} className="mr-[0.2em] inline-block text-night last:mr-0 dark:text-orange">
                  {w}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-5 max-w-[30rem] text-[1.15rem] font-bold leading-snug sm:text-[1.3rem] lg:mx-0 dark:text-cream/85"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Short animated stories that each teach you one AI idea. Then you try it yourself.
          </motion.p>

          {latest && (
            <motion.div
              className="mt-8 flex flex-wrap gap-3 max-lg:justify-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              {released ? (
                <>
                  <Link to={`${episodePath(latest)}#the-episode`} className="btn btn-night btn-lg dark:![--btn-bg:var(--color-orange)] dark:![--btn-depth:var(--color-orange-depth)]">
                    <Play size={18} /> Watch Episode {latest.number}
                  </Link>
                  <Link to={`${episodePath(latest)}#activity`} className="btn btn-white btn-lg dark:![--btn-bg:var(--color-cream)] dark:![--btn-depth:#CDBBA8]">
                    <Flask size={20} /> Try the activity
                  </Link>
                </>
              ) : (
                <>
                  <Link to={`${episodePath(latest)}#activity`} className="btn btn-night btn-lg dark:![--btn-bg:var(--color-orange)] dark:![--btn-depth:var(--color-orange-depth)]">
                    <Flask size={20} /> Try the activity
                  </Link>
                  {channel && (
                    <a href={channel} target="_blank" rel="noreferrer" className="btn btn-white btn-lg dark:![--btn-bg:var(--color-cream)] dark:![--btn-depth:#CDBBA8]">
                      <YouTube size={20} /> Our YouTube channel
                    </a>
                  )}
                </>
              )}
            </motion.div>
          )}
        </div>

        {/* 3D stage */}
        <div className="relative mx-auto aspect-square w-full max-w-[min(500px,62svh)] lg:max-w-[600px]">
          {/* the arch: a light stage for Tuni in both modes */}
          <motion.div
            className="absolute bottom-[5%] left-1/2 h-[72%] w-[66%] -translate-x-1/2"
            style={{
              borderRadius: '999px 999px 36px 36px',
              background: dark ? '#E9E6F7' : '#FF9A5C',
              boxShadow: dark ? '0 10px 0 #0E0D22' : '0 10px 0 #D9530A',
              originY: 1,
            }}
            initial={{ scaleY: 0.2, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.15 }}
          />
          <Stage3D
            className="absolute inset-0"
            fallback={
              <div className="absolute bottom-[9%] left-1/2 w-[46%] -translate-x-1/2">
                <Tuni mood={mood} size={260} className="!w-full" />
              </div>
            }
          >
            {(active) => <HeroScene tune={tuneRef} dark={dark} active={active} />}
          </Stage3D>

          {/* tuning status */}
          <motion.div
            className="absolute bottom-[-3%] left-1/2 z-10 flex w-[min(94%,350px)] -translate-x-1/2 items-center gap-3 rounded-[18px] border-2 border-night bg-white px-3.5 py-2.5 text-night"
            style={{ boxShadow: '0 5px 0 #1D1B3A' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2 text-[0.92rem] font-extrabold">
                <span>Tuni: {status}</span>
                <span ref={pctText} className="tabular-nums text-night/70">
                  0% tuned
                </span>
              </div>
              <div
                ref={bar}
                className="mt-1.5 h-3 overflow-hidden rounded-full bg-mist"
                role="progressbar"
                aria-valuenow={0}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="How tuned Tuni is"
              >
                <div ref={fill} className="h-full rounded-full bg-orange" style={{ width: '0%' }} />
              </div>
            </div>
            <button
              type="button"
              onClick={again}
              className="min-h-11 shrink-0 rounded-xl bg-night px-3 text-[0.85rem] font-extrabold text-white transition-transform active:translate-y-[2px]"
              style={{ boxShadow: '0 3px 0 #0E0D22' }}
            >
              Tune again
            </button>
          </motion.div>
        </div>
      </div>
      {/* solid depth edge */}
      <div className="h-2 bg-orange-depth dark:bg-night-depth" aria-hidden />
    </section>
  )
}

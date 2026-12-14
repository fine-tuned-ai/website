import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { latestEpisodes } from '../../data/episodes'
import { Stage3D } from '../../three/Stage3D'
import { useTheme } from '../../theme/ThemeProvider'
import { Tuni } from '../characters/Tuni'
import { Flask, Play } from '../ui/icons'

const HeroScene = lazy(() => import('../../three/HeroScene'))

const word = {
  hidden: { opacity: 0, y: 40, rotate: 4 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring' as const, stiffness: 160, damping: 16 } },
}

export function Hero() {
  const { theme } = useTheme()
  const dark = theme === 'dark'
  const reduce = useReducedMotion()
  const latest = latestEpisodes(1)[0]

  // Tuning progress 0..1, shared with the 3D scene through a ref (no re-render per frame).
  const tuneRef = useRef(0)
  const tune = useMotionValue(0)
  const [pct, setPct] = useState(0)
  useMotionValueEvent(tune, 'change', (v) => {
    tuneRef.current = v
    setPct(Math.round(v * 100))
  })

  const runTuning = useCallback(
    (from = 0) => {
      tune.set(from)
      return animate(tune, 1, { duration: reduce ? 0.01 : 4.2, delay: reduce ? 0 : 0.9, ease: [0.45, 0, 0.2, 1] })
    },
    [tune, reduce],
  )
  useEffect(() => {
    const c = runTuning(0)
    return () => c.stop()
  }, [runTuning])

  const status = pct >= 93 ? 'Got it!' : pct >= 45 ? 'Learning…' : 'Untrained'

  return (
    <section className="relative overflow-hidden bg-orange pb-14 pt-[calc(64px+2.5rem)] text-night sm:pt-[calc(70px+3.5rem)] lg:pb-20 dark:bg-night dark:text-cream">
      <div className="container-ft grid items-center gap-8 md:grid-cols-[1.05fr_1fr] md:gap-6 lg:gap-10">
        {/* Copy */}
        <div className="relative z-10 max-md:text-center">
          <motion.p
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-night px-3.5 py-1.5 text-sm font-extrabold text-white dark:bg-orange dark:text-night"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="size-2 rounded-full bg-orange dark:bg-night" aria-hidden />A new AI experiment every Saturday
          </motion.p>

          <motion.h1 className="text-display" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } }}>
            <span className="block">
              {['Learn', 'AI'].map((w) => (
                <motion.span key={w} variants={word} className="mr-[0.22em] inline-block text-white text-raised dark:text-cream dark:[text-shadow:0_0.06em_0_#0F0D22]">
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="block">
              {['by', 'doing.'].map((w) => (
                <motion.span key={w} variants={word} className="mr-[0.22em] inline-block text-night dark:text-orange">
                  {w}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-[34rem] text-[1.125rem] font-bold leading-relaxed sm:text-[1.2rem] md:mx-0 dark:text-cream/85"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            For curious students in Class 5–10, and the parents and teachers who guide them. Every video gives you one experiment you can try at home.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3 max-md:justify-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Link to={`/episodes/${latest.ep}`} className="btn btn-night btn-lg dark:!bg-orange dark:!text-night dark:![--btn-depth:#D9530A]">
              <Play size={18} /> Watch Ep {latest.ep}
            </Link>
            <Link to="/try-it" className="btn btn-white btn-lg dark:![--btn-depth:#0F0D22]">
              <Flask size={20} /> Try it at home
            </Link>
          </motion.div>

          <motion.div className="mt-7 flex flex-wrap gap-2 max-md:justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            <span className="tag tag-white">For Class 5–10</span>
            <span className="tag !bg-night !text-white ![box-shadow:0_3px_0_#0F0D22] dark:!bg-cream dark:!text-night dark:![box-shadow:0_3px_0_#CDBBA8]">No coding needed</span>
          </motion.div>
        </div>

        {/* 3D stage */}
        <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[560px] md:max-w-none landscape:max-md:max-h-[78svh] landscape:max-md:w-auto">
          {/* the arch: our photo frame, here holding Tuni */}
          <motion.div
            className="absolute bottom-[4%] left-1/2 h-[72%] w-[64%] -translate-x-1/2"
            style={{ borderRadius: '999px 999px 32px 32px', background: dark ? '#E9E6F7' : '#FF9A5C', boxShadow: dark ? '0 8px 0 #0F0D22' : '0 8px 0 #D9530A' }}
            initial={{ scaleY: 0.2, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.2 }}
          />
          <Stage3D
            className="absolute inset-0"
            fallback={
              <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2" style={{ ['--ground' as string]: dark ? '#D2CDE6' : '#E8743A' }}>
                <Tuni mood={pct >= 93 ? 'got-it' : 'happy'} tune={pct / 100} size={240} />
              </div>
            }
          >
            {(active) => <HeroScene tune={tuneRef} dark={dark} active={active} />}
          </Stage3D>

          {/* tuning status chip */}
          <motion.div
            className="absolute bottom-[-2%] left-1/2 z-10 flex w-[min(92%,330px)] -translate-x-1/2 items-center gap-3 rounded-2xl bg-white px-3.5 py-2.5 text-night"
            style={{ boxShadow: '0 5px 0 #1D1B3A' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2 text-sm font-extrabold">
                <span>Tuni: {status}</span>
                <span className="tabular-nums text-night/70">{pct}% tuned</span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="How tuned Tuni is">
                <div className="h-full rounded-full bg-orange transition-[width] duration-100" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => runTuning(0)}
              className="shrink-0 rounded-xl bg-night px-3 py-2 text-xs font-extrabold text-white transition-transform active:translate-y-[2px]"
              style={{ boxShadow: '0 3px 0 #0F0D22' }}
            >
              Tune again
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

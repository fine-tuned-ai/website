import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Tuni } from '../components/brand/Tuni'
import { ArrowRight } from '../components/ui/icons'
import { TuneWave } from '../components/ui/TuneWave'
import { usePageTitle } from '../lib/usePageTitle'

const spring = { type: 'spring' as const, stiffness: 160, damping: 12 }

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="container-ft flex min-h-[86vh] flex-col items-center justify-center pb-12 pt-[calc(64px+2.5rem)] text-center sm:pt-[calc(70px+3rem)]">
      {/* 4 · Tuni (confused) as the 0 · 4 */}
      <div className="flex items-center justify-center gap-1 sm:gap-4" aria-hidden>
        <motion.span className="font-display text-[clamp(7rem,4rem+16vw,15rem)] font-bold leading-none text-orange text-raised" initial={{ y: -40, opacity: 0, rotate: -12 }} animate={{ y: 0, opacity: 1, rotate: -6 }} transition={{ ...spring, delay: 0.05 }}>
          4
        </motion.span>
        <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...spring, delay: 0.2 }} whileHover={{ rotate: [0, -8, 8, -4, 0] }}>
          <div className="bob">
            <span className="grid size-[124px] place-items-center rounded-full border-[10px] border-orange bg-orange-soft shadow-[0_8px_0_var(--color-orange-depth)] sm:size-[210px] sm:border-[16px] dark:bg-cream">
              <Tuni mood="confused" size={150} className="w-[78px]! sm:w-[130px]!" />
            </span>
          </div>
        </motion.div>
        <motion.span className="font-display text-[clamp(7rem,4rem+16vw,15rem)] font-bold leading-none text-orange text-raised" initial={{ y: -40, opacity: 0, rotate: 12 }} animate={{ y: 0, opacity: 1, rotate: 6 }} transition={{ ...spring, delay: 0.12 }}>
          4
        </motion.span>
      </div>

      {/* a wave that never quite tunes: the page is lost */}
      <TuneWave mess={1} width={420} height={90} strokeWidth={9} stroke="var(--color-ink-muted)" dotInk="var(--color-bg)" className="nf-wiggle opacity-50 -mt-2 w-56 sm:w-72" />

      <h1 className="mt-6 text-h1">This page got lost.</h1>
      <p className="mt-3 max-w-md text-[1.15rem] font-semibold text-ink-muted">Tuni looked everywhere. Let's get you back on track.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-lg">
          Take me home
        </Link>
        <Link to="/activities" className="btn btn-outline btn-lg">
          Try an activity <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  )
}

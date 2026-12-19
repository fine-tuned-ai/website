import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { TuneWave } from './TuneWave'

/**
 * Inner-page header: a full-bleed orange band (the same in light and dark mode) with the brand wave tuning itself
 * in the background and the visual (usually Tuni) standing on the band's solid bottom edge.
 * The big title is white (fine on orange at this size, bold); everything smaller is Night.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  visual,
  children,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  intro?: ReactNode
  /** shown beside the text on wide screens and under it, smaller, on phones; size it responsively yourself */
  visual?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b-[10px] border-orange-depth bg-orange pt-[calc(64px+2.5rem)] text-night sm:pt-[calc(70px+3.5rem)]">
      <TuneWave
        loop
        duration={2.4}
        stroke="var(--color-orange-depth)"
        dotInk="var(--color-orange)"
        strokeWidth={18}
        width={900}
        height={260}
        className="pointer-events-none absolute -right-24 bottom-6 w-[150%] max-w-none opacity-70 sm:-right-10 sm:w-[70%] lg:w-[58%]"
      />
      <div className={`container-ft relative grid items-end gap-6 ${visual ? 'md:grid-cols-[1.5fr_1fr] md:gap-10' : ''}`}>
        <div className={`relative z-10 ${visual ? 'pb-2 md:pb-16' : 'pb-12 sm:pb-16'}`}>
          {eyebrow && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
              {eyebrow}
            </motion.div>
          )}
          <motion.h1
            className="text-display text-white text-raised"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 18, delay: 0.05 }}
          >
            {title}
          </motion.h1>
          {intro && (
            <motion.p
              className="mt-5 max-w-xl text-[1.15rem] font-bold leading-snug sm:text-[1.3rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              {intro}
            </motion.p>
          )}
          {children && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-7">
              {children}
            </motion.div>
          )}
        </div>
        {visual && (
          <motion.div
            className="relative z-10 -mt-2 flex justify-end md:mt-0 md:justify-center"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.2 }}
          >
            {/* stands on the band's bottom edge */}
            <div className="translate-y-[6px]">{visual}</div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

/** The small pill above a page title (on the orange band). */
export function HeroEyebrow({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full bg-night px-3.5 py-1.5 text-sm font-extrabold text-white">{children}</span>
}

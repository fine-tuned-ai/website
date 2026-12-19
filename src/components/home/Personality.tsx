import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Reveal } from '../ui/Reveal'
import { Check, Hand, Sparkle } from '../ui/icons'

type Trait = { yes: string; no: string; bg: string; depth: string; ink: string; icon: ReactNode; tilt: number }

const TRAITS: Trait[] = [
  {
    yes: 'Curious',
    no: 'show-off',
    bg: '#2AA8F2',
    depth: '#1A86C4',
    ink: '#1D1B3A',
    tilt: -2,
    icon: <span className="font-display text-[1.9rem] font-bold leading-none">?</span>,
  },
  { yes: 'Playful', no: 'childish', bg: '#FFC83D', depth: '#E0A410', ink: '#1D1B3A', tilt: 1.5, icon: <Sparkle size={26} /> },
  { yes: 'Honest', no: 'hype', bg: '#7B5CFF', depth: '#5B3FDB', ink: '#FFFFFF', tilt: -1, icon: <Check size={26} /> },
  { yes: 'Hands-on', no: 'lecture-y', bg: '#FF6B1A', depth: '#D9530A', ink: '#1D1B3A', tilt: 2, icon: <Hand size={26} /> },
]

/** The brand personality, "this, not that", as four playful tiles. */
export function Personality() {
  return (
    <section aria-labelledby="vibe-heading" className="container-ft py-20 sm:py-28">
      <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
        <Reveal>
          <p className="label-accent">What we're like</p>
          <h2 id="vibe-heading" className="mt-3 max-w-2xl text-h1">
            Like a smart older sibling.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-xs font-hand text-[1.35rem] leading-snug text-ink-muted md:text-right">shows you something cool, then lets you try it.</p>
        </Reveal>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {TRAITS.map((t, i) => (
          <Reveal as="li" key={t.yes} delay={i * 0.07}>
            <motion.div
              className="trait relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[28px] p-4 sm:aspect-square sm:p-6"
              style={{ background: t.bg, color: t.ink, boxShadow: `0 8px 0 ${t.depth}`, rotate: t.tilt }}
              whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
              whileTap={{ rotate: 0, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-white/90 text-night" aria-hidden>
                {t.icon}
              </span>
              <div>
                <p className="font-display text-[clamp(1.75rem,6.5vw,2.6rem)] font-bold leading-none">{t.yes}</p>
                <p className="mt-2 font-hand text-[clamp(1.1rem,3.6vw,1.35rem)] font-bold leading-none opacity-80">
                  not <span className="strike relative inline-block">{t.no}</span>
                </p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Tone = 'orange' | 'night' | 'plain'

/**
 * Inner-page header. Orange leads (light), Night grounds it (dark); "plain" sits on the page colour.
 * Pass `color` to use a season colour instead.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  visual,
  tone = 'orange',
  color,
  depth,
  ink,
  children,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  intro?: ReactNode
  visual?: ReactNode
  tone?: Tone
  color?: string
  depth?: string
  ink?: string
  children?: ReactNode
}) {
  const custom = !!color
  const toneClass = custom
    ? ''
    : tone === 'orange'
      ? 'bg-orange text-night dark:bg-night dark:text-cream'
      : tone === 'night'
        ? 'bg-night text-cream dark:bg-night-depth'
        : 'bg-bg text-ink'
  const lightInk = custom ? ink === '#FFFFFF' : tone === 'night'
  const titleClass = custom
    ? lightInk
      ? 'text-white text-raised-night'
      : 'text-night'
    : tone === 'orange'
      ? 'text-white text-raised dark:text-cream dark:[text-shadow:0_0.06em_0_#0F0D22]'
      : tone === 'night'
        ? 'text-cream'
        : 'text-ink'
  return (
    <section
      className={`relative overflow-hidden pb-14 pt-[calc(64px+3rem)] sm:pb-20 sm:pt-[calc(70px+4.5rem)] ${toneClass}`}
      style={custom ? { background: color, color: ink, boxShadow: depth ? `inset 0 -10px 0 ${depth}` : undefined } : undefined}
    >
      <div className={`container-ft relative grid items-center gap-10 ${visual ? 'md:grid-cols-[1.2fr_1fr]' : ''}`}>
        <div className="relative z-10">
          {eyebrow && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
              {eyebrow}
            </motion.div>
          )}
          <motion.h1
            className={`text-h1 !text-[clamp(2.5rem,1.6rem+3.6vw,4.25rem)] ${titleClass}`}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 18, delay: 0.05 }}
          >
            {title}
          </motion.h1>
          {intro && (
            <motion.p
              className={`mt-5 max-w-2xl text-[1.1rem] font-bold leading-relaxed sm:text-[1.2rem] ${custom ? (lightInk ? 'text-white/90' : 'text-night/85') : tone === 'plain' ? 'text-ink-muted' : tone === 'night' ? 'text-cream/80' : 'text-night/85 dark:text-cream/80'}`}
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
            className="relative"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.15 }}
          >
            {visual}
          </motion.div>
        )}
      </div>
    </section>
  )
}

/** Small numbered eyebrow pill for page heroes. */
export function HeroEyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-extrabold ${light ? 'bg-white text-night' : 'bg-night text-white dark:bg-orange dark:text-night'}`}
    >
      {children}
    </span>
  )
}

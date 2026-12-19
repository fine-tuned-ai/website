import { motion, useReducedMotion } from 'framer-motion'

/** The logo's wave (brand-kit/02-logo/svg/finetuned-mark.svg): noisy on the left, tuned on the right. */
const WAVE = 'M15 54 L20 43 L25 60 L30 45 L35 56 C43 27 54 27 62 49 S79 69 85 44'

/** The wave as a divider. Draws itself in when it scrolls into view. */
export function WaveDivider({ color = '#FF6B1A', width = 160, className = '' }: { color?: string; width?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="8 22 88 46" width={width} height={(width * 46) / 88} className={className} aria-hidden>
      <motion.path
        d={WAVE}
        fill="none"
        stroke={color}
        strokeWidth={8.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.g
        initial={reduce ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.95, type: 'spring', stiffness: 380, damping: 14 }}
        style={{ originX: '85px', originY: '44px' }}
      >
        <circle cx="85" cy="44" r="8" fill={color} />
        <circle cx="85" cy="44" r="4.6" fill="#1D1B3A" fillOpacity={0.85} />
      </motion.g>
    </svg>
  )
}

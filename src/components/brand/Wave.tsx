import { motion, useReducedMotion } from 'framer-motion'
import { MARK_WAVE } from './Logo'

/**
 * The wave as a divider: marks "the answer". Draws itself in when it scrolls into view.
 * Uses the exact logo wave so it always reads as the brand.
 */
export function WaveDivider({
  color = '#FF6B1A',
  dot = '#1D1B3A',
  width = 220,
  className = '',
  stroke = 7.6,
}: {
  color?: string
  dot?: string
  width?: number
  className?: string
  stroke?: number
}) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="12 26 80 38" width={width} height={(width * 38) / 80} className={className} aria-hidden>
      <motion.path
        d={MARK_WAVE}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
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
        style={{ originX: '82.4px', originY: '40.8px' }}
      >
        <circle cx="82.4" cy="40.8" r={stroke} fill={color} />
        <circle cx="82.4" cy="40.8" r={stroke * 0.55} fill={dot} />
      </motion.g>
    </svg>
  )
}

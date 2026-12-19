import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export type StampTone = 'night' | 'orange' | 'right' | 'wrong'
const TONES: Record<StampTone, string> = {
  night: 'text-[var(--ak-stamp-night)]',
  orange: 'text-[var(--ak-stamp-orange)]',
  right: 'text-verdict-right',
  wrong: 'text-verdict-wrong',
}

type StampProps = {
  children: ReactNode
  /** night and orange for labels; right/wrong only for verdicts */
  tone?: StampTone
  /** tilt in degrees */
  rotate?: number
  size?: 'sm' | 'md' | 'lg'
  /** thump in when it appears (default true) */
  thump?: boolean
  /** seconds to wait before thumping in */
  delay?: number
  className?: string
}

const SIZES = { sm: 'text-[0.85rem] px-2 py-0.5 border-[2.5px]', md: 'text-[1.15rem] px-3 py-1 border-[3px]', lg: 'text-[1.6rem] px-4 py-1.5 border-[4px]' }

/** A rubber-stamp label ("JUNK", "NOT JUNK", "CHECKED") that thumps down onto whatever it sits on. Reads in light and dark. */
export function Stamp({ children, tone = 'night', rotate = -8, size = 'md', thump = true, delay = 0, className = '' }: StampProps) {
  return (
    <motion.span
      initial={thump ? { scale: 2.4, opacity: 0, rotate: rotate - 14 } : false}
      animate={{ scale: 1, opacity: 1, rotate }}
      transition={{ type: 'spring', stiffness: 640, damping: 22, mass: 0.8, delay }}
      className={`inline-block select-none rounded-[10px] border-current bg-[var(--ak-stamp-bg)] font-display font-bold tracking-[0.06em] whitespace-nowrap uppercase ${SIZES[size]} ${TONES[tone]} ${className}`}
    >
      <span className="block rounded-[5px] px-0.5 leading-tight outline-[1.5px] outline-offset-[2px] outline-current/40 outline-dashed">{children}</span>
    </motion.span>
  )
}

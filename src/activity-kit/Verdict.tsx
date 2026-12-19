import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { IconCheck, IconCross } from './icons'

type VerdictProps = {
  correct: boolean
  /** defaults to "Right" / "Not this time" */
  children?: ReactNode
  /** seconds before it flips in */
  delay?: number
  size?: 'sm' | 'md'
  className?: string
}

/** A right/wrong badge that flips in. The only place green and pink are used. Soft pill, readable on light and dark. */
export function Verdict({ correct, children, delay = 0, size = 'md', className = '' }: VerdictProps) {
  return (
    <motion.span
      initial={{ rotateX: 90, opacity: 0 }}
      animate={{ rotateX: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22, delay }}
      className={[
        'inline-flex items-center gap-1.5 rounded-full font-extrabold whitespace-nowrap',
        size === 'sm' ? 'py-0.5 pr-2.5 pl-1 text-[0.85rem]' : 'py-1 pr-3.5 pl-1.5 text-[0.98rem]',
        correct ? 'bg-verdict-right-soft text-[#106a46]' : 'bg-verdict-wrong-soft text-[#b3203f]',
        className,
      ].join(' ')}
    >
      <span className={`grid shrink-0 place-items-center rounded-full text-white ${size === 'sm' ? 'size-5' : 'size-6'} ${correct ? 'bg-verdict-right' : 'bg-verdict-wrong'}`}>
        {correct ? <IconCheck size={size === 'sm' ? 12 : 14} /> : <IconCross size={size === 'sm' ? 11 : 13} />}
      </span>
      {children ?? (correct ? 'Right' : 'Not this time')}
    </motion.span>
  )
}

type FlipCardProps = {
  flipped: boolean
  front: ReactNode
  back: ReactNode
  /** seconds before flipping */
  delay?: number
  className?: string
}

/** A card that turns over to show its back (the answer). Sized to the taller face. */
export function FlipCard({ flipped, front, back, delay = 0, className = '' }: FlipCardProps) {
  const face = 'col-start-1 row-start-1 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]'
  return (
    <div className={`[perspective:1200px] ${className}`}>
      <motion.div
        className="grid h-full [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 170, damping: 20, delay: flipped ? delay : 0 }}
      >
        <div className={face} aria-hidden={flipped} inert={flipped}>
          {front}
        </div>
        <div className={`${face} [transform:rotateY(180deg)]`} aria-hidden={!flipped} inert={!flipped}>
          {back}
        </div>
      </motion.div>
    </div>
  )
}

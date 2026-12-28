import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { icons } from '../../activity-kit'
import { lineOf, type LineId } from './digits'

type Props = {
  rule: readonly LineId[]
  /** empty dashed places left to fill */
  slots?: number
  onRemove?: (id: LineId) => void
  /** while the machine is checking an envelope: did each line pass? Ticks land one after another. */
  results?: readonly boolean[]
  /** changes with each envelope, so the ticks land again */
  runKey?: string | number
  /** seconds between one line's tick and the next */
  beat?: number
  children?: ReactNode
}

/** The visitor's rule on one card: "It's a seven if it has..." */
export function RuleCard({ rule, slots = 0, onRemove, results, runKey, beat = 0.16, children }: Props) {
  return (
    <section aria-label="Your rule" className="rounded-[20px] border-2 border-[var(--ak-card-line)] bg-[var(--ak-card)] px-4 pt-3 pb-4 text-[var(--ak-card-ink)] shadow-[0_5px_0_var(--ak-card-depth)]">
      <h4 className="border-b-2 border-orange pb-2 font-display text-[1.2rem] leading-tight font-bold">It's a seven if it has:</h4>
      <ol className="mt-2 space-y-1.5">
        <AnimatePresence initial={false} mode="popLayout">
          {rule.map((id, i) => (
            <motion.li
              key={id}
              layout
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.12 } }}
              transition={{ type: 'spring', stiffness: 460, damping: 28 }}
              className="flex min-h-10 items-center gap-2 text-[1.05rem] leading-snug font-bold"
            >
              <span className="min-w-0 flex-1">{lineOf(id).text}</span>
              {results && (
                <motion.span
                  key={`${runKey}-${id}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 560, damping: 18, delay: 0.12 + i * beat }}
                  className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.85rem] font-extrabold ${results[i] ? 'bg-orange text-night' : 'bg-[var(--ak-junk)] text-[var(--ak-junk-ink)]'}`}
                >
                  {results[i] ? 'Yes' : 'No'}
                </motion.span>
              )}
              {onRemove && (
                <button
                  type="button"
                  onClick={() => onRemove(id)}
                  aria-label={`Take off: ${lineOf(id).text}`}
                  className="-my-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-[var(--ak-card-muted)] hover:text-[var(--ak-card-ink)]"
                >
                  <icons.IconCross size={16} />
                </button>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
        {Array.from({ length: slots }, (_, i) => (
          <li key={`slot-${i}`} aria-hidden className="ak-drop h-10 rounded-[12px]" />
        ))}
      </ol>
      {children}
    </section>
  )
}

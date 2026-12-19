import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { IconBulb, IconShield } from './icons'

/** "What just happened": the plain-words explanation after the visitor has tried it. Keep it to 2–3 short sentences. */
export function Explain({ title = 'What just happened', children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-[24px] border-2 border-line bg-surface p-5 shadow-[0_6px_0_var(--color-depth)] md:p-6">
      <h4 className="flex items-center gap-3 font-display text-[1.35rem] font-bold">
        <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-orange text-night shadow-[0_3px_0_var(--color-orange-depth)]">
          <IconBulb size={22} />
        </span>
        {title}
      </h4>
      <div className="mt-3 space-y-2 text-[1.05rem] leading-snug font-semibold text-ink md:text-[1.1rem]">{children}</div>
    </section>
  )
}

type RuleProps = {
  title?: ReactNode
  /** the rule itself in one big line, e.g. "Won? Selected? Asked for a password? Don't click." */
  lead?: ReactNode
  /** the short why, under the lead */
  children?: ReactNode
}

/** The safety habit to take into real life: a Night panel with one big line and a short why. */
export function RealLifeRule({ title = 'The real-life rule', lead, children }: RuleProps) {
  return (
    <section className="rounded-[24px] bg-[var(--ak-rule)] p-5 text-white shadow-[0_6px_0_var(--ak-rule-depth)] md:p-6 dark:ring-2 dark:ring-line">
      <h4 className="flex items-center gap-3 font-sans text-[0.85rem] font-extrabold tracking-[0.1em] text-orange uppercase">
        <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-orange text-night shadow-[0_3px_0_var(--color-orange-depth)]">
          <IconShield size={22} />
        </span>
        {title}
      </h4>
      {lead && <p className="mt-3 font-display text-[1.45rem] leading-tight font-bold text-white md:text-[1.65rem]">{lead}</p>}
      {children && <div className="mt-2 space-y-2 text-[1.05rem] leading-snug font-semibold text-white/85">{children}</div>}
    </section>
  )
}

type NotebookProps = {
  title: ReactNode
  /** one handwritten line each; give each a stable key via `keys` if they can be removed */
  items?: readonly ReactNode[]
  keys?: readonly string[]
  /** shown in the notebook while it has no items */
  empty?: ReactNode
  /** anything after the list (e.g. a text box) */
  children?: ReactNode
  /** something at the right of the title, e.g. a small TuniReaction or a count */
  aside?: ReactNode
  className?: string
}

/** A handwritten paper card (Kalam, ruled lines) for the visitor's own notes and finds. Themed paper in dark mode. */
export function Notebook({ title, items = [], keys, empty, children, aside, className = '' }: NotebookProps) {
  return (
    <section className={`paper px-5 pt-4 pb-5 text-ink md:px-6 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-hand text-[1.5rem] leading-[2rem] font-bold text-ink">{title}</h4>
        {aside}
      </div>
      {items.length === 0 && empty && <p className="text-[1.15rem] leading-[2rem] text-ink-muted">{empty}</p>}
      {items.length > 0 && (
        <ul className="text-[1.15rem] leading-[2rem]">
          <AnimatePresence initial={false}>
            {items.map((item, i) => (
              <motion.li
                key={keys?.[i] ?? i}
                layout
                initial={{ opacity: 0, x: -14, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 14, transition: { duration: 0.15 } }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="flex gap-2"
              >
                <span aria-hidden className="text-accent-text">
                  ✎
                </span>
                <div className="min-w-0 flex-1">{item}</div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
      {children}
    </section>
  )
}

/** The "Example" label every drawn AI output carries (a recreation, not a real screenshot). */
export function ExampleChip({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-[8px] border-2 border-[var(--ak-card-line)] bg-[var(--ak-card)] px-2 py-0.5 text-[0.72rem] font-extrabold tracking-[0.1em] text-[var(--ak-card-muted)] uppercase ${className}`}
    >
      Example
    </span>
  )
}

/** A small word chip that glows like the highlighter (a clue, a tag, a found word). `extra` sits after it, e.g. "+2". */
export function WordChip({ children, extra, className = '' }: { children: ReactNode; extra?: ReactNode; className?: string }) {
  return (
    <motion.span
      layout
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 520, damping: 22 }}
      className={`inline-flex items-center gap-1 rounded-[9px] bg-[var(--ak-glow)] px-2 py-0.5 text-[0.95rem] font-extrabold whitespace-nowrap text-ink ${className}`}
    >
      {children}
      {extra && <span className="text-accent-text">{extra}</span>}
    </motion.span>
  )
}

import { animate, AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'

type TrayProps = {
  label: ReactNode
  count: number
  icon?: ReactNode
  /** night (dark) or orange header; plain is a card colour */
  tone?: 'night' | 'orange' | 'plain'
  /** makes the whole tray a button (sorting games) */
  onSelect?: () => void
  /** shake once when this number changes (e.g. bump it on a wrong drop) */
  shake?: number
  /** keyboard hint shown on wide screens, e.g. "J" */
  shortcut?: string
  /** shown inside while the tray is empty, e.g. "Tap to file here" */
  empty?: ReactNode
  /** what's inside: a Pile, slips, chips, cards */
  children?: ReactNode
  className?: string
}

const HEAD = {
  night: 'bg-[var(--ak-junk)] text-[var(--ak-junk-ink)]',
  orange: 'bg-orange text-night',
  plain: 'bg-[var(--ak-card)] text-[var(--ak-card-ink)] border-b-2 border-[var(--ak-card-line)]',
}
const DEPTH = {
  night: 'shadow-[0_6px_0_var(--ak-junk-depth)]',
  orange: 'shadow-[0_6px_0_var(--color-orange-depth)]',
  plain: 'shadow-[0_6px_0_var(--ak-card-depth)]',
}

/** A labelled tray that things are sorted into, with a counter that pops when something lands. */
export function Tray({ label, count, icon, tone = 'night', onSelect, shake = 0, shortcut, empty, children, className = '' }: TrayProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (shake && ref.current && !reduce) animate(ref.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.42 })
  }, [shake, reduce])
  const inner = (
    <>
      <span className={`flex items-center gap-1.5 py-2.5 pr-9 pl-3 font-display text-[1.05rem] font-bold whitespace-nowrap sm:gap-2 sm:pl-3.5 sm:text-[1.2rem] ${HEAD[tone]}`}>
        {icon}
        <span className="min-w-0 flex-1 text-left leading-tight">{label}</span>
        {shortcut && (
          <kbd className="hidden rounded-[6px] border border-current/30 px-1.5 font-sans text-[0.72rem] font-extrabold uppercase opacity-70 sm:[@media(hover:hover)]:block">{shortcut}</kbd>
        )}
        <span className="sr-only">, {count} in it</span>
      </span>
      <span className="relative block min-h-28 flex-1 bg-[var(--ak-card)] p-2.5 text-[var(--ak-card-ink)]">
        {count === 0 && empty ? (
          <span className="ak-drop grid h-full min-h-23 place-items-center rounded-[12px] px-2 text-center text-[0.92rem] font-bold text-[var(--ak-card-muted)]">{empty}</span>
        ) : (
          children
        )}
      </span>
    </>
  )
  const cls = `flex w-full flex-col overflow-hidden rounded-[20px] text-left ${DEPTH[tone]} ${tone === 'plain' ? 'border-2 border-[var(--ak-card-line)]' : ''} dark:ring-2 dark:ring-line ${className}`
  return (
    <div ref={ref} className="relative flex">
      {onSelect ? (
        <motion.button type="button" onClick={onSelect} whileHover={{ y: -3 }} whileTap={{ y: 5 }} className={cls}>
          {inner}
        </motion.button>
      ) : (
        <div className={cls}>{inner}</div>
      )}
      {/* the counter: a notification bubble on the tray's corner that pops when something lands */}
      <motion.span
        key={count}
        aria-hidden
        initial={{ scale: count ? 1.9 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 520, damping: 12 }}
        className={`pointer-events-none absolute -top-2.5 -right-2 grid h-9 min-w-9 place-items-center rounded-full px-1.5 text-[1.05rem] font-extrabold shadow-[0_3px_0_rgba(14,13,34,0.35)] ${tone === 'night' ? 'bg-orange text-night' : 'bg-[var(--ak-junk)] text-[var(--ak-junk-ink)] dark:ring-2 dark:ring-line'}`}
      >
        {count}
      </motion.span>
    </div>
  )
}

/** A small slip of paper inside a Tray: wraps (never cut off), landing with a drop. */
export function Slip({ children }: { children: ReactNode }) {
  return (
    <motion.span
      layout
      initial={{ y: -26, opacity: 0, rotate: -3 }}
      animate={{ y: 0, opacity: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      className="mb-1.5 block rounded-[8px] border border-[var(--ak-card-line)] bg-[var(--ak-card)] px-2 py-1 text-[0.82rem] leading-snug font-semibold text-[var(--ak-card-ink)] shadow-[0_2px_0_var(--ak-card-depth)]"
    >
      {children}
    </motion.span>
  )
}

type PileProps = {
  /** everything in the pile, oldest first; the last one is shown on top, in full */
  items: readonly { key: string | number; content: ReactNode }[]
  /** how many card edges to show behind the top one (default 3) */
  depth?: number
  /** the colour of the cards' edge stripe */
  tone?: 'night' | 'orange'
}

/**
 * A neat pile of paper cards for inside a Tray: the newest lands on top and is shown whole (no cut-off text);
 * the earlier ones peek out underneath as edges, so the pile visibly grows.
 */
export function Pile({ items, depth = 3, tone = 'night' }: PileProps) {
  const top = items[items.length - 1]
  const under = Math.min(items.length - 1, depth)
  const stripe = tone === 'night' ? 'bg-[var(--ak-junk)] dark:bg-cream' : 'bg-orange'
  return (
    <span className="relative block" style={{ paddingTop: under * 7 }}>
      {Array.from({ length: under }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute inset-x-0 h-12 rounded-[10px] border border-[var(--ak-card-line)] bg-[var(--ak-card)] shadow-[0_2px_0_var(--ak-card-depth)]"
          style={{ top: i * 7, transform: `rotate(${(i % 2 ? 1 : -1) * (1.2 + i * 0.4)}deg) scaleX(${0.9 + i * 0.03})` }}
        />
      ))}
      <AnimatePresence initial={false} mode="popLayout">
        {top && (
          <motion.span
            key={top.key}
            initial={{ y: -40, opacity: 0, rotate: -6, scale: 1.05 }}
            animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ type: 'spring', stiffness: 460, damping: 24 }}
            className="relative block overflow-hidden rounded-[10px] border border-[var(--ak-card-line)] bg-[var(--ak-card)] py-1.5 pr-2 pl-3.5 text-[0.84rem] leading-snug font-semibold text-[var(--ak-card-ink)] shadow-[0_3px_0_var(--ak-card-depth)]"
          >
            <span aria-hidden className={`absolute inset-y-0 left-0 w-1.5 ${stripe}`} />
            {top.content}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}

/** Dots that count something out of a maximum: ●●●○○○ */
export function Tally({ count, max, tone = 'orange', label }: { count: number; max: number; tone?: 'orange' | 'night'; label?: string }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-[3px] align-middle" role="img" aria-label={label ?? `${count} of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <motion.span
          key={i}
          initial={false}
          animate={{ scale: i === count - 1 ? [1, 1.6, 1] : 1 }}
          transition={{ duration: 0.35 }}
          className={`size-2.5 rounded-full ${i < count ? (tone === 'orange' ? 'bg-orange' : 'bg-ink') : 'border-[1.5px] border-ink/30'}`}
        />
      ))}
    </span>
  )
}

/** A big score, "3 / 4", that pops into place. */
export function Score({ value, total, label }: { value: number; total: number; label?: ReactNode }) {
  return (
    <div className="flex shrink-0 items-baseline gap-2 whitespace-nowrap" aria-label={`${value} out of ${total}`} role="img">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: 24, opacity: 0, scale: 0.5 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 14 }}
          className="font-display text-[4.5rem] leading-none font-bold text-ink"
        >
          {value}
        </motion.span>
      </AnimatePresence>
      <span className="font-display text-[2rem] font-semibold text-ink-muted">/ {total}</span>
      {label && <span className="ml-1 text-[1rem] font-bold text-ink-muted">{label}</span>}
    </div>
  )
}

type MeterProps = {
  /** points so far */
  value: number
  /** cells to draw (values above it still fill the bar) */
  max: number
  /** the line where the verdict flips, e.g. 2 for "2 points or more is junk" */
  threshold?: number
  /** text at the threshold line, e.g. "Junk" */
  thresholdLabel?: ReactNode
  /** read out for screen readers, e.g. "4 points: junk" */
  label: string
  className?: string
}

/** A chunky points bar that fills cell by cell, with a marked line where the verdict flips. */
export function Meter({ value, max, threshold, thresholdLabel, label, className = '' }: MeterProps) {
  const cells = Math.max(max, value)
  const over = threshold !== undefined && value >= threshold
  return (
    <div className={`flex items-center gap-1 ${thresholdLabel ? 'pb-4' : ''} ${className}`} role="img" aria-label={label}>
      {Array.from({ length: cells }, (_, i) => {
        const on = i < value
        return (
          <span key={i} className="contents">
            {threshold !== undefined && i === threshold && (
              <span aria-hidden className="relative mx-0.5 h-7 w-[3px] shrink-0 rounded-full bg-orange">
                {thresholdLabel && (
                  <span className="absolute top-full left-1/2 mt-0.5 -translate-x-1/2 text-[0.7rem] font-extrabold tracking-wide whitespace-nowrap text-accent-text uppercase">
                    {thresholdLabel}
                  </span>
                )}
              </span>
            )}
            <motion.span
              initial={false}
              animate={{ scaleY: on ? 1 : 0.5 }}
              transition={{ type: 'spring', stiffness: 500, damping: 18, delay: on ? i * 0.05 : 0 }}
              className={`h-5 min-w-0 flex-1 origin-bottom rounded-[5px] transition-colors ${on ? (over ? 'bg-[var(--ak-junk)] dark:bg-cream' : 'bg-orange') : 'bg-ink/15'}`}
            />
          </span>
        )
      })}
    </div>
  )
}

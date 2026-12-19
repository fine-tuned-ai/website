import { AnimatePresence, motion } from 'framer-motion'
import { useId, type ReactNode } from 'react'
import { Tuni, type TuniMood } from '../components/brand/Tuni'

/**
 * The play area of a step: a tinted, rounded panel that holds the one thing to do on this screen
 * (cards, trays, a phone). Cream in light mode, Night in dark.
 */
export function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative isolate rounded-[24px] bg-[var(--ak-stage)] p-3 sm:p-5 md:p-6 ${className}`}>
      {/* two solid shapes for a little depth; clipped to the panel, never over the content */}
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[24px]">
        <span className="absolute -top-20 -right-16 size-56 rounded-full bg-[var(--ak-stage-blob)]" />
        <span className="absolute -bottom-24 -left-20 size-64 rounded-full bg-[var(--ak-stage-blob)]" />
      </span>
      {children}
    </div>
  )
}

type TuniReactionProps = {
  mood: TuniMood
  /** Tuni's width in px (default 72) */
  size?: number
  /** what Tuni's reaction means, for screen readers; leave out when the text around it already says so */
  label?: string
  className?: string
}

/**
 * Tuni on a small light disc (so its lines read in dark mode too), popping with a little bounce every
 * time its mood changes. Use only where Tuni plays "the AI". Tuni never speaks.
 */
export function TuniReaction({ mood, size = 72, label, className = '' }: TuniReactionProps) {
  const disc = Math.round(size * 1.3)
  return (
    <span className={`relative inline-grid shrink-0 place-items-center ${className}`} style={{ width: disc, height: disc }}>
      <span aria-hidden className="absolute inset-0 rounded-full bg-[var(--ak-tuni-stage)] shadow-[0_4px_0_var(--color-cream-depth)] dark:shadow-[0_4px_0_#000]" />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={mood}
          className="relative block"
          initial={{ scale: 0.6, y: 10, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.12 } }}
          transition={{ type: 'spring', stiffness: 520, damping: 14 }}
        >
          <Tuni mood={mood} size={size} label={label} />
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

type SegmentedProps<T extends string> = {
  options: readonly { value: T; label: ReactNode; count?: number }[]
  value: T
  onChange: (value: T) => void
  /** what the tabs switch between, for screen readers */
  label: string
  className?: string
}

/** A pill-shaped switch between two to four views (e.g. the Junk pile and the Not-junk pile). Arrow keys move. */
export function Segmented<T extends string>({ options, value, onChange, label, className = '' }: SegmentedProps<T>) {
  const id = useId()
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`flex rounded-full bg-[var(--ak-card)] p-1 shadow-[0_4px_0_var(--ak-card-depth)] ring-2 ring-[var(--ak-card-line)] ${className}`}
      onKeyDown={(e) => {
        const i = options.findIndex((o) => o.value === value)
        const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
        if (!d) return
        e.preventDefault()
        const next = options[(i + d + options.length) % options.length]
        onChange(next.value)
        document.getElementById(`${id}-${next.value}`)?.focus()
      }}
    >
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            id={`${id}-${o.value}`}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={`relative flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-3 font-display text-[1.08rem] font-bold transition-colors ${on ? 'text-night' : 'text-[var(--ak-card-muted)] hover:text-[var(--ak-card-ink)]'}`}
          >
            {on && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-full bg-orange" transition={{ type: 'spring', stiffness: 480, damping: 36 }} />}
            <span className="relative">{o.label}</span>
            {o.count !== undefined && (
              <span className={`relative grid h-6 min-w-6 place-items-center rounded-full px-1 font-sans text-[0.8rem] font-extrabold ${on ? 'bg-night text-white' : 'bg-ink/10'}`}>{o.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

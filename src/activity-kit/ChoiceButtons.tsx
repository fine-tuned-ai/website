import { motion } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'
import { IconCheck } from './icons'
import { ignoreShortcut } from './keys'

export type Choice<T extends string> = {
  value: T
  label: ReactNode
  /** a smaller second line */
  hint?: ReactNode
  icon?: ReactNode
  /** keyboard shortcut, e.g. "j"; shown on wide screens when `shortcuts` is on */
  key?: string
  /** colour the button like its matching Tray: night (dark) or orange. Default: plain card. */
  tone?: 'night' | 'orange' | 'plain'
}

type ChoiceButtonsProps<T extends string> = {
  options: readonly Choice<T>[]
  /** the chosen value, if any */
  value?: T | null
  onChoose: (value: T) => void
  disabled?: boolean
  /** listen for each option's `key` (ignored while typing in a field or while a dialog is open) */
  shortcuts?: boolean
  /** what is being chosen, for screen readers */
  label: string
  className?: string
}

const TONE = {
  plain: 'border-2 border-[var(--ak-card-line)] bg-[var(--ak-card)] text-[var(--ak-card-ink)] shadow-[0_6px_0_var(--ak-card-depth)] hover:border-orange',
  night: 'bg-[var(--ak-junk)] text-[var(--ak-junk-ink)] shadow-[0_6px_0_var(--ak-junk-depth)] dark:ring-2 dark:ring-line',
  orange: 'bg-orange text-night shadow-[0_6px_0_var(--color-orange-depth)]',
}

/** Two to four big, chunky option buttons that press down. The chosen one gets a tick and a ring. */
export function ChoiceButtons<T extends string>({ options, value, onChoose, disabled, shortcuts, label, className = '' }: ChoiceButtonsProps<T>) {
  useEffect(() => {
    if (!shortcuts || disabled) return
    const onKey = (e: KeyboardEvent) => {
      if (ignoreShortcut(e)) return
      const hit = options.find((o) => o.key && o.key.toLowerCase() === e.key.toLowerCase())
      if (hit) {
        e.preventDefault()
        onChoose(hit.value)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shortcuts, disabled, options, onChoose])

  return (
    <div role="group" aria-label={label} className={`grid gap-3 ${options.length === 3 ? 'sm:grid-cols-3' : 'grid-cols-2'} ${className}`}>
      {options.map((o) => {
        const chosen = value === o.value
        return (
          <motion.button
            key={o.value}
            type="button"
            disabled={disabled}
            aria-pressed={chosen}
            onClick={() => onChoose(o.value)}
            whileTap={disabled ? undefined : { y: 5, scale: 0.98 }}
            className={[
              'relative flex min-h-[4.75rem] flex-col items-center justify-center gap-1 rounded-[18px] px-3 py-3 text-center transition-[box-shadow,opacity,outline-color] duration-150 disabled:cursor-default',
              TONE[o.tone ?? 'plain'],
              chosen ? 'outline-4 outline-offset-2 outline-orange' : '',
              disabled && !chosen ? 'opacity-50' : '',
            ].join(' ')}
          >
            {(o.icon || chosen) && <span aria-hidden>{chosen ? <IconCheck size={24} /> : o.icon}</span>}
            <span className="font-display text-[1.3rem] leading-tight font-bold">{o.label}</span>
            {o.hint && <span className="text-[0.9rem] font-semibold opacity-75">{o.hint}</span>}
            {shortcuts && o.key && (
              <kbd aria-hidden className="absolute top-2 right-2.5 hidden rounded-[6px] border border-current/30 px-1.5 font-sans text-[0.72rem] font-extrabold uppercase opacity-70 sm:[@media(hover:hover)]:block">
                {o.key}
              </kbd>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}

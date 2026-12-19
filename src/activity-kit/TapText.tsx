import { motion } from 'framer-motion'
import { useMemo, type ElementType } from 'react'
import { tokenize } from './words'

type TapTextProps = {
  text: string
  /** normalised words to show with the orange highlighter (see normalizeWord) */
  marked?: readonly string[] | ReadonlySet<string>
  /** makes every word a button; called with the normalised word. Leave out for read-only highlighting. */
  onToggle?: (word: string) => void
  /** element to render as (default p) */
  as?: ElementType
  className?: string
}

/**
 * Text whose words can be tapped. Marked words get an orange highlighter swipe.
 * With `onToggle`, every word is a toggle button (aria-pressed); without it, `marked` words are simply highlighted.
 */
export function TapText({ text, marked = [], onToggle, as: Tag = 'p', className = '' }: TapTextProps) {
  const tokens = useMemo(() => tokenize(text), [text])
  const set = marked instanceof Set ? marked : new Set(marked as readonly string[])
  return (
    <Tag className={`${onToggle ? 'leading-[1.8]' : ''} ${className}`}>
      {tokens.map((t, i) => {
        if (!t.word) return <span key={i}>{t.text}</span>
        const on = set.has(t.word)
        const ink = (
          <span className="relative">
            {on && <Marker />}
            <span className="relative">{t.text}</span>
          </span>
        )
        if (!onToggle)
          return on ? (
            <mark key={i} className="bg-transparent font-bold text-inherit">
              {ink}
            </mark>
          ) : (
            <span key={i}>{t.text}</span>
          )
        return (
          <motion.button
            key={i}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(t.word!)}
            whileTap={{ scale: 1.18 }}
            className={[
              "relative -mx-[3px] inline-block rounded-[6px] px-[3px] py-0 align-baseline font-[inherit] leading-[inherit] transition-colors before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-['']",
              on ? 'font-extrabold' : 'underline decoration-current/30 decoration-dotted decoration-2 underline-offset-[5px] hover:bg-orange/20',
            ].join(' ')}
          >
            {ink}
          </motion.button>
        )
      })}
    </Tag>
  )
}

/** The highlighter swipe behind a word. */
function Marker() {
  return (
    <motion.span
      aria-hidden
      className="absolute inset-x-[-3px] top-[6%] bottom-[-4%] origin-left -rotate-1 rounded-[4px] bg-[var(--ak-glow)]"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

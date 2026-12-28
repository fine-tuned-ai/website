// The sorting machine: envelopes ride past the rule card, one by one, and get stamped by it.
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { Stamp } from '../../activity-kit'
import { isRight, lineOf, lookedAt, saysSeven, whyWrong, type Card, type LineId } from './digits'
import { Envelope, Mini, NumberCard } from './Paper'
import { RuleCard } from './RuleCard'

/** "seven" or "not a seven", as the machine says it. */
const says = (yes: boolean) => (yes ? 'seven' : 'not a seven')
export const Mistake = ({ rule, card }: { rule: readonly LineId[]; card: Card }) => (
  <>
    <p className="font-display text-[1.3rem] leading-tight font-bold">
      Your rule says {says(saysSeven(rule, card))}, but it's a {card.value}.
    </p>
    <p className="mt-1 text-[1rem] leading-snug font-semibold text-ink-muted">{whyWrong(rule, card)}</p>
  </>
)

type Props = {
  cards: readonly Card[]
  rule: readonly LineId[]
  at: number
  paused?: boolean
  /** ms per envelope */
  pace: number
  /** the machine has finished with this envelope */
  onNext: () => void
  /** shown under the envelope while paused */
  children?: ReactNode
}

export function Machine({ cards, rule, at, paused, pace, onNext, children }: Props) {
  const card = cards[Math.min(at, cards.length - 1)]
  const yes = saysSeven(rule, card)
  const right = isRight(rule, card)
  // The stamp lands once every line has been checked.
  const checking = Math.min(pace * 0.6, 200 + rule.length * 130)
  const [stamped, setStamped] = useState(-1)
  const done = paused || stamped === at

  useEffect(() => {
    if (paused) return
    const a = setTimeout(() => setStamped(at), checking)
    const b = setTimeout(onNext, right ? pace : pace + 450)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [at, paused, pace, checking, right, onNext])

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-8">
      <div>
        <div className="relative mx-auto max-w-[330px] overflow-x-clip pb-3">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={card.n}
              initial={{ x: 220, opacity: 0 }}
              animate={{ x: 0, opacity: 1, transition: { type: 'spring', stiffness: 330, damping: 30 } }}
              exit={{ x: -220, opacity: 0, transition: { duration: 0.2 } }}
            >
              <Envelope d={card} looks={card.looks} seed={card.n} lit={paused ? lookedAt(rule, card) : undefined}>
                {done && (
                  <Stamp tone="night" size="sm" rotate={-6}>
                    {says(yes)}
                  </Stamp>
                )}
              </Envelope>
            </motion.div>
          </AnimatePresence>
          <Belt moving={!paused} />
        </div>
        {children}
      </div>
      <div className="space-y-5">
        <RuleCard rule={rule} results={rule.map((id) => lineOf(id).check(card).ok)} runKey={card.n} beat={(checking / 1000) * (0.7 / Math.max(1, rule.length))} />
        <Results cards={cards} rule={rule} upTo={at + (done ? 1 : 0)} now={done ? -1 : at} />
      </div>
    </div>
  )
}

function Belt({ moving }: { moving: boolean }) {
  return (
    <svg viewBox="0 0 330 18" className="mt-1 block w-full" aria-hidden>
      <rect x={1} y={2} width={328} height={14} rx={7} fill="#4A4766" stroke="#28221F" strokeWidth={2} />
      <motion.path
        d="M12 9 H318"
        stroke="#FFF4EA"
        strokeWidth={3}
        strokeDasharray="10 12"
        strokeLinecap="round"
        opacity={0.6}
        animate={moving ? { strokeDashoffset: [0, 22] } : { strokeDashoffset: 0 }}
        transition={moving ? { duration: 0.4, repeat: Infinity, ease: 'linear' } : { duration: 0.1 }}
      />
    </svg>
  )
}

type ResultsProps = {
  cards: readonly Card[]
  rule: readonly LineId[]
  /** how many have been sorted so far */
  upTo?: number
  /** the one being sorted */
  now?: number
  picked?: number
  onPick?: (n: number) => void
}

/** Every envelope as a small card with a tick or a cross. With `onPick`, a wrong one can be tapped to see why. */
export function Results({ cards, rule, upTo = cards.length, now, picked, onPick }: ResultsProps) {
  return (
    <ul className="grid grid-cols-6 gap-x-2.5 gap-y-3" aria-label="Envelopes sorted so far">
      {cards.map((c, i) => {
        const right = isRight(rule, c)
        const blank = i >= upTo
        const mini = <Mini d={c} blank={blank} now={i === now} right={right} />
        return (
          <li key={c.n}>
            {onPick && !right && !blank ? (
              <button
                type="button"
                onClick={() => onPick(c.n)}
                aria-pressed={picked === c.n}
                aria-label={`A mistake: ${c.looks}. It's a ${c.value}. See why.`}
                className={`block w-full rounded-[10px] outline-offset-3 transition-transform ${picked === c.n ? 'scale-110 outline-3 outline-orange' : 'hover:scale-105'}`}
              >
                {mini}
              </button>
            ) : (
              <>
                <span className="sr-only">{blank ? 'Not sorted yet' : `${c.looks}: ${right ? 'right' : 'wrong'}`}</span>
                {mini}
              </>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** The mistakes in a finished run: tap a pink one, see it big with the part that caught the rule out. */
export function Report({ cards, rule }: { cards: readonly Card[]; rule: readonly LineId[] }) {
  const wrong = cards.filter((c) => !isRight(rule, c))
  const [picked, setPicked] = useState(wrong[0]?.n)
  const card = wrong.find((c) => c.n === picked) ?? wrong[0]
  return (
    <div className={`grid items-center gap-5 ${card ? 'lg:grid-cols-2 lg:gap-8' : 'mx-auto max-w-md'}`}>
      <Results cards={cards} rule={rule} picked={card?.n} onPick={setPicked} />
      {card && (
        <div aria-live="polite">
          <motion.div key={card.n} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 380, damping: 26 }} className="flex items-center gap-4 rounded-[18px] bg-surface p-3 ring-2 ring-line">
            <span className="w-[112px] shrink-0">
              <NumberCard d={card} lit={lookedAt(rule, card)} />
            </span>
            <div className="min-w-0 text-ink">
              <Mistake rule={rule} card={card} />
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

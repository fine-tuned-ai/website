import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { ChoiceButtons, Explain, NextBar, Score, Stamp, StepHeader, Tally, icons, type Choice } from '../../activity-kit'
import { WHY_1, WHY_2 } from './content'
import { EYES, NEW, countRight, isRight, type Card } from './digits'
import { Envelope, Mini } from './Paper'
import { eyeScore, nextEye, type StepProps } from './state'
import { useScreenTop } from './useScreenTop'

type Answer = 'yes' | 'no'
const OPTIONS: Choice<Answer>[] = [
  { value: 'yes', label: 'Seven', key: 's' },
  { value: 'no', label: 'Not a seven', key: 'n' },
]

/** Step 3: no rule. Sort 6 unseen numbers by eye, then see the two scores side by side. */
export function Eyes(props: StepProps) {
  const [landing, setLanding] = useState<{ index: number; answer: Answer } | null>(null)
  const sorted = nextEye(props.state.eyes) === EYES.length && !landing
  useScreenTop(sorted)
  if (sorted) return <Compare {...props} />
  return <Sort {...props} landing={landing} setLanding={setLanding} />
}

type Landing = { index: number; answer: Answer } | null

function Sort({ state, setState, landing, setLanding }: StepProps & { landing: Landing; setLanding: (l: Landing) => void }) {
  const at = nextEye(state.eyes)
  const shown = landing ? landing.index : at
  const card = EYES[shown]

  const choose = (answer: Answer) => {
    if (landing) return
    setState((s) => ({ ...s, eyes: { ...s.eyes, [card.n]: answer === 'yes' } }))
    setLanding({ index: shown, answer })
  }
  const undo = () => {
    const last = EYES[at - 1]
    setState((s) => {
      const { [last.n]: _taken, ...eyes } = s.eyes
      return { ...s, eyes }
    })
  }
  useEffect(() => {
    if (!landing) return
    const t = setTimeout(() => setLanding(null), 550)
    return () => clearTimeout(t)
  }, [landing, setLanding])

  return (
    <>
      <StepHeader title="Now use your eyes">Put the rule away. Just look: is it a seven?</StepHeader>
      <div className="mx-auto max-w-[360px]">
        <div className="overflow-x-clip pb-2">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={card.n}
              initial={{ x: 220, opacity: 0 }}
              animate={{ x: 0, opacity: 1, transition: { type: 'spring', stiffness: 330, damping: 28 } }}
              exit={{ x: landing?.answer === 'no' ? 240 : -240, rotate: landing?.answer === 'no' ? 7 : -7, opacity: 0, transition: { duration: 0.25 } }}
            >
              <Envelope d={card} looks={card.looks} seed={card.n}>
                {landing && (
                  <Stamp tone="orange" size="sm" rotate={-6}>
                    {landing.answer === 'yes' ? 'seven' : 'not a seven'}
                  </Stamp>
                )}
              </Envelope>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-3 mb-3 flex items-center justify-between px-1">
          <p className="font-display text-[1.15rem] font-bold">{shown + 1} of 6</p>
          <Tally count={Object.keys(state.eyes).length} max={EYES.length} label={`${Object.keys(state.eyes).length} of 6 sorted`} />
        </div>
        <ChoiceButtons label="Is it a seven?" options={OPTIONS} value={landing?.answer ?? null} onChoose={choose} disabled={!!landing} shortcuts />
        <p className="mt-2 min-h-11 text-center">
          {at > 0 && !landing && (
            <button type="button" onClick={undo} aria-label="Undo your last answer" className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[0.98rem] font-bold text-ink-muted underline decoration-2 underline-offset-4 hover:text-ink">
              <icons.IconRestart size={16} />
              Undo
            </button>
          )}
        </p>
        <p className="sr-only" aria-live="polite">
          {landing ? '' : `Number ${shown + 1} of 6. ${card.looks}.`}
        </p>
      </div>
    </>
  )
}

function Compare({ state, go }: StepProps) {
  const rule = countRight(state.tested, NEW)
  const eyes = eyeScore(state.eyes)
  const missed = EYES.filter((c) => state.eyes[c.n] !== (c.value === 7))
  const verdict =
    eyes > rule ? 'Your eyes did better, with no rule at all.' : eyes === rule ? 'A tie! But your eyes needed no rule.' : 'Your rule won this time. Messy numbers can fool eyes too.'
  return (
    <>
      <StepHeader title="Rule or eyes?">{verdict}</StepHeader>
      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        <Side title="Your rule" score={rule} cards={NEW} right={(c) => isRight(state.tested, c)} />
        <Side title="Your eyes" score={eyes} cards={EYES} right={(c) => state.eyes[c.n] === (c.value === 7)}>
          {missed.length > 0 && <p className="mt-3 text-[1rem] font-bold">You missed {missed.map((c) => `a ${c.value}`).join(' and ')}.</p>}
        </Side>
      </div>
      <div className="mx-auto mt-6 max-w-3xl">
        <Explain title="How can eyes do it with no rule?">
          <p>{WHY_1}</p>
          <p>{WHY_2}</p>
        </Explain>
      </div>
      <NextBar onNext={() => go(3)} />
    </>
  )
}

function Side({ title, score, cards, right, children }: { title: string; score: number; cards: readonly Card[]; right: (c: Card) => boolean; children?: ReactNode }) {
  return (
    <section aria-label={title} className="rounded-[24px] bg-[var(--ak-stage)] px-4 pt-4 pb-5">
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-display text-[1.4rem] leading-tight font-bold">{title}</h4>
        <Score value={score} total={6} />
      </div>
      <ul className="mt-3 grid grid-cols-6 gap-2">
        {cards.map((c) => (
          <li key={c.n}>
            <span className="sr-only">
              {c.looks}. It's a {c.value}: {right(c) ? 'right' : 'wrong'}
            </span>
            <Mini d={c} right={right(c)} />
          </li>
        ))}
      </ul>
      {children}
    </section>
  )
}

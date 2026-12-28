import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useRef } from 'react'
import { NextBar, StepHeader } from '../../activity-kit'
import { ClueIcon } from './ClueIcon'
import { FIRST, LINES, countRight, isRight, lastedFor, type LineId } from './digits'
import { Machine, Mistake, Report } from './Machine'
import { Mini } from './Paper'
import { RuleCard } from './RuleCard'
import { maxLines, type StepProps } from './state'
import { useScreenTop } from './useScreenTop'

const envelopes = (n: number) => `${n} envelope${n === 1 ? '' : 's'}`

/** Step 1: build a rule for a seven, send 12 envelopes through it, fix it, send them again. */
export function Rule(props: StepProps) {
  const { state } = props
  useScreenTop(state.view)
  if (state.view === 'run') return <Running {...props} />
  if (state.view === 'report') return <HowItDid {...props} />
  return <Build {...props} />
}

function Build({ state, setState }: StepProps) {
  const { rule, runs, tested } = state
  const max = maxLines(state)
  const full = rule.length >= max
  const missed = runs > 0 ? FIRST.filter((c) => !isRight(tested, c)) : []
  const lines = useRef<HTMLDivElement>(null)
  // A line moves between the card and the list, so its button goes away: keep the keyboard's place in the list.
  const toggle = (id: LineId) => {
    lines.current?.focus({ preventScroll: true })
    setState((s) => ({ ...s, rule: s.rule.includes(id) ? s.rule.filter((l) => l !== id) : s.rule.length < maxLines(s) ? [...s.rule, id] : s.rule }))
  }
  const run = () => setState((s) => ({ ...s, view: 'run', at: 0, paused: false }))

  return (
    <>
      <StepHeader title={runs ? 'Fix your rule' : 'Write a rule for a seven'}>
        {runs ? `Add something, or take something off. Up to ${max} now.` : `Pick up to ${max} things to look for. A pretend sorting machine will follow your rule exactly.`}
      </StepHeader>

      <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="space-y-5">
          <RuleCard rule={rule} slots={runs ? (full ? 0 : 1) : max - rule.length} onRemove={toggle} />
          {missed.length > 0 && (
            <div className="flex items-center gap-3 px-1">
              <p className="shrink-0 text-[0.98rem] leading-tight font-extrabold">
                Last time it got
                <br />
                these wrong:
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="The numbers your last rule got wrong">
                {missed.map((c) => (
                  <li key={c.n} className="w-10">
                    <span className="sr-only">
                      {c.looks}. It's a {c.value}.
                    </span>
                    <Mini d={c} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div ref={lines} tabIndex={-1} role="group" aria-label="Things you can add to your rule" className="grid grid-cols-2 gap-2.5 outline-none">
          <AnimatePresence initial={false} mode="popLayout">
            {LINES.filter((l) => !rule.includes(l.id)).map((l) => (
              <motion.button
                key={l.id}
                layout
                type="button"
                disabled={full}
                onClick={() => toggle(l.id)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: full ? 0.45 : 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.12 } }}
                whileTap={full ? undefined : { scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className="flex min-h-[3.4rem] items-center gap-2 rounded-[16px] bg-surface-2 py-1.5 pr-2 pl-2.5 text-left text-[0.98rem] leading-tight font-extrabold text-ink ring-2 ring-line hover:ring-orange disabled:hover:ring-line"
              >
                <ClueIcon id={l.id} />
                {l.text}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <NextBar onNext={run} nextLabel={runs ? 'Test it again' : 'Test it on 12 envelopes'} disabled={rule.length === 0} hint="Pick something first." onBack={false} />
    </>
  )
}

function Running({ state, setState }: StepProps) {
  const { rule, at, paused, runs } = state
  const card = FIRST[Math.min(at, FIRST.length - 1)]
  const lasted = lastedFor(rule, FIRST)

  // Stop once per run, at the first mistake; after that the machine keeps going to the end.
  const next = useCallback(() => {
    setState((s) => {
      if (!s.paused && s.at === lastedFor(s.rule, FIRST)) return { ...s, paused: true }
      if (s.at + 1 < FIRST.length) return { ...s, at: s.at + 1, paused: false }
      // a changed rule meets the new envelopes afresh, and the bonus starts again
      const same = s.rule.length === s.tested.length && s.rule.every((l) => s.tested.includes(l))
      return { ...s, view: 'report', paused: false, runs: s.runs + 1, tested: s.rule, ...(!same && { newAt: -1, guess: -1, fooled: [] }), before: s.tested.length ? lastedFor(s.tested, FIRST) : 0 }
    })
  }, [setState])

  return (
    <>
      <StepHeader title={paused ? `It lasted ${envelopes(lasted)}` : `Envelope ${at + 1} of ${FIRST.length}`}>
        {paused ? undefined : 'The machine only checks what your rule says.'}
      </StepHeader>
      <Machine cards={FIRST} rule={rule} at={at} paused={paused} pace={runs ? 750 : 1300} onNext={next}>
        {paused && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-center" aria-live="assertive">
            <Mistake rule={rule} card={card} />
            <button type="button" onClick={next} className="btn btn-lg mt-4 w-full max-w-xs rounded-full">
              Keep going
            </button>
          </motion.div>
        )}
      </Machine>
    </>
  )
}

function HowItDid({ state, setState, go }: StepProps) {
  const { tested, runs } = state
  const right = countRight(tested, FIRST)
  const all = right === FIRST.length
  const lasted = lastedFor(tested, FIRST)
  const fix = () => setState((s) => ({ ...s, view: 'build', rule: s.tested }))
  return (
    <>
      <StepHeader title={all ? 'All 12 right!' : `${right} of 12 right`}>
        {all ? 'Now for some numbers your rule has never met.' : runs === 1 ? 'Tap a cross to see what went wrong.' : lasted > state.before ? `Your last rule lasted ${envelopes(state.before)}. This one lasted ${lasted}!` : 'Can you fix one without breaking another?'}
      </StepHeader>
      <Report cards={FIRST} rule={tested} />
      {!all && (
        <div className="mx-auto mt-7 max-w-xl">
          <button type="button" onClick={fix} className="btn btn-lg w-full rounded-full">
            Fix my rule
          </button>
          <button type="button" onClick={() => go(1)} className="btn btn-outline btn-lg mt-3 w-full rounded-full">
            Try 6 new ones
          </button>
        </div>
      )}
      {all && <NextBar onNext={() => go(1)} nextLabel="Try 6 new ones" onBack={fix} backLabel="Back to your rule" />}
    </>
  )
}

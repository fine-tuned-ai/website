import { useCallback } from 'react'
import { NextBar, StepHeader } from '../../activity-kit'
import { FIRST, NEW, countRight } from './digits'
import { Machine, Report } from './Machine'
import { RuleCard } from './RuleCard'
import type { StepProps } from './state'
import { useScreenTop } from './useScreenTop'

/** Step 2: the same rule meets 6 envelopes it has never seen. No fixing this time. */
export function NewOnes({ state, setState, go }: StepProps) {
  const { tested: rule, newAt, guess } = state
  useScreenTop(newAt < 0 ? 'before' : newAt < NEW.length ? 'run' : 'after')
  const next = useCallback(() => setState((s) => ({ ...s, newAt: s.newAt + 1 })), [setState])

  if (newAt < 0)
    return (
      <>
        <StepHeader title="6 new envelopes">Same rule, no fixing. How many will it get right?</StepHeader>
        <div className="mx-auto max-w-md space-y-6">
          <div role="group" aria-label="Your guess: how many of the 6 will your rule get right?" className="grid grid-cols-7 gap-1.5">
            {[0, 1, 2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={guess === n}
                onClick={() => setState((s) => ({ ...s, guess: n }))}
                className={`h-14 rounded-[14px] font-display text-[1.4rem] font-bold transition-colors ${guess === n ? 'bg-orange text-night shadow-[0_4px_0_var(--color-orange-depth)]' : 'bg-[var(--ak-card)] text-[var(--ak-card-ink)] shadow-[0_4px_0_var(--ak-card-depth)] ring-2 ring-[var(--ak-card-line)] hover:ring-orange'}`}
              >
                {n}
              </button>
            ))}
          </div>
          <RuleCard rule={rule} />
        </div>
        <NextBar onNext={next} nextLabel="Send them in" disabled={guess < 0} hint="Make a guess first." />
      </>
    )

  if (newAt < NEW.length)
    return (
      <>
        <StepHeader title={`New envelope ${newAt + 1} of ${NEW.length}`}>The machine only checks what your rule says.</StepHeader>
        <Machine cards={NEW} rule={rule} at={newAt} pace={1300} onNext={next} />
      </>
    )

  const right = countRight(rule, NEW)
  const perfectBefore = countRight(rule, FIRST) === FIRST.length
  return (
    <>
      <StepHeader title={`${right} of 6 right`}>
        {guess < 0 ? '' : guess === right ? 'Just as you guessed! ' : `You guessed ${guess}. `}
        {right === NEW.length ? 'Your rule held up on all the new ones.' : perfectBefore ? 'It was perfect on the first 12, then a new one broke it.' : 'New envelopes, new mistakes.'}
      </StepHeader>
      <Report cards={NEW} rule={rule} />
      <NextBar onNext={() => go(2)} nextLabel="Now try by eye" />
    </>
  )
}

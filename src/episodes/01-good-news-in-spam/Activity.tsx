// Ep 1 · Be the spam filter. Look at a phone's mail, sorted by a spam filter that learned from examples;
// sort 4 new messages yourself; then see where you were right, and how real news can look like spam.
import { useCallback } from 'react'
import { ActivityFrame, Finish, RealLifeRule, Stamp, icons, useActivity } from '../../activity-kit'
import { Check } from './Check'
import { RULE_LEAD, RULE_LINE, TESTS } from './content'
import { Inbox } from './Inbox'
import { Sort } from './Sort'
import { Worksheet } from './Worksheet'
import demos from './demos.json'
import { INITIAL, nextUnsorted, scoreOf, type State } from './state'

const STEPS = ['Look', 'Sort', 'Results', 'Done'] as const

export default function Activity() {
  const [state, setState, startOver] = useActivity<State>(INITIAL, demos)
  const go = useCallback((step: number) => setState((s) => ({ ...s, step, reached: Math.max(s.reached, step) })), [setState])

  // Results and Done need all four messages sorted (a half-finished save goes back to sorting).
  const sortedAll = nextUnsorted(state.guesses) === TESTS.length
  const step = !sortedAll && state.step > 1 ? 1 : state.step
  const reached = sortedAll ? state.reached : Math.min(state.reached, 1)
  const props = { state, setState, go }

  return (
    <>
      <ActivityFrame steps={STEPS} step={step} reached={reached} onStep={go} onStartOver={startOver}>
        {step === 0 && <Inbox {...props} />}
        {step === 1 && <Sort {...props} />}
        {step === 2 && <Check {...props} />}
        {step >= 3 && (
          <Finish onAgain={startOver} message="You sorted like a spam filter: from examples, not rules. And you saw how real news can look like spam.">
            <Recap state={state} />
          </Finish>
        )}
      </ActivityFrame>
      <Worksheet />
    </>
  )
}

const A = TESTS[0]

function Recap({ state }: { state: State }) {
  const score = scoreOf(state.guesses)
  const gotA = state.guesses.A === 'inbox'
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4 rounded-[20px] bg-[var(--ak-stage)] px-5 py-4">
        <span className="font-display text-[2.8rem] leading-none font-bold">
          {score}
          <span className="text-[1.4rem] text-ink-muted">/4</span>
        </span>
        <span className="min-w-0 flex-1 text-[1.02rem] leading-snug font-bold">
          {gotA ? 'You spotted that A was real.' : state.rescued ? 'You rescued A from Spam.' : "A fooled you, like Tanvi's invite fooled the filter."}
        </span>
        {(gotA || state.rescued) && (
          <Stamp tone="orange" size="sm" rotate={-6} delay={0.8}>
            {gotA ? 'Spotted' : 'Rescued'}
          </Stamp>
        )}
      </div>

      {/* Something to do at home: the surprise works on people too. */}
      <section className="rounded-[20px] border-2 border-line bg-surface px-4 py-4 shadow-[0_5px_0_var(--color-depth)] sm:px-5">
        <h4 className="flex items-center gap-3 font-display text-[1.25rem] leading-tight font-bold">
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-orange text-night shadow-[0_3px_0_var(--color-orange-depth)]">
            <icons.IconChat size={20} />
          </span>
          Try it on someone
        </h4>
        <p className="mt-2 text-[1.05rem] leading-snug font-bold">Read A aloud to your family. Does it fool them too?</p>
        <p className="mt-2 rounded-[14px] bg-[var(--ak-stage)] px-3.5 py-2.5 text-[0.98rem] leading-snug font-semibold">
          <span className="font-display font-bold text-accent-text">A </span>
          {A.text}
        </p>
      </section>

      <RealLifeRule lead={RULE_LEAD}>
        <p>{RULE_LINE}</p>
      </RealLifeRule>
    </div>
  )
}

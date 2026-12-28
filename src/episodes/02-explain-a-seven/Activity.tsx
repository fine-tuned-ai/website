// Ep 2 · Explain a seven. Build a rule for a seven and watch a sorting machine follow it exactly; fix it; let it meet
// new envelopes; then sort some by eye with no rule, and ask the episode's question about five everyday machines.
// The machine is a small pretend one: it checks only the lines on the visitor's card (digits.ts), nothing else.
import { useCallback } from 'react'
import { ActivityFrame, useActivity } from '../../activity-kit'
import { Ask } from './Ask'
import { MACHINES } from './content'
import demos from './demos.json'
import { EYES, NEW } from './digits'
import { Done } from './Done'
import { Eyes } from './Eyes'
import { NewOnes } from './NewOnes'
import { Rule } from './Rule'
import { INITIAL, nextEye, type State } from './state'
import { Worksheet } from './Worksheet'

const STEPS = ['Your rule', 'New ones', 'Your eyes', 'Ask', 'Done'] as const

/** The furthest step this save can really show (each one needs the one before it finished). */
function furthest(s: State): number {
  if (!s.tested.length) return 0
  if (s.newAt < NEW.length) return 1
  if (nextEye(s.eyes) < EYES.length) return 2
  return MACHINES.every((m) => s.asked[m.id]) ? 4 : 3
}

export default function Activity() {
  const [state, setState, startOver] = useActivity<State>(INITIAL, demos)
  const go = useCallback((step: number) => setState((s) => ({ ...s, step, reached: Math.max(s.reached, step) })), [setState])
  const limit = furthest(state)
  const step = Math.min(state.step, limit)
  const props = { state, setState, go }

  return (
    <>
      <ActivityFrame steps={STEPS} step={step} reached={Math.min(state.reached, limit)} onStep={go} onStartOver={startOver}>
        {step === 0 && <Rule {...props} />}
        {step === 1 && <NewOnes {...props} />}
        {step === 2 && <Eyes {...props} />}
        {step === 3 && <Ask {...props} />}
        {step === 4 && <Done {...props} onAgain={startOver} />}
      </ActivityFrame>
      <Worksheet />
    </>
  )
}

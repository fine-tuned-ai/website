// Ep 3 · Your next song. Six people need an app. For each, the visitor picks which kind of AI to build, runs it, and sees
// it work or fail. The apps are drawn outcomes written for this page (content.ts); no real AI runs here.
import { useCallback } from 'react'
import { ActivityFrame, useActivity } from '../../activity-kit'
import demos from './demos.json'
import { Done } from './Done'
import { Jobs } from './Jobs'
import { Start } from './Start'
import { INITIAL, furthest, type State } from './state'
import { Worksheet } from './Worksheet'

const STEPS = ['Start', 'Six jobs', 'Done'] as const

export default function Activity() {
  const [state, setState, startOver] = useActivity<State>(INITIAL, demos)
  const go = useCallback((step: number) => setState((s) => ({ ...s, step, reached: Math.max(s.reached, step) })), [setState])
  const limit = furthest(state)
  const step = Math.min(state.step, limit)
  const props = { state, setState, go }

  return (
    <>
      <ActivityFrame steps={STEPS} step={step} reached={Math.min(state.reached, limit)} onStep={go} onStartOver={startOver}>
        {step === 0 && <Start {...props} />}
        {step === 1 && <Jobs {...props} />}
        {step === 2 && <Done state={state} onAgain={startOver} />}
      </ActivityFrame>
      <Worksheet />
    </>
  )
}

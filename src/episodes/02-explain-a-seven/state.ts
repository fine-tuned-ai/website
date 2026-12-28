import type { SetState } from '../../activity-kit'
import type { Kind, MachineId } from './content'
import { EYES, type LineId, type Mix } from './digits'

/** Everything the visitor has done, saved in their browser after every change. Plain JSON only. */
export type State = {
  /** bump when the activity is rebuilt: older saves are then started fresh */
  version: number
  /** step on screen: 0 write and test the rule, 1 new envelopes, 2 your eyes, 3 ask the question, 4 done */
  step: number
  reached: number
  /** the lines on the rule card now */
  rule: LineId[]
  /** step 0: building the rule, running it, or looking at how it did */
  view: 'build' | 'run' | 'report'
  /** the envelope the machine is on (0 to 11) */
  at: number
  /** stopped at the run's first mistake, waiting for the visitor */
  paused: boolean
  /** how many times all 12 have been sorted */
  runs: number
  /** the rule that last sorted all 12 (empty until one has) */
  tested: LineId[]
  /** how many envelopes the rule before this one lasted (0: there wasn't one) */
  before: number
  /** step 1: how many of the 6 they think their rule will get right (-1: no guess yet) */
  guess: number
  /** step 1: -1 before the 6 new envelopes go in, 0 to 5 while they do, 6 when all are sorted */
  newAt: number
  /** step 2: "is it a seven?" for cards 19 to 24, by card number */
  eyes: Record<string, boolean>
  /** step 3: which machine is on screen, and the answers so far */
  askAt: number
  asked: Partial<Record<MachineId, Kind>>
  /** the bonus: open or not, the number being built, and the ones that fooled the rule */
  bonus: boolean
  mix: Mix
  fooled: string[]
}

export const INITIAL: State = {
  version: 1,
  step: 0,
  reached: 0,
  rule: [],
  view: 'build',
  at: 0,
  paused: false,
  runs: 0,
  tested: [],
  before: 0,
  guess: -1,
  newAt: -1,
  eyes: {},
  askAt: 0,
  asked: {},
  bonus: false,
  mix: { meant: '7', top: 'flat', extras: [] },
  fooled: [],
}

export type StepProps = {
  state: State
  setState: SetState<State>
  /** go to a step by index */
  go: (step: number) => void
}

/** Three lines to start with, then room to fix the rule. */
export const maxLines = (s: State) => (s.runs === 0 ? 3 : 6)

/** Index of the first of cards 19 to 24 not answered yet, or 6 when all are. */
export const nextEye = (eyes: State['eyes']) => {
  const i = EYES.findIndex((c) => eyes[c.n] === undefined)
  return i === -1 ? EYES.length : i
}
export const eyeScore = (eyes: State['eyes']) => EYES.filter((c) => eyes[c.n] === (c.value === 7)).length

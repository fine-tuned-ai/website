import type { SetState } from '../../activity-kit'
import { TESTS, type Folder, type TestId } from './content'

/** Everything the visitor has done, saved in their browser after every change. Plain JSON only. */
export type State = {
  /** bump when the activity is rebuilt: older saves are then started fresh (v1 was the old clue-tapping activity) */
  version: number
  /** step on screen: 0 inbox, 1 sort, 2 check, 3 done */
  step: number
  /** furthest step reached */
  reached: number
  /** which folder the phone shows in step 1 (phones only; desktop shows both) */
  tab: Folder
  /** have they opened Spam yet (stops the nudge) */
  seenSpam: boolean
  /** the optional "what do the spam ones have in common?" chips they tapped */
  noticed: string[]
  /** where they put each new message */
  guesses: Partial<Record<TestId, Folder>>
  /** did they press "Not spam" on A */
  rescued: boolean
}

export const INITIAL: State = {
  version: 2,
  step: 0,
  reached: 0,
  tab: 'inbox',
  seenSpam: false,
  noticed: [],
  guesses: {},
  rescued: false,
}

export type StepProps = {
  state: State
  setState: SetState<State>
  /** go to a step by index */
  go: (step: number) => void
}

/** Index of the first new message not sorted yet, or 4 when all are. */
export function nextUnsorted(guesses: State['guesses']): number {
  const i = TESTS.findIndex((t) => !guesses[t.id])
  return i === -1 ? TESTS.length : i
}

export const scoreOf = (guesses: State['guesses']) => TESTS.filter((t) => guesses[t.id] === t.answer).length

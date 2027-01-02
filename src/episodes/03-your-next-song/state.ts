import type { SetState } from '../../activity-kit'
import { JOBS, type JobId, type KindId } from './content'

/** Everything the visitor has done, saved in their browser after every change. Plain JSON only. */
export type State = {
  /** bump when the activity is rebuilt: older saves are then started fresh */
  version: number
  /** 0 start, 1 the jobs, 2 done */
  step: number
  reached: number
  /** the job on screen */
  at: number
  /** the kinds run for each job, in order; the last one is right once the job is done */
  runs: Partial<Record<JobId, KindId[]>>
  /** whether the last run's result is on screen */
  open: boolean
}
export const INITIAL: State = { version: 4, step: 0, reached: 0, at: 0, runs: {}, open: false }

export type StepProps = {
  state: State
  setState: SetState<State>
  /** go to a step by index */
  go: (step: number) => void
}

export const runsOf = (s: State, id: JobId) => s.runs[id] ?? []
export const solved = (s: State, i: number) => runsOf(s, JOBS[i].id).includes(JOBS[i].answer)
export const firstTry = (s: State, i: number) => runsOf(s, JOBS[i].id)[0] === JOBS[i].answer
/** The furthest step this save can really show. */
export const furthest = (s: State) => (JOBS.every((_, i) => solved(s, i)) ? 2 : 1)

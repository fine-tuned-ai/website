import { useDone, useStarted } from '../activity-kit'
import { clearState, markNotDone } from '../activity-kit/store'

export type ActivityStatus = { kind: 'new' } | { kind: 'started' } | { kind: 'done'; at: string }

/** Where this browser is with an episode's activity: not started, started, or done (and when). Updates live. */
export function useActivityStatus(slug: string): ActivityStatus {
  const done = useDone()
  const started = useStarted(slug)
  if (done[slug]) return { kind: 'done', at: done[slug] }
  if (started) return { kind: 'started' }
  return { kind: 'new' }
}

/** "Do it again" from outside the activity: forget its saved state and done mark, so it opens at step 1. */
export function restartActivity(slug: string) {
  clearState(slug)
  markNotDone(slug)
}

/** "18 Dec 2026" */
export function formatDay(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

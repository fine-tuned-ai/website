import { createContext, useCallback, useContext, useRef, useState } from 'react'
import type { Episode } from '../episodes/types'
import { clearState, loadState, markDone, markNotDone, saveState } from './store'

export type Ctx = {
  episode: Episode
  /** the ?demo= snapshot on show, only if it is one of the episode's demos.json names; else null */
  demo: string | null
  /** how many times the visitor has started over (ActivityFrame remounts the step when it changes) */
  resets: number
  /** called by useActivity's startOver */
  bumpResets: () => void
}
export const ActivityContext = createContext<Ctx | null>(null)

function useCtx(): Ctx {
  const ctx = useContext(ActivityContext)
  if (!ctx) throw new Error('Activity components must be inside <ActivityProvider>')
  return ctx
}

/** The episode this activity belongs to (number, title, activity name, youtubeId...). */
export const useEpisode = () => useCtx().episode

/** True while showing a ?demo= snapshot: nothing is saved and the activity should not mark itself done. */
export const useIsDemo = () => useCtx().demo !== null

/** Bumps every time the visitor starts over. ActivityFrame keys the step with it, so a step's local state resets too. */
export const useResetCount = () => useCtx().resets

export type SetState<T> = (next: T | ((prev: T) => T)) => void

const kind = (v: unknown) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v)

/**
 * A saved state, trusted only field by field: a field whose type differs from `initial`'s is dropped
 * (so it gets its default), so an old or broken save can't crash the activity. Fields `initial` doesn't
 * have are kept as they are.
 */
function sanitize<T extends object>(initial: T, saved: unknown): Partial<T> {
  if (kind(saved) !== 'object') return {}
  const out: Record<string, unknown> = { ...(saved as Record<string, unknown>) }
  for (const [k, v] of Object.entries(initial)) {
    if (!(k in out)) continue
    if (v !== null && kind(out[k]) !== kind(v)) delete out[k]
    else if (typeof v === 'number' && !Number.isFinite(out[k])) delete out[k]
  }
  return out as Partial<T>
}

/**
 * The activity's whole state, saved in this browser after every change, so a visitor who leaves
 * comes back to exactly where they were. Keep it plain JSON (strings, numbers, booleans, arrays, objects).
 *
 * `demos` is the episode's demos.json: named snapshots of the state, one per screen worth reviewing.
 * Opening /ep/N?demo=<name> shows that snapshot without saving anything. An unknown name is ignored
 * (the activity runs and saves as normal). The /activity skill screenshots every snapshot, so make each
 * one a realistic, mid-activity moment.
 *
 * Give `initial` a `version` number and bump it when you rebuild an activity: saves from an older
 * version are then forgotten (and its done mark cleared) instead of being read into the new shape.
 *
 * Returns [state, setState, startOver].
 */
export function useActivity<T extends object>(initial: T, demos: Record<string, unknown> = {}): [T, SetState<T>, () => void] {
  const { episode, demo, bumpResets } = useCtx()
  const slug = episode.slug
  // `demo` is already checked against the episode's demos.json; nothing is saved while one is on show.
  const isDemo = demo !== null
  const demoState = isDemo && demo in demos ? demos[demo] : null

  // Saved state is merged over `initial`, so a field added in a later version still gets its default.
  // If `initial` has a `version` and the save's differs (the activity was rebuilt), the old save is dropped.
  const [state, setLocal] = useState<T>(() => {
    const saved = isDemo ? demoState : loadState<unknown>(slug, {})
    const v = (initial as { version?: unknown }).version
    const stale = !isDemo && v !== undefined && kind(saved) === 'object' && Object.keys(saved as object).length > 0 && (saved as { version?: unknown }).version !== v
    if (stale) {
      clearState(slug)
      markNotDone(slug)
      return initial
    }
    return { ...initial, ...sanitize(initial, saved) }
  })
  // Every change goes through setState/startOver below, which keep this in step with `state`.
  const stateRef = useRef(state)

  const setState: SetState<T> = useCallback(
    (next) => {
      const value = typeof next === 'function' ? (next as (p: T) => T)(stateRef.current) : next
      stateRef.current = value
      setLocal(value)
      if (!isDemo) saveState(slug, value)
    },
    [slug, isDemo],
  )

  const startOver = useCallback(() => {
    stateRef.current = initial
    setLocal(initial)
    if (!isDemo) {
      clearState(slug)
      markNotDone(slug)
    }
    bumpResets()
    // initial is a literal in the activity; identity changes don't matter here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, isDemo, bumpResets])

  return [state, setState, startOver]
}

/** Call when the visitor has truly finished (reached the end, not just opened the last step). */
export function useFinish() {
  const { episode, demo } = useCtx()
  return useCallback(() => {
    if (demo === null) markDone(episode.slug)
  }, [episode.slug, demo])
}

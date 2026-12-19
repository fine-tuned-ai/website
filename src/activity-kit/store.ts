import { useCallback, useSyncExternalStore } from 'react'

/**
 * Everything a visitor does is saved in their own browser (localStorage) and nowhere else.
 * No account, no server, nothing sent. If storage is blocked (some private modes), it quietly
 * falls back to memory for this visit.
 *
 * Keys (bump the v1 only if the shape changes in a way old saves can't be read):
 *   ft:v1:state:<episode slug>  the activity's own state, whatever shape it chooses
 *   ft:v1:done                  { [episode slug]: ISO date it was finished }
 */
const PREFIX = 'ft:v1:'
/** Keys whose last write could not reach localStorage (blocked or full): read from here first, so reads match writes. */
const memory = new Map<string, string | null>()
const listeners = new Set<() => void>()

function read(key: string): string | null {
  if (memory.has(key)) return memory.get(key) ?? null
  try {
    return window.localStorage.getItem(PREFIX + key)
  } catch {
    return null
  }
}
function write(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(PREFIX + key)
    else window.localStorage.setItem(PREFIX + key, value)
    memory.delete(key)
  } catch {
    memory.set(key, value)
  }
  // only this key's snapshot changes, so other keys (e.g. `done`) keep their identity
  snapshots.delete(key)
  listeners.forEach((l) => l())
}

// useSyncExternalStore needs a stable value per key between changes.
const snapshots = new Map<string, unknown>()
function parsed<T>(key: string, fallback: T): T {
  if (snapshots.has(key)) return snapshots.get(key) as T
  let value = fallback
  const raw = read(key)
  if (raw) {
    try {
      value = JSON.parse(raw) as T
    } catch {
      value = fallback
    }
  }
  snapshots.set(key, value)
  return value
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    // key null: another tab cleared all of storage
    if (e.key === null) snapshots.clear()
    else if (e.key.startsWith(PREFIX)) snapshots.delete(e.key.slice(PREFIX.length))
    else return
    listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

/* ---------- activity state ---------- */

export function loadState<T>(slug: string, initial: T): T {
  return parsed<T>(`state:${slug}`, initial)
}
export function saveState<T>(slug: string, state: T) {
  write(`state:${slug}`, JSON.stringify(state))
}
export function clearState(slug: string) {
  write(`state:${slug}`, null)
}

/* ---------- finished activities ---------- */

type Done = Record<string, string>
const EMPTY: Done = {}

export function markDone(slug: string) {
  const done = parsed<Done>('done', EMPTY)
  if (done[slug]) return
  write('done', JSON.stringify({ ...done, [slug]: new Date().toISOString() }))
}
export function markNotDone(slug: string) {
  const done = parsed<Done>('done', EMPTY)
  if (!done[slug]) return
  const { [slug]: _gone, ...rest } = done
  write('done', JSON.stringify(rest))
}

/** Which activities this browser has finished: { slug: ISO date }. Updates live. */
export function useDone(): Done {
  return useSyncExternalStore(subscribe, () => parsed<Done>('done', EMPTY), () => EMPTY)
}

/** Has this browser started (but maybe not finished) an activity? */
export function useStarted(slug: string): boolean {
  const get = useCallback(() => read(`state:${slug}`) !== null, [slug])
  return useSyncExternalStore(subscribe, get, () => false)
}

/** Forget everything this site saved in this browser. */
export function forgetEverything() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => window.localStorage.removeItem(k))
  } catch {
    /* storage blocked: only memory to clear */
  }
  memory.clear()
  snapshots.clear()
  listeners.forEach((l) => l())
}

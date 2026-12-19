import { Fragment, useCallback, useMemo, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Episode } from '../episodes/types'
import { ActivityContext } from './context'

// Every episode's demos.json, so a ?demo= name counts only if the episode really has that snapshot.
const DEMOS = import.meta.glob<Record<string, unknown>>('../episodes/*/demos.json', { eager: true, import: 'default' })

/** Wraps an episode's Activity. The episode page does this; activities never need to. */
export function ActivityProvider({ episode, children }: { episode: Episode; children: ReactNode }) {
  const [params] = useSearchParams()
  const asked = params.get('demo')
  const demos = DEMOS[`../episodes/${episode.slug}/demos.json`] ?? {}
  // One rule everywhere: a demo is on only if its name is in demos.json; anything else is a normal visit.
  const demo = asked !== null && Object.hasOwn(demos, asked) ? asked : null
  const [resets, setResets] = useState(0)
  const bumpResets = useCallback(() => setResets((n) => n + 1), [])
  const value = useMemo(() => ({ episode, demo, resets, bumpResets }), [episode, demo, resets, bumpResets])
  return (
    <ActivityContext.Provider value={value}>
      {/* a different demo (or none) is a different visit: start the activity afresh */}
      <Fragment key={demo ?? ''}>{children}</Fragment>
    </ActivityContext.Provider>
  )
}

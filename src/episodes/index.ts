import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { Episode } from './types'

// Every folder in src/episodes/ with an episode.ts is an episode; its Activity.tsx loads only when opened.
const metas = import.meta.glob<Episode>('./*/episode.ts', { eager: true, import: 'default' })
const activityModules = import.meta.glob<{ default: ComponentType }>('./*/Activity.tsx')

export const episodes: Episode[] = Object.values(metas).sort((a, b) => a.number - b.number)

export const episodeByNumber = (n: number) => episodes.find((e) => e.number === n)
export const latestEpisode = (): Episode | undefined => episodes[episodes.length - 1]

const cache = new Map<string, LazyExoticComponent<ComponentType>>()
export function activityFor(slug: string) {
  const load = activityModules[`./${slug}/Activity.tsx`]
  if (!load) return undefined
  if (!cache.has(slug)) cache.set(slug, lazy(load))
  return cache.get(slug)!
}

export const episodePath = (e: Pick<Episode, 'number'>) => `/ep/${e.number}`

export type { Episode } from './types'

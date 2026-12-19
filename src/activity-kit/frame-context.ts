import { createContext, useContext } from 'react'

export type FrameStep = {
  /** index of the step on screen, from 0 */
  step: number
  total: number
  label: string
  /** go to a step by index (the activity's onStep) */
  go: (index: number) => void
}

export const FrameContext = createContext<FrameStep | null>(null)

/** Inside an ActivityFrame: which step is showing and how to move. Null outside a frame. */
export const useFrameStep = () => useContext(FrameContext)

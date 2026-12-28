import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

/**
 * Some steps have several screens (build, run, results). The frame brings its top into view only when the
 * step changes, so this does the same when `screen` changes inside a step, and moves focus to the new title.
 */
export function useScreenTop(screen: string | number | boolean) {
  const reduce = useReducedMotion()
  const last = useRef(screen)
  useEffect(() => {
    if (last.current === screen) return
    last.current = screen
    const frame = document.getElementById('activity-name')?.closest('section')
    if (!frame) return
    const top = frame.getBoundingClientRect().top
    if (top < 0 || top > window.innerHeight * 0.35) frame.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    frame.querySelector<HTMLElement>('[data-step-title]')?.focus({ preventScroll: true })
  }, [screen, reduce])
}

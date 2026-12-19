import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { waveEnd, wavePath } from '../../lib/wave'

type Props = {
  /** 1 = noisy, 0 = tuned. Pass it to drive the wave yourself; leave it out to let it tune itself in view. */
  mess?: number
  /** when self-driven: keep tuning, untuning and tuning again */
  loop?: boolean
  /** seconds for one noisy → tuned pass */
  duration?: number
  width?: number
  height?: number
  stroke?: string
  /** colour of the answer dot's centre */
  dotInk?: string
  strokeWidth?: number
  className?: string
}

/**
 * The finetuned wave as a drawing: noisy on the left, tuning into one clean line that lands on the answer dot.
 * Decorative (aria-hidden). Respects reduced motion by showing the tuned wave.
 */
export function TuneWave({
  mess,
  loop = false,
  duration = 1.8,
  width = 600,
  height = 180,
  stroke = 'var(--color-orange)',
  dotInk = 'var(--color-night)',
  strokeWidth = 12,
  className = '',
}: Props) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const pathRef = useRef<SVGPathElement>(null)
  const dotRef = useRef<SVGCircleElement>(null)
  const coreRef = useRef<SVGCircleElement>(null)
  const driven = mess !== undefined
  const pad = strokeWidth * 1.6

  useEffect(() => {
    if (driven || !inView || reduce) return
    // Self-driven: draw straight into the SVG each frame instead of re-rendering React (it loops for as long as it's on screen).
    const draw = (v: number) => {
      const [x, y] = waveEnd(v, width, height, pad)
      pathRef.current?.setAttribute('d', wavePath(v, width, height, pad, 120))
      for (const c of [dotRef.current, coreRef.current]) {
        c?.setAttribute('cx', String(x))
        c?.setAttribute('cy', String(y))
      }
      coreRef.current?.style.setProperty('opacity', String(1 - v * 0.85))
    }
    let stopped = false
    let ctl: ReturnType<typeof animate> | undefined
    const run = (from: number, to: number, wait: number) => {
      if (stopped) return
      ctl = animate(from, to, {
        duration: to === 0 ? duration : duration * 0.6,
        delay: wait,
        ease: [0.65, 0, 0.35, 1],
        onUpdate: draw,
        onComplete: () => loop && run(to, to === 0 ? 1 : 0, to === 0 ? 1.6 : 0.4),
      })
    }
    run(1, 0, 0.2)
    return () => {
      stopped = true
      ctl?.stop()
    }
  }, [driven, inView, reduce, loop, duration, width, height, pad])

  // Self-driven waves start noisy (the effect takes over from there); reduced motion shows them tuned.
  const m = driven ? mess : reduce ? 0 : 1
  const [ex, ey] = waveEnd(m, width, height, pad)
  return (
    <svg ref={ref} viewBox={`0 0 ${width} ${height}`} className={className} aria-hidden fill="none" preserveAspectRatio="xMidYMid meet">
      <path ref={pathRef} d={wavePath(m, width, height, pad, 120)} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <circle ref={dotRef} cx={ex} cy={ey} r={strokeWidth * 1.05} fill={stroke} />
      <circle ref={coreRef} cx={ex} cy={ey} r={strokeWidth * 0.55} fill={dotInk} style={{ opacity: 1 - m * 0.85 }} />
    </svg>
  )
}

import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { Tuni } from '../brand/Tuni'
import { Reveal } from '../ui/Reveal'
import { ArrowRight } from '../ui/icons'

/**
 * What finetuned is: how every episode teaches. A story, an idea, your turn.
 * A line threads the three steps as you scroll: jittery at the start, calming down, then smooth, and it lands on
 * "Your turn". Phone: a column with the line down the left. Wide screens: a staircase climbing left to right.
 */
export function Beats() {
  const wrap = useRef<HTMLDivElement>(null)
  const b1 = useRef<HTMLSpanElement>(null)
  const b2 = useRef<HTMLSpanElement>(null)
  const b3 = useRef<HTMLSpanElement>(null)
  const thread = useThread(wrap, b1, b2, b3)

  return (
    <section aria-labelledby="beats-heading" className="overflow-hidden py-20 sm:py-28">
      <div className="container-ft">
        <Reveal className="max-w-3xl">
          <p className="label-accent">What is finetuned?</p>
          <h2 id="beats-heading" className="mt-3 text-h1">
            A story. An idea. <span className="text-accent-text">Your turn.</span>
          </h2>
        </Reveal>

        <div ref={wrap} className="relative mt-28">
          {thread}
          <ol className="relative grid gap-16 xl:flex xl:items-start xl:gap-[3%]">
            <Beat n={1} label="A story" line="We teach AI through stories, not lectures." badge={b1} className="xl:w-[34%]">
              <StoryVisual />
            </Beat>
            <Beat n={2} label="An idea" line="No jargon. One clear idea at a time." badge={b2} className="xl:mt-[64px] xl:w-[30%]">
              <IdeaVisual />
            </Beat>
            <Beat
              n={3}
              label="Your turn"
              line="Learn by doing, with a hands‑on activity."
              badge={b3}
              className="xl:mt-[128px] xl:w-[36%]"
              after={
                <Link to="/activities" className="btn btn-night btn-lg dark:![--btn-bg:var(--color-orange)] dark:![--btn-ink:var(--color-night)] dark:![--btn-depth:var(--color-orange-depth)]">
                  Try an activity <ArrowRight size={20} />
                </Link>
              }
            >
              <TurnVisual />
            </Beat>
          </ol>
        </div>
      </div>
    </section>
  )
}

function Beat({
  n,
  label,
  line,
  badge,
  className = '',
  after,
  children,
}: {
  n: number
  label: string
  line: string
  badge: RefObject<HTMLSpanElement | null>
  className?: string
  after?: ReactNode
  children: ReactNode
}) {
  const last = n === 3
  return (
    <li className={`relative ${className}`}>
      {/* phone: badge then label, on the line; wide: label left, badge right (the line steps in from above) */}
      <div className="flex items-center gap-3 xl:flex-row-reverse xl:justify-between">
        <span
          ref={badge}
          className={`relative z-20 grid size-12 shrink-0 place-items-center rounded-full font-display text-[1.5rem] font-bold ring-[6px] ring-bg ${
            last ? 'beat-badge-last bg-orange text-night' : 'bg-ink text-bg'
          }`}
          aria-hidden
        >
          {n}
        </span>
        <h3 className={`font-display text-[1.75rem] font-bold leading-none sm:text-[2rem] ${last ? 'text-accent-text' : ''}`}>{label}</h3>
      </div>
      <Reveal className="relative z-10 mt-5 pl-[60px] xl:pl-0">
        {children}
        <p className="mt-5 font-display text-[1.3rem] font-bold leading-tight sm:text-[1.45rem]">{line}</p>
        {after && <div className="mt-5">{after}</div>}
      </Reveal>
    </li>
  )
}

/* ------------------------------------------------------------------ the line */

type Pt = [number, number]

/** A triangle wave: the jitter at the start of the line. */
const zig = (v: number) => {
  const p = ((v % 1) + 1) % 1
  return p < 0.5 ? p * 4 - 1 : 3 - p * 4
}

/**
 * A line through the points: jittery for the first `noisy` segments, calming over the next one, then smooth.
 * Catmull-Rom between points; the jitter is offset along the line's normal.
 */
function threadPath(pts: Pt[], noisy: number, amp: number, wavelength: number) {
  const at = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))]
  const base: { p: Pt; fade: number }[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1])
    const steps = Math.max(8, Math.round(len / 3))
    for (let s = i === 0 ? 0 : 1; s <= steps; s++) {
      const t = s / steps
      const t2 = t * t
      const t3 = t2 * t
      const c = (k: 0 | 1) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)
      const fade = i < noisy ? 1 : i === noisy ? Math.pow(1 - t, 1.6) : 0
      base.push({ p: [c(0), c(1)], fade })
    }
  }
  let s = 0
  let d = ''
  for (let i = 0; i < base.length; i++) {
    const prev = base[Math.max(0, i - 1)].p
    const next = base[Math.min(base.length - 1, i + 1)].p
    if (i > 0) s += Math.hypot(base[i].p[0] - prev[0], base[i].p[1] - prev[1])
    const tx = next[0] - prev[0]
    const ty = next[1] - prev[1]
    const tl = Math.hypot(tx, ty) || 1
    const off = zig(s / wavelength) * amp * base[i].fade
    d += `${i ? 'L' : 'M'}${(base[i].p[0] + (-ty / tl) * off).toFixed(1)} ${(base[i].p[1] + (tx / tl) * off).toFixed(1)}`
  }
  return d
}

/** Offset of an element's centre inside `root`, ignoring transforms (so entrance animations don't skew it). */
function centreIn(el: HTMLElement, root: HTMLElement): Pt {
  let x = el.offsetWidth / 2
  let y = el.offsetHeight / 2
  let n: HTMLElement | null = el
  while (n && n !== root) {
    x += n.offsetLeft
    y += n.offsetTop
    n = n.offsetParent as HTMLElement | null
  }
  return [x, y]
}

type Geo = { w: number; h: number; d: string; top: number; height: number; wide: boolean }
type BadgeRef = RefObject<HTMLSpanElement | null>

/** Measures the three badges and draws the line through them, drawn in as the visitor scrolls. */
function useThread(wrap: RefObject<HTMLDivElement | null>, b1: BadgeRef, b2: BadgeRef, b3: BadgeRef) {
  const reduce = useReducedMotion()
  const [geo, setGeo] = useState<Geo | null>(null)

  useLayoutEffect(() => {
    const root = wrap.current
    if (!root) return
    const measure = () => {
      const els = [b1.current, b2.current, b3.current]
      if (els.some((e) => !e)) return
      const [a1, a2, a3] = els.map((e) => centreIn(e!, root))
      const wide = a2[0] - a1[0] > 120
      // the jittery lead-in: from the left margin above the first badge (wide), or from above it (phone)
      const lead: Pt[] = wide
        ? [
            [-120, a1[1] - 60],
            [a1[0] - 140, a1[1] - 60],
          ]
        : [
            [a1[0], a1[1] - 104],
            [a1[0], a1[1] - 52],
          ]
      // the smooth part: one gentle hump between the last two steps (wide)
      const mid: Pt = wide ? [(a2[0] + a3[0]) / 2, Math.min(a2[1], a3[1]) - 10] : [a2[0], (a2[1] + a3[1]) / 2]
      const d = threadPath([...lead, a1, a2, mid, a3], 2, wide ? 18 : 11, wide ? 30 : 26)
      const top = Math.min(lead[0][1], a1[1])
      setGeo({ w: root.offsetWidth, h: root.offsetHeight, d, top, height: Math.max(1, a3[1] - top), wide })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [wrap, b1, b2, b3])

  // Drawn from when the line's start comes up the screen until the last badge is just past the middle.
  const track = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 0.85', 'end 0.6'] })
  const drawn = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const [landed, setLanded] = useState(false)
  useMotionValueEvent(drawn, 'change', (v) => setLanded((was) => (was === v > 0.985 ? was : v > 0.985)))
  const done = landed || !!reduce

  // The last badge pops when the line lands on it.
  useEffect(() => {
    b3.current?.classList.toggle('is-landed', done)
  }, [done, b3])

  // Revealed by a clip that grows along the line's main direction (down on phones, right on wide screens).
  // Not stroke-dash: the jittery start is hundreds of tiny segments that double back, and Safari measures
  // dash lengths along those differently from getTotalLength, so pieces further down showed up too early.
  const path = useRef<SVGPathElement>(null)
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null)
  useLayoutEffect(() => {
    const b = path.current?.getBBox()
    const pad = 16 // room for the round caps and the stroke width
    setBox(b ? { x: b.x - pad, y: b.y - pad, w: b.width + pad * 2, h: b.height + pad * 2 } : null)
  }, [geo?.d])
  const clamp = (v: number) => Math.min(1, Math.max(0, v))
  const clipW = useTransform(drawn, (v) => (box ? (geo?.wide ? box.w * clamp(v) : box.w) : 0))
  const clipH = useTransform(drawn, (v) => (box ? (geo?.wide ? box.h : box.h * clamp(v)) : 0))
  const clipId = `beats-thread-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <>
      <div ref={track} className="pointer-events-none absolute inset-x-0" style={{ top: geo?.top ?? 0, height: geo?.height ?? 1 }} aria-hidden />
      {geo && (
        <svg className="pointer-events-none absolute left-0 top-0 overflow-visible" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} fill="none" aria-hidden>
          {!reduce && box && (
            <defs>
              <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                <motion.rect x={box.x} y={box.y} width={clipW} height={clipH} />
              </clipPath>
            </defs>
          )}
          <path
            ref={path}
            d={geo.d}
            stroke="var(--color-orange)"
            strokeWidth={geo.wide ? 11 : 8}
            strokeLinecap="round"
            strokeLinejoin="round"
            clipPath={!reduce && box ? `url(#${clipId})` : undefined}
            // until it's measured, hide it rather than flash the whole line
            opacity={reduce || box ? 1 : 0}
          />
        </svg>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ the drawings */

/** The light "stage" each drawing sits on, so the ink lines read in both themes. */
function Stage({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`relative h-[250px] overflow-hidden rounded-[28px] xl:h-[270px] ${className}`} style={{ boxShadow: '0 8px 0 var(--depth)' }} aria-hidden>
      {children}
    </div>
  )
}

/** A story: a cartoon screen with a play button, and Tuni peeking in, puzzled. */
function StoryVisual() {
  return (
    <Stage className="grid place-items-center bg-orange-soft px-6 dark:bg-[#E9E6F7]">
      <div className="w-full max-w-[340px]">
        <div className="rounded-[22px] bg-night p-2.5" style={{ boxShadow: '0 6px 0 #0E0D22' }}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#FFF4EA]">
            <span className="beat-peek absolute -bottom-[14%] right-[9%] block w-[30%]">
              <Tuni mood="confused" size={110} className="!w-full" />
            </span>
            <span className="beat-play absolute left-1/2 top-[44%] grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-orange" style={{ boxShadow: '0 4px 0 #D9530A' }}>
              <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="#1D1B3A">
                <path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5Z" />
              </svg>
            </span>
          </div>
        </div>
        <div className="mx-auto flex w-[44%] justify-between">
          <span className="h-3 w-7 rounded-b-xl bg-night" />
          <span className="h-3 w-7 rounded-b-xl bg-night" />
        </div>
      </div>
    </Stage>
  )
}

/** An idea: Tuni, learning, with a lit bulb. */
function IdeaVisual() {
  return (
    <Stage className="bg-white dark:bg-[#E9E6F7]">
      <div className="absolute bottom-6 left-1/2 w-[40%] max-w-[140px] -translate-x-[64%]">
        <Tuni mood="learning" size={140} className="!w-full" />
      </div>
      <svg viewBox="0 0 60 80" className="beat-glow absolute left-[58%] top-[16%] w-[64px]">
        {[
          [30, 2, 30, 8],
          [6, 12, 11, 16],
          [54, 12, 49, 16],
          [1, 32, 7, 32],
          [59, 32, 53, 32],
        ].map(([x1, y1, x2, y2]) => (
          <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#E0A410" strokeWidth={4} strokeLinecap="round" />
        ))}
        <path d="M30 12 C19 12 12 20 12 30 C12 38 17 42 20 47 L20 54 L40 54 L40 47 C43 42 48 38 48 30 C48 20 41 12 30 12 Z" fill="#FFC83D" stroke="#1D1B3A" strokeWidth={3.5} strokeLinejoin="round" />
        <rect x={21} y={57} width={18} height={6} rx={2} fill="#E9E6F7" stroke="#1D1B3A" strokeWidth={3} />
        <rect x={23} y={65} width={14} height={6} rx={2} fill="#E9E6F7" stroke="#1D1B3A" strokeWidth={3} />
      </svg>
    </Stage>
  )
}

/** Your turn: one card slides into a tray, a tick appears, Tuni is proud. Gentle idle motion only. */
function TurnVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const play = inView && !reduce
  const loop = { duration: 3.4, repeat: Infinity, repeatDelay: 0.8, times: [0, 0.15, 0.5, 0.8, 0.86, 1], ease: 'easeInOut' as const }

  return (
    <div ref={ref}>
      <Stage className="bg-orange !shadow-none">
        <div className="absolute inset-0 rounded-[28px]" style={{ boxShadow: 'inset 0 -8px 0 #D9530A' }} />
        <div className="absolute inset-x-5 bottom-7 top-5 rounded-[20px] bg-white" style={{ boxShadow: '0 5px 0 #D9530A' }}>
          {/* Sized in % of the card so the tray and Tuni never overlap, however narrow the phone. */}
          <div className="absolute bottom-[14%] left-[7%] aspect-[132/104] w-[52%] max-w-[150px] rounded-[18px] border-[3px] border-dashed border-night/30">
            <motion.span
              className="absolute -right-3 -top-3 z-10 grid size-9 place-items-center rounded-full bg-verdict-right text-white"
              initial={false}
              animate={play ? { scale: [0, 0, 0, 1, 1, 0], opacity: [0, 0, 0, 1, 1, 0] } : { scale: 1, opacity: 1 }}
              transition={play ? loop : { duration: 0 }}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5 10 17 19 7.5" />
              </svg>
            </motion.span>
            <motion.div
              className="absolute inset-x-[12%] inset-y-[16%] grid place-items-center rounded-[14px] border-[3px] border-night bg-cream"
              style={{ boxShadow: '0 4px 0 rgba(29,27,58,0.22)' }}
              initial={false}
              animate={play ? { x: [12, 12, 0, 0, 12, 12], y: [-70, -78, 0, 0, -70, -70], rotate: [6, 3, 0, 0, 6, 6], opacity: [1, 1, 1, 1, 0, 1] } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
              transition={play ? loop : { duration: 0 }}
            >
              <span className="h-2.5 w-[56%] rounded-full bg-night/25" />
            </motion.div>
          </div>
          <span className="beat-bob absolute bottom-[8%] right-[5%] block w-[30%] max-w-[112px]">
            <Tuni mood="proud" size={112} className="!w-full" />
          </span>
        </div>
      </Stage>
    </div>
  )
}

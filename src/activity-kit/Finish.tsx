import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Tuni } from '../components/brand/Tuni'
import { useEpisode, useFinish } from './context'
import { IconPlay, IconRestart } from './icons'
import { Stamp } from './Stamp'

type FinishProps = {
  /** "Do it again": pass useActivity's startOver */
  onAgain: () => void
  /** one short line under the title (≤ 20 words); defaults to a short well-done */
  message?: ReactNode
  /** a recap of what they did (score, their clues...) */
  children?: ReactNode
}

/**
 * The last step: marks the activity done in this browser (never in a demo), celebrates with Tuni and
 * confetti, and offers More activities, Watch the episode and Do it again.
 */
export function Finish({ onAgain, message, children }: FinishProps) {
  const episode = useEpisode()
  const finish = useFinish()
  useEffect(() => finish(), [finish])

  const watch = () => {
    const el = document.getElementById('the-episode')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else window.location.hash = 'the-episode'
  }

  return (
    <div className="relative">
      <Confetti />
      <div className="relative flex flex-col items-center text-center">
        <motion.div
          className="relative grid size-[210px] place-items-center"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
        >
          <Rays />
          <span aria-hidden className="absolute size-[150px] rounded-full bg-[var(--ak-tuni-stage)] shadow-[0_6px_0_var(--color-cream-depth)] dark:shadow-[0_6px_0_#000]" />
          <Tuni mood="proud" size={118} className="bob relative" />
          <span className="absolute -right-2 bottom-5">
            <Stamp tone="orange" rotate={-12} delay={0.55}>
              Done!
            </Stamp>
          </span>
        </motion.div>
        <h3 data-step-title tabIndex={-1} className="text-h1 mt-3 outline-none">
          You did it!
        </h3>
        <p className="mt-1 font-display text-[1.25rem] font-semibold text-accent-text">{episode.activity.name}</p>
        <p className="mt-3 max-w-md text-[1.08rem] leading-snug font-semibold text-ink-muted">{message ?? 'You learned it the best way there is: by doing it yourself.'}</p>
        {children && <div className="mt-6 w-full max-w-xl text-left">{children}</div>}
        <div className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <Link to="/activities" className="btn btn-lg rounded-full">
            More activities
          </Link>
          <button type="button" className="btn btn-night btn-lg rounded-full" onClick={watch}>
            {episode.youtubeId && <IconPlay size={18} />}
            {episode.youtubeId ? 'Watch the episode' : 'About the episode'}
          </button>
          <button type="button" className="btn btn-outline btn-lg rounded-full" onClick={onAgain}>
            <IconRestart size={20} />
            Do it again
          </button>
        </div>
      </div>
    </div>
  )
}

/* A slowly turning sunburst behind Tuni: solid wedges, no gradients. */
function Rays() {
  const n = 14
  return (
    <svg aria-hidden viewBox="-100 -100 200 200" className="ak-rays absolute inset-0 size-full">
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2
        const w = Math.PI / n / 1.6
        const p = (r: number, t: number) => `${(Math.cos(t) * r).toFixed(1)},${(Math.sin(t) * r).toFixed(1)}`
        return <polygon key={i} points={`${p(30, a - w * 0.4)} ${p(100, a - w)} ${p(100, a + w)} ${p(30, a + w * 0.4)}`} fill={i % 2 ? 'var(--ak-ray-2)' : 'var(--ak-ray-1)'} />
      })}
    </svg>
  )
}

/* Solid-colour pieces that burst once and fall. Brand colours only (no verdict green or pink), no gradients. */
const COLOURS = ['#FF6B1A', 'var(--ak-confetti-night)', '#2AA8F2', '#FFC83D', '#7B5CFF', '#FF6B1A', '#FFE3D1']
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}
const PIECES = Array.from({ length: 36 }, (_, i) => ({
  shape: i % 3,
  colour: COLOURS[i % COLOURS.length],
  x: (rand(i, 1) - 0.5) * 2 * (140 + rand(i, 2) * 280),
  up: -(110 + rand(i, 3) * 170),
  down: 260 + rand(i, 4) * 220,
  rotate: (rand(i, 5) - 0.5) * 720,
  size: 9 + rand(i, 6) * 9,
  delay: rand(i, 7) * 0.18,
}))

function Confetti() {
  const reduce = useReducedMotion()
  if (reduce) return null
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 z-10 flex justify-center">
      {PIECES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={
            p.shape === 2
              ? { width: 0, height: 0, borderLeft: `${p.size / 2}px solid transparent`, borderRight: `${p.size / 2}px solid transparent`, borderBottom: `${p.size}px solid ${p.colour}` }
              : { width: p.size, height: p.shape === 1 ? p.size * 0.55 : p.size, background: p.colour, borderRadius: p.shape === 0 ? '50%' : 3 }
          }
          initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.4 }}
          animate={{ x: p.x, y: [0, p.up, p.down], opacity: [0, 1, 1, 0], rotate: p.rotate, scale: 1 }}
          transition={{
            duration: 2,
            delay: 0.2 + p.delay,
            ease: [0.2, 0.7, 0.4, 1],
            y: { duration: 2, delay: 0.2 + p.delay, times: [0, 0.32, 1], ease: ['easeOut', 'easeIn'] },
            opacity: { duration: 2, delay: 0.2 + p.delay, times: [0, 0.08, 0.7, 1] },
          }}
        />
      ))}
    </div>
  )
}

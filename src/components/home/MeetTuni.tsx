import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Tuni, type TuniMood } from '../brand/Tuni'
import { Reveal } from '../ui/Reveal'

const MOODS: { mood: TuniMood; label: string; note: string }[] = [
  { mood: 'happy', label: 'Ready', note: 'Ready for examples!' },
  { mood: 'learning', label: 'Learning', note: 'Learning from examples…' },
  { mood: 'confused', label: 'Confused', note: 'Never seen this before.' },
  { mood: 'wrong', label: 'Wrong', note: 'Oops. Wrong guess.' },
  { mood: 'proud', label: 'Got it', note: 'Got it right!' },
]

/** Meet Tuni: a big stage, five moods to tap through. Cycles on its own until you take over. */
export function MeetTuni() {
  const [i, setI] = useState(0)
  const [touched, setTouched] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-15% 0px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (touched || !inView || reduce) return
    const id = window.setInterval(() => setI((v) => (v + 1) % MOODS.length), 2400)
    return () => window.clearInterval(id)
  }, [touched, inView, reduce])

  const choose = (n: number) => {
    setTouched(true)
    setI(n)
  }
  const m = MOODS[i]

  return (
    <section aria-labelledby="tuni-heading" className="bg-bg-alt py-20 sm:py-28">
      <div className="container-ft grid gap-8 md:grid-cols-[1fr_1.05fr] md:grid-rows-[1fr_auto_auto_1fr] md:gap-x-14 md:gap-y-0">
        {/* the stage */}
        <div ref={ref} className="relative order-2 mx-auto w-full max-w-[460px] md:col-start-2 md:row-span-4 md:row-start-1 md:self-center">
          <div className="relative aspect-[1/1.02] overflow-hidden rounded-[999px_999px_36px_36px] bg-orange-soft dark:bg-[#E9E6F7]" style={{ boxShadow: '0 10px 0 var(--depth)' }}>
            {/* sparkle ring */}
            <svg className="absolute inset-0 size-full text-orange/25" viewBox="0 0 100 100" aria-hidden>
              <circle cx="50" cy="56" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 4" />
            </svg>
            <button
              type="button"
              onClick={() => choose((i + 1) % MOODS.length)}
              className="absolute inset-x-0 bottom-[6%] mx-auto block w-[62%] rounded-[28px]"
              aria-label={`Tuni's mood: ${m.label}. Show the next mood.`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={m.mood}
                  initial={{ scale: 0.7, y: 30, opacity: 0, rotate: -6 }}
                  animate={{ scale: 1, y: 0, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.8, y: -10, opacity: 0, rotate: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 17 }}
                >
                  <Tuni mood={m.mood} size={300} className="!w-full" />
                </motion.div>
              </AnimatePresence>
            </button>
            {/* thought note */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={m.note}
                className="absolute left-1/2 top-[9%] -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-4 py-2 font-hand text-[1.25rem] font-bold leading-none text-night sm:text-[1.4rem]"
                style={{ boxShadow: '0 4px 0 rgba(29,27,58,0.2)' }}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                aria-live={touched ? 'polite' : undefined}
              >
                {m.note}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* words */}
        <div className="order-1 md:col-start-1 md:row-start-2">
          <Reveal>
            <p className="label-accent">Meet our AI</p>
            <h2 id="tuni-heading" className="mt-3 text-display">
              Meet <span className="text-accent-text">Tuni.</span>
            </h2>
            <p className="mt-5 max-w-md text-[1.2rem] font-bold leading-snug text-ink-muted">Tuni plays the AI in our stories, and never says a word. Tap through Tuni's moods.</p>
          </Reveal>
        </div>

        {/* mood picker */}
        <div className="order-3 md:col-start-1 md:row-start-3 md:self-start">
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2.5 max-md:justify-center md:mt-8" role="group" aria-label="Tuni's moods">
              {MOODS.map((x, n) => {
                const on = n === i
                return (
                  <button
                    key={x.mood}
                    type="button"
                    onClick={() => choose(n)}
                    aria-pressed={on}
                    className={`flex min-h-12 items-center gap-2 rounded-2xl border-2 py-1 pl-1.5 pr-4 font-extrabold transition-[transform,background-color,border-color] active:translate-y-[3px] ${
                      on ? 'border-orange bg-orange text-night' : 'border-line bg-surface text-ink hover:border-orange'
                    }`}
                    style={{ boxShadow: on ? '0 4px 0 #D9530A' : '0 4px 0 var(--depth)' }}
                  >
                    <span className="grid size-9 place-items-center overflow-hidden rounded-xl bg-white">
                      <Tuni mood={x.mood} size={30} />
                    </span>
                    {x.label}
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

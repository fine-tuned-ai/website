import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Tuni, type TuniMood } from '../characters/Tuni'
import { ArrowRight } from '../ui/icons'

const QUESTIONS = [
  { q: 'Autocorrect on your phone', ai: true, why: 'It predicts the word you meant from patterns in millions of sentences.' },
  { q: 'A calculator doing 24 × 7', ai: false, why: 'It follows fixed maths rules. It never learned anything from examples.' },
  { q: 'Face unlock', ai: true, why: 'It learned what your face looks like and checks for a match.' },
  { q: 'A fan on a timer', ai: false, why: 'It just switches off when the clock says so. No guessing involved.' },
  { q: 'The next video your app suggests', ai: true, why: 'It guesses what you will watch based on what you and people like you watched.' },
]

/** "AI or not?": a one-minute guessing game from the Instagram grid. */
export function AiOrNot() {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const done = i >= QUESTIONS.length
  const item = QUESTIONS[Math.min(i, QUESTIONS.length - 1)]
  const correct = picked !== null && picked === item.ai

  const choose = (v: boolean) => {
    if (picked !== null) return
    setPicked(v)
    if (v === item.ai) setScore((s) => s + 1)
  }
  const next = () => {
    setPicked(null)
    setI((n) => n + 1)
  }
  const reset = () => {
    setI(0)
    setPicked(null)
    setScore(0)
  }

  const mood: TuniMood = done ? (score >= 4 ? 'got-it' : 'learning') : picked === null ? 'happy' : correct ? 'got-it' : 'confused'

  return (
    <div className="panel grid items-center gap-8 bg-surface p-6 sm:p-10 md:grid-cols-[auto_1fr] lg:p-12" style={{ boxShadow: '0 8px 0 var(--depth)' }}>
      <div className="char-card mx-auto rounded-[24px] px-5 pb-3 pt-5 md:mx-0" aria-hidden>
        <Tuni mood={mood} tune={done ? score / QUESTIONS.length : (i + (picked !== null ? 1 : 0)) / QUESTIONS.length} size={170} />
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="tag tag-orange">AI or not?</span>
          <span className="text-sm font-extrabold text-ink-muted">{done ? 'Finished' : `Question ${i + 1} of ${QUESTIONS.length}`}</span>
        </div>

        <div className="mt-5 min-h-[13.5rem] sm:min-h-[12rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className="text-h2">
                  You got {score} of {QUESTIONS.length}.
                </p>
                <p className="mt-3 font-semibold text-ink-muted">
                  {score >= 4 ? 'Tuni is impressed. You can spot AI hiding in plain sight.' : 'Nice try. Season 1 is all about spotting AI in your day.'}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" className="btn" onClick={reset}>
                    Play again
                  </button>
                  <Link to="/seasons/is-that-ai" className="btn btn-outline">
                    Watch Season 1 <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
                <p className="eyebrow">Is this AI?</p>
                <p className="mt-2 text-h2">{item.q}</p>
                {picked === null ? (
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
                    <button type="button" className="btn btn-night" onClick={() => choose(true)}>
                      Yes, it's AI
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => choose(false)}>
                      Not AI
                    </button>
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
                    <p className="flex flex-wrap items-center gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-extrabold text-night"
                        style={{ background: correct ? '#2CCB8A' : '#FF4B6E', boxShadow: `0 4px 0 ${correct ? '#1F9E69' : '#D6304F'}` }}
                      >
                        {correct ? '✓ You got it right' : '✗ Not quite'}
                      </span>
                      <span className="font-extrabold">{item.ai ? 'It is AI.' : 'It is not AI.'}</span>
                    </p>
                    <p className="mt-3 font-semibold text-ink-muted">{item.why}</p>
                    <button type="button" className="btn btn-sm mt-5" onClick={next}>
                      {i === QUESTIONS.length - 1 ? 'See my score' : 'Next one'} <ArrowRight size={16} />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ExampleChip, NextBar, Stage, Stamp, StepHeader, TuniReaction, icons } from '../../activity-kit'
import { JOBS, KINDS, nameOf, type KindId } from './content'
import { Scene } from './Scene'
import { runsOf, solved, type StepProps } from './state'
import { useScreenTop } from './useScreenTop'

/** One job at a time: read it, pick a kind, run it, see what happens. */
export function Jobs({ state, setState, go }: StepProps) {
  const job = JOBS[state.at]
  const runs = runsOf(state, job.id)
  const last = runs[runs.length - 1]
  const open = state.open && !!last
  const [pick, setPick] = useState<KindId | ''>('')
  const [running, setRunning] = useState(false)
  useScreenTop(`${job.id}${open}`)

  useEffect(() => {
    if (!running || !pick) return
    const t = setTimeout(() => {
      setRunning(false)
      setPick('')
      setState((s) => ({ ...s, open: true, runs: { ...s.runs, [job.id]: [...runsOf(s, job.id), pick] } }))
    }, 1000)
    return () => clearTimeout(t)
  }, [running, pick, job.id, setState])

  const next = () => {
    if (state.at === JOBS.length - 1) return go(2)
    setState((s) => ({ ...s, at: s.at + 1, open: false }))
  }
  const count = `${job.who}, job ${state.at + 1} of ${JOBS.length}`

  if (open) {
    const right = last === job.answer
    const out = job.runs[last]
    return (
      <>
        <StepHeader title={job.asks}>{count}</StepHeader>
        <Stage>
          <div className="mx-auto max-w-md" aria-live="polite">
            <div className="relative">
              <Scene job={job.id} ran={last} />
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2">
                <Stamp key={last} tone={right ? 'right' : 'wrong'} size="md" rotate={-4}>
                  {right ? 'It works!' : out.heavy ? 'Not the best fit' : "Doesn't work"}
                </Stamp>
              </span>
              {last === 'gen' && (
                <span className={`absolute top-2.5 ${job.id === 'doorbell' || job.id === 'bus' ? 'right-2.5' : 'left-2.5'}`}>
                  <ExampleChip />
                </span>
              )}
            </div>
            <div className="mt-9 flex items-center gap-3">
              <TuniReaction mood={right ? 'proud' : 'wrong'} size={64} label="Tuni plays your app" />
              <div className="min-w-0 flex-1 rounded-[16px] bg-night px-4 py-3 text-white dark:ring-2 dark:ring-line">
                <p className="text-[0.95rem] font-bold opacity-80">Your app: {nameOf(last)}</p>
                <p className="font-display text-[1.2rem] leading-tight font-bold">{out.says}</p>
              </div>
            </div>
            <p className="mt-4 text-[1.1rem] leading-snug font-bold">{out.why}</p>
          </div>
        </Stage>
        <NextBar onNext={right ? next : () => setState((s) => ({ ...s, open: false }))} nextLabel={!right ? 'Try another kind' : state.at === JOBS.length - 1 ? 'See how you did' : 'Next job'} onBack={false} />
      </>
    )
  }

  return (
    <>
      <StepHeader title={job.asks}>{count}</StepHeader>
      <Stage>
        <div className="mx-auto max-w-md">
          <Scene job={job.id} />
          <p className="mt-3 text-[1.08rem] leading-snug font-semibold">
            <strong className="font-extrabold">You have:</strong> {job.have}.
          </p>
          <p className="mt-4 mb-2.5 font-display text-[1.25rem] leading-tight font-bold">Which kind fits best?</p>
          <div role="group" aria-label="Which kind fits best?" className="grid grid-cols-2 gap-3">
            {KINDS.map((k) => {
              const tried = runs.includes(k.value)
              const on = pick === k.value
              return (
                <button
                  key={k.value}
                  type="button"
                  aria-pressed={on}
                  disabled={tried || running}
                  onClick={() => setPick(k.value)}
                  className={`flex min-h-[4.4rem] flex-col items-center justify-center rounded-[16px] px-2 text-center font-display text-[1.1rem] leading-tight font-bold transition-colors ${on ? 'bg-orange text-night shadow-[0_5px_0_var(--color-orange-depth)]' : 'bg-[var(--ak-card)] text-[var(--ak-card-ink)] shadow-[0_5px_0_var(--ak-card-depth)] ring-2 ring-[var(--ak-card-line)]'} ${tried ? 'line-through opacity-45' : ''}`}
                >
                  {k.label}
                  {k.hint && <span className="font-sans text-[0.92rem] font-bold opacity-80">{k.hint}</span>}
                </button>
              )
            })}
          </div>
        </div>
      </Stage>
      <div className="mt-6 flex flex-col items-center gap-2">
        <button type="button" disabled={!pick || running} onClick={() => setRunning(true)} className={`btn btn-lg w-full max-w-md rounded-full btn-orange ${pick ? '' : 'opacity-40'}`}>
          {running ? (
            <motion.span animate={{ opacity: [1, 0.35, 1] }} transition={{ duration: 0.6, repeat: Infinity }}>
              Running…
            </motion.span>
          ) : (
            <>
              <icons.IconPlay size={20} /> Run it
            </>
          )}
        </button>
        {!pick && <p className="text-[1rem] font-semibold text-ink-muted">{runs.length && !solved(state, state.at) ? 'Pick another kind.' : 'Pick a kind first.'}</p>}
      </div>
    </>
  )
}

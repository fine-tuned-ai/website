import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { useEpisode, useResetCount } from './context'
import { FrameContext, useFrameStep, type FrameStep } from './frame-context'
import { IconArrowLeft, IconArrowRight, IconPrinter, IconRestart } from './icons'
import { printSheet, usePrintSheetPresent } from './printing'

type FrameProps = {
  /** one short label per step, e.g. ['Learn', 'Spot', 'Sort', 'Reveal', 'Done'] */
  steps: readonly string[]
  /** index of the step on screen */
  step: number
  /** furthest step the visitor has reached; steps up to it can be revisited. Defaults to `step`. */
  reached?: number
  /** called with a step index when the visitor picks a step (back button, progress bar) */
  onStep: (index: number) => void
  /** called after the visitor confirms "Start over" (pass useActivity's startOver) */
  onStartOver: () => void
  /** show "Print worksheet" even without a PrintSheet on the page */
  printable?: boolean
  /** the current step's content */
  children: ReactNode
}

/**
 * The shell around every activity: name, step progress, Start over, Print worksheet, and an animated
 * change between steps. Render only the current step inside it.
 */
export function ActivityFrame({ steps, step, reached = step, onStep, onStartOver, printable, children }: FrameProps) {
  const episode = useEpisode()
  const resets = useResetCount()
  const reduce = useReducedMotion()
  const hasSheet = usePrintSheetPresent()
  const [confirming, setConfirming] = useState(false)
  const rootRef = useRef<HTMLElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const focusNext = useRef(false)
  const furthest = Math.max(reached, step)

  // Which way the steps slide: forward slides left, back slides right.
  const [prev, setPrev] = useState(step)
  const [dir, setDir] = useState(1)
  if (step !== prev) {
    setPrev(step)
    setDir(step > prev ? 1 : -1)
  }

  // On a step change (never on first load), bring the frame's top into view and move focus to the new step.
  const lastStep = useRef(step)
  useEffect(() => {
    if (lastStep.current === step) return
    lastStep.current = step
    focusNext.current = true
    const el = rootRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top
    if (top < 0 || top > window.innerHeight * 0.35) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [step, reduce])

  // After a start over (the frame's button or Finish's "Do it again"), always bring the frame's top into
  // view and move focus to the first step's title, so the fresh start is plain to see.
  const lastResets = useRef(resets)
  useEffect(() => {
    if (lastResets.current === resets) return
    lastResets.current = resets
    focusNext.current = true
    rootRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [resets, reduce])

  const ctx = useMemo<FrameStep>(() => ({ step, total: steps.length, label: steps[step] ?? '', go: onStep }), [step, steps, onStep])

  return (
    <FrameContext.Provider value={ctx}>
      <section
        ref={rootRef}
        aria-labelledby="activity-name"
        className="scroll-mt-24 rounded-[28px] bg-surface text-ink shadow-[0_8px_0_var(--color-depth)] dark:ring-2 dark:ring-line"
      >
        <header className="px-4 pt-4 sm:px-6 sm:pt-5 md:px-8">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="tag tag-orange shrink-0" aria-hidden>
              Ep {episode.number}
            </span>
            <h2 id="activity-name" className="min-w-0 flex-1 truncate font-display text-[1.2rem] leading-tight font-bold sm:text-[1.4rem]">
              <span className="sr-only">Episode {episode.number} activity: </span>
              {episode.activity.name}
            </h2>
            <div className="flex shrink-0 gap-1.5">
              {(printable || hasSheet) && (
                <IconButton onClick={printSheet} label="Print worksheet">
                  <IconPrinter size={20} />
                </IconButton>
              )}
              <IconButton onClick={() => setConfirming(true)} label="Start over">
                <IconRestart size={20} />
              </IconButton>
            </div>
          </div>
          <Progress steps={steps} step={step} furthest={furthest} onStep={onStep} />
        </header>

        <div ref={bodyRef} className="relative overflow-x-clip px-3 pt-4 pb-5 sm:px-6 sm:pb-7 md:px-8 md:pt-6 md:pb-9">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              // a new key on start over too, so the step's own short-lived state (timers, shakes) starts fresh
              key={`${resets}:${step}`}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 36 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -36 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={(definition) => {
                // only when the new step has finished coming in (an old step finishing its exit also lands here)
                if (definition !== 'center' || !focusNext.current) return
                focusNext.current = false
                bodyRef.current?.querySelector<HTMLElement>('[data-step-title]')?.focus({ preventScroll: true })
              }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ConfirmDialog
        open={confirming}
        title="Start over?"
        confirmLabel="Yes, start over"
        onClose={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false)
          onStartOver()
        }}
      >
        This clears everything you did here and takes you back to step 1.
      </ConfirmDialog>
    </FrameContext.Provider>
  )
}

function IconButton({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className="grid size-11 place-items-center rounded-full bg-surface-2 text-ink-muted transition-[color,background-color,transform] hover:bg-orange-soft hover:text-night active:scale-95 dark:hover:bg-orange/25 dark:hover:text-ink"
    >
      {children}
    </button>
  )
}

/** Compact step progress: a bar per step; the current one grows into a pill with its name. Visited steps are buttons. */
function Progress({ steps, step, furthest, onStep }: { steps: readonly string[]; step: number; furthest: number; onStep: (i: number) => void }) {
  return (
    <nav aria-label="Activity steps" className="mt-2.5">
      <ol className="flex items-center gap-1 sm:gap-1.5">
        {steps.map((label, i) => {
          const current = i === step
          const done = i < furthest && !current
          const open = i <= furthest && !current
          const name = `Step ${i + 1} of ${steps.length}: ${label}`
          const visual = current ? (
            <motion.span
              layoutId="ak-progress-current"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              className="flex h-8 w-full items-center justify-center gap-1.5 overflow-hidden rounded-full bg-orange px-3 text-[0.9rem] font-extrabold whitespace-nowrap text-night shadow-[0_3px_0_var(--color-orange-depth)]"
            >
              <span className="opacity-60">{i + 1}</span>
              <span className="truncate">{label}</span>
            </motion.span>
          ) : (
            <span
              className={[
                'block h-2.5 w-full rounded-full transition-[height,background-color]',
                done ? 'bg-orange group-hover:h-4' : i <= furthest ? 'bg-orange/50 group-hover:h-4' : 'bg-line',
              ].join(' ')}
            />
          )
          return (
            <li key={label} className={`ak-seg min-w-0 ${current ? 'grow-[3.4] sm:grow-[2.4]' : 'grow'} basis-0`}>
              {open ? (
                <button type="button" onClick={() => onStep(i)} aria-label={`${name}${done ? ', done' : ''}. Go back to it`} title={label} className="group flex h-11 w-full items-center rounded-full">
                  {visual}
                </button>
              ) : (
                <span aria-current={current ? 'step' : undefined} aria-label={`${name}${current ? ', you are here' : ''}`} className="flex h-11 w-full items-center">
                  {visual}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/* ------------------------------------------------------------------ */

type StepHeaderProps = {
  title: ReactNode
  /** the one-line instruction under the title (keep it under 15 words) */
  children?: ReactNode
  /** a small label above the title, e.g. "Bonus". None by default: the frame's progress already shows the step. */
  eyebrow?: ReactNode
  /** a picture above the title, e.g. a TuniReaction */
  art?: ReactNode
}

/** The top of a step: a short title and one line saying what to do. Centred. */
export function StepHeader({ title, children, eyebrow, art }: StepHeaderProps) {
  return (
    <header className="mx-auto mb-5 max-w-2xl text-center md:mb-7">
      {art && <div className="mb-2 flex justify-center">{art}</div>}
      {eyebrow && <p className="label-accent mb-1">{eyebrow}</p>}
      <h3 data-step-title tabIndex={-1} className="text-h2 outline-none">
        {title}
      </h3>
      {children && <div className="mx-auto mt-2 max-w-xl text-[1.05rem] leading-snug font-semibold text-balance text-ink-muted md:text-[1.15rem]">{children}</div>}
    </header>
  )
}

/* ------------------------------------------------------------------ */

type NextBarProps = {
  onNext: () => void
  nextLabel?: ReactNode
  /** the next button can't be pressed yet; say why in `hint` */
  disabled?: boolean
  /** shown under the buttons while disabled, e.g. "Tap 2 clue words to go on" */
  hint?: ReactNode
  /** defaults to the previous step inside an ActivityFrame; pass false to hide */
  onBack?: (() => void) | false
  backLabel?: string
  /** a quiet extra action under the bar, e.g. { label: 'Skip to the end', onClick } */
  secondary?: { label: string; onClick: () => void }
}

/** The bottom of a step: a round Back and a big Next, with a hint while Next is disabled. */
export function NextBar({ onNext, nextLabel = 'Next', disabled, hint, onBack, backLabel = 'Back', secondary }: NextBarProps) {
  const frame = useFrameStep()
  const hintId = useId()
  const back = onBack === false ? undefined : (onBack ?? (frame && frame.step > 0 ? () => frame.go(frame.step - 1) : undefined))
  return (
    <div className="mx-auto mt-7 max-w-xl md:mt-9">
      <div className="flex items-center gap-3">
        {back && (
          <button type="button" onClick={back} aria-label={backLabel} title={backLabel} className="btn btn-outline size-14 shrink-0 rounded-full p-0">
            <IconArrowLeft size={22} />
          </button>
        )}
        <button
          type="button"
          onClick={onNext}
          disabled={disabled}
          aria-describedby={disabled && hint ? hintId : undefined}
          className="btn btn-lg min-w-0 flex-1 rounded-full text-center whitespace-normal disabled:bg-surface-2 disabled:text-ink-muted disabled:opacity-100 disabled:shadow-[0_5px_0_var(--color-depth)]"
        >
          {nextLabel}
          <IconArrowRight size={22} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {disabled && hint && (
          <motion.p
            id={hintId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 text-center text-[0.98rem] font-bold text-ink-muted"
          >
            {hint}
          </motion.p>
        )}
      </AnimatePresence>
      {secondary && (
        <p className="mt-2 text-center">
          <button
            type="button"
            onClick={secondary.onClick}
            className="min-h-11 px-2 text-[0.98rem] font-bold text-ink-muted underline decoration-2 underline-offset-4 hover:text-ink"
          >
            {secondary.label}
          </button>
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */

type ConfirmDialogProps = {
  open: boolean
  title: ReactNode
  children?: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onClose: () => void
}

/** A small "are you sure?" dialog (native <dialog>: focus is trapped, Esc closes). */
export function ConfirmDialog({ open, title, children, confirmLabel = 'Yes', cancelLabel = 'Cancel', onConfirm, onClose }: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      className="m-auto w-[min(92vw,28rem)] rounded-[28px] bg-surface p-0 text-ink shadow-[0_8px_0_var(--color-night-depth)] backdrop:bg-night/70 dark:ring-2 dark:ring-line"
    >
      <div className="p-6 md:p-8">
        <h2 id={titleId} className="text-h3">
          {title}
        </h2>
        {children && <p className="mt-3 font-semibold text-ink-muted">{children}</p>}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" className="btn btn-outline" onClick={onClose} autoFocus>
            {cancelLabel}
          </button>
          <button type="button" className="btn btn-night" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}

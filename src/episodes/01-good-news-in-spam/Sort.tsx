import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ChoiceButtons, MessageCard, NextBar, PhoneFrame, Ping, Stamp, StepHeader, Tally, icons, type Choice } from '../../activity-kit'
import { FOLDER, TESTS, type Folder, type TestId } from './content'
import { PHONE_HEIGHT } from './Mail'
import { nextUnsorted, type StepProps } from './state'

// Spam and Inbox look the same: neither answer should look like the "right" one.
const OPTIONS: Choice<Folder>[] = [
  { value: 'spam', label: 'Spam', key: 's', tone: 'plain', icon: <icons.IconBin size={24} /> },
  { value: 'inbox', label: 'Inbox', key: 'i', tone: 'plain', icon: <icons.IconInbox size={24} /> },
]

/** Step 2: four new messages arrive one at a time. The visitor is the filter: Spam or Inbox? No answers yet. */
export function Sort({ state, setState, go }: StepProps) {
  const at = nextUnsorted(state.guesses)
  // the message just sorted stays on screen for a moment (stamped), then flies to its folder
  const [landing, setLanding] = useState<{ index: number; folder: Folder } | null>(null)
  // the last message sorted, which "Undo" puts back (until the next sort)
  const [last, setLast] = useState<TestId | null>(null)
  const shown = landing ? landing.index : at
  const current = TESTS[shown] as (typeof TESTS)[number] | undefined
  const sorted = TESTS.filter((t) => state.guesses[t.id]).length
  const allSorted = sorted === TESTS.length && !landing
  const count = (f: Folder) => TESTS.filter((t) => state.guesses[t.id] === f).length

  const choose = (folder: Folder) => {
    if (!current || landing) return
    setState((s) => ({ ...s, guesses: { ...s.guesses, [current.id]: folder } }))
    setLanding({ index: shown, folder })
    setLast(current.id)
  }

  const undo = () => {
    if (!last || landing) return
    setState((s) => {
      const { [last]: _taken, ...guesses } = s.guesses
      return { ...s, guesses }
    })
    setLast(null)
  }

  useEffect(() => {
    if (!landing) return
    const t = setTimeout(() => setLanding(null), 650)
    return () => clearTimeout(t)
  }, [landing])

  return (
    <>
      <StepHeader title="You're the filter">4 new messages. Spam or Inbox? You decide.</StepHeader>

      <div className="mx-auto max-w-[380px]">
        <PhoneFrame lockScreen={{ time: '9:05', date: 'Saturday' }} label="A phone's lock screen with a new message" height={PHONE_HEIGHT}>
          <div className="min-h-[188px]">
            <AnimatePresence mode="popLayout" initial={false}>
              {current && !allSorted ? (
                <motion.div
                  key={current.id}
                  initial={{ y: -70, opacity: 0, scale: 0.9 }}
                  animate={{ y: 0, opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 22, delay: 0.1 } }}
                  exit={{
                    x: state.guesses[current.id] === 'inbox' ? 340 : -340,
                    rotate: state.guesses[current.id] === 'inbox' ? 10 : -10,
                    opacity: 0,
                    transition: { duration: 0.35, ease: [0.55, 0, 0.75, 0.3] },
                  }}
                >
                  <div className="mb-2.5 flex justify-center">
                    <Ping />
                  </div>
                  <MessageCard
                    app="mail"
                    avatar={current.id}
                    time="now"
                    body={current.text}
                    stamp={
                      landing ? (
                        <Stamp tone={landing.folder === 'spam' ? 'night' : 'orange'} rotate={landing.folder === 'spam' ? -9 : 7}>
                          {FOLDER[landing.folder]}
                        </Stamp>
                      ) : undefined
                    }
                  />
                </motion.div>
              ) : (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="pt-6 text-center">
                  <p className="font-display text-[1.6rem] font-bold">All 4 sorted</p>
                  <p className="mt-1 font-bold opacity-75">Let's see how you did.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {/* the two folders on the phone, counting up as messages land */}
          <div className="mt-2 grid grid-cols-2 gap-2" aria-hidden>
            {(['spam', 'inbox'] as const).map((f) => (
              <span
                key={f}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[var(--ak-card)] py-1.5 text-[0.92rem] font-extrabold text-[var(--ak-card-ink)] ring-2 ring-[var(--ak-card-line)]"
              >
                {f === 'spam' ? <icons.IconBin size={16} /> : <icons.IconInbox size={16} />}
                {FOLDER[f]}
                <motion.span
                  key={count(f)}
                  initial={{ scale: count(f) ? 1.8 : 1 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 12 }}
                  className="grid h-6 min-w-6 place-items-center rounded-full bg-orange px-1 text-night"
                >
                  {count(f)}
                </motion.span>
              </span>
            ))}
          </div>
        </PhoneFrame>

        <div className="mt-6">
          {!allSorted && (
            <>
              <div className="mb-3 flex items-center justify-between gap-3 px-1">
                <p className="font-display text-[1.15rem] font-bold">{Math.min(shown + 1, TESTS.length)} of 4</p>
                <Tally count={sorted} max={TESTS.length} label={`${sorted} of ${TESTS.length} sorted`} />
              </div>
              <ChoiceButtons label={current ? `Message ${current.id}` : 'Message'} options={OPTIONS} value={landing?.folder ?? null} onChoose={choose} disabled={!!landing} shortcuts />
            </>
          )}
          <p className="mt-2 min-h-11 text-center">
            {last && !landing && (
              <button
                type="button"
                onClick={undo}
                aria-label={`Undo: put message ${last} back`}
                className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[0.98rem] font-bold text-ink-muted underline decoration-2 underline-offset-4 hover:text-ink"
              >
                <icons.IconRestart size={16} />
                Undo
              </button>
            )}
          </p>
          <p className="sr-only" aria-live="polite">
            {landing ? `Moved to ${FOLDER[landing.folder]}.` : current && !allSorted ? `New message ${current.id}: ${current.text}` : 'All 4 sorted.'}
          </p>
        </div>
      </div>

      <NextBar onNext={() => go(2)} nextLabel="See how you did" disabled={!allSorted} hint="Sort all 4 to go on." />
    </>
  )
}

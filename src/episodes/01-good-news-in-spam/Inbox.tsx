import { AnimatePresence, motion } from 'framer-motion'
import { useId, useRef, useSyncExternalStore } from 'react'
import { NextBar, PhoneFrame, StepHeader, TuniReaction, icons } from '../../activity-kit'
import { FOLDER, NOTICE, TIMES, inFolder, type Folder } from './content'
import { MailBar, MailItem, PHONE_HEIGHT } from './Mail'
import type { StepProps } from './state'

const FOLDERS: Folder[] = ['inbox', 'spam']

// Desktop shows both folders side by side, so Spam is already in view there.
const WIDE = '(min-width: 1024px)'
const subscribe = (fn: () => void) => {
  const m = window.matchMedia(WIDE)
  m.addEventListener('change', fn)
  return () => m.removeEventListener('change', fn)
}
const useWide = () => useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => false)

/** Step 1: a phone's mail, already sorted with the right answers. Look in both folders, especially Spam. */
export function Inbox({ state, setState, go }: StepProps) {
  const wide = useWide()
  const seen = state.seenSpam || wide
  const open = (tab: Folder) => setState((s) => ({ ...s, tab, seenSpam: s.seenSpam || tab === 'spam' }))
  const toggle = (chip: string) => setState((s) => ({ ...s, noticed: s.noticed.includes(chip) ? s.noticed.filter((c) => c !== chip) : [...s.noticed, chip] }))

  return (
    <>
      <StepHeader title="Your mail" art={<TuniReaction mood="happy" size={44} label="Tuni, playing the spam filter" />}>
        12 messages, already sorted with the right answers. Look at what's in Spam.
      </StepHeader>

      {/* Phones and tablets: one phone, two folders to switch between */}
      <div className="lg:hidden">
        <PhoneFrame label="A phone's mail app" height={PHONE_HEIGHT}>
          <Tabs tab={state.tab} onTab={open} nudge={!state.seenSpam} />
        </PhoneFrame>
      </div>

      {/* Desktop: both folders side by side, each phone the same size as on every other step */}
      <div className="hidden justify-center gap-8 lg:flex">
        {FOLDERS.map((f) => (
          <div key={f} className="w-[380px]">
            <PhoneFrame label={`A phone's mail app: ${FOLDER[f]}`} height={PHONE_HEIGHT}>
              <MailBar folder={f} count={inFolder(f).length} />
              <List folder={f} />
            </PhoneFrame>
          </div>
        ))}
      </div>

      <AnimatePresence initial={false}>{seen && <Notice key="notice" noticed={state.noticed} onToggle={toggle} />}</AnimatePresence>

      <NextBar onNext={() => go(1)} nextLabel="I'm ready" disabled={!seen} hint="Open Spam first." onBack={false} />
    </>
  )
}

function List({ folder }: { folder: Folder }) {
  return (
    <ul className="space-y-2" aria-label={FOLDER[folder]}>
      {inFolder(folder).map((e, i) => (
        <li key={e.n}>
          <MailItem text={e.text} time={TIMES[i] ?? ''} />
        </li>
      ))}
    </ul>
  )
}

/** The mail app's folder tabs (arrow keys move between them), with a nudge on Spam until it is opened. */
function Tabs({ tab, onTab, nudge }: { tab: Folder; onTab: (f: Folder) => void; nudge: boolean }) {
  const id = useId()
  const refs = useRef<Record<Folder, HTMLButtonElement | null>>({ inbox: null, spam: null })
  return (
    <>
      <div
        role="tablist"
        aria-label="Mail folders"
        className="mb-3 grid grid-cols-2 gap-1 rounded-[18px] bg-[var(--ak-card)] p-1 shadow-[0_3px_0_var(--ak-card-depth)] ring-2 ring-[var(--ak-card-line)]"
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
          e.preventDefault()
          const next = tab === 'inbox' ? 'spam' : 'inbox'
          onTab(next)
          refs.current[next]?.focus()
        }}
      >
        {FOLDERS.map((f) => {
          const on = tab === f
          return (
            <button
              key={f}
              ref={(el) => {
                refs.current[f] = el
              }}
              id={`${id}-${f}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`${id}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => onTab(f)}
              className={`relative flex min-h-12 items-center justify-center gap-2 rounded-[14px] font-display text-[1.1rem] font-bold transition-colors ${on ? 'text-night' : 'text-[var(--ak-card-muted)] hover:text-[var(--ak-card-ink)]'}`}
            >
              {on && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-[14px] bg-orange" transition={{ type: 'spring', stiffness: 480, damping: 36 }} />}
              <span className="relative" aria-hidden>
                {f === 'spam' ? <icons.IconBin size={18} /> : <icons.IconInbox size={18} />}
              </span>
              <span className="relative">{FOLDER[f]}</span>
              <span className={`relative grid h-6 min-w-6 place-items-center rounded-full px-1 font-sans text-[0.8rem] font-extrabold ${on ? 'bg-night text-white' : 'bg-ink/10'}`}>
                {inFolder(f).length}
              </span>
              {f === 'spam' && nudge && (
                <span aria-hidden className="absolute -top-1 -right-1 grid size-4 place-items-center">
                  <motion.span
                    className="absolute inset-0 rounded-full bg-orange"
                    animate={{ scale: [1, 2.4], opacity: [0.8, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <span className="relative size-3 rounded-full bg-orange ring-2 ring-[var(--ak-card)]" />
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${tab}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} initial={{ opacity: 0, x: tab === 'spam' ? 24 : -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <List folder={tab} />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}

/** Optional and light, once Spam has been seen: one tap on what the spam ones share. Any answer is a good one. */
function Notice({ noticed, onToggle }: { noticed: string[]; onToggle: (chip: string) => void }) {
  return (
    <motion.section
      aria-labelledby="notice-q"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto mt-7 max-w-xl text-center"
    >
      <h4 id="notice-q" className="font-display text-[1.2rem] leading-tight font-bold">
        What do the spam ones have in common?
      </h4>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {NOTICE.map((chip) => {
          const on = noticed.includes(chip)
          return (
            <motion.button
              key={chip}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(chip)}
              whileTap={{ scale: 0.94 }}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-extrabold transition-colors ${on ? 'bg-orange text-night shadow-[0_3px_0_var(--color-orange-depth)]' : 'bg-surface-2 text-ink ring-2 ring-line hover:ring-orange'}`}
            >
              {on && <icons.IconCheck size={16} />}
              {chip}
            </motion.button>
          )
        })}
      </div>
      <p className="mt-3 min-h-7 font-bold text-accent-text" aria-live="polite">
        {noticed.length > 0 ? 'Good eye! Spam usually looks like that.' : ''}
      </p>
    </motion.section>
  )
}

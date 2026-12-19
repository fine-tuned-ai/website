import { LayoutGroup, motion } from 'framer-motion'
import { Explain, NextBar, PhoneFrame, Score, StepHeader, TapText, TuniReaction, icons } from '../../activity-kit'
import { A_SPAM_WORDS, FOLDER, TESTS, type Folder, type Test } from './content'
import { MailBar, MailRow, PHONE_HEIGHT } from './Mail'
import { scoreOf, type State, type StepProps } from './state'

/** Step 3: the phone shows where each message went, right or wrong. Then the twist: A is real news that looks like spam. */
export function Check({ state, setState, go }: StepProps) {
  const { guesses, rescued } = state
  const score = scoreOf(guesses)
  const fooled = guesses.A === 'spam'
  const where = (t: Test): Folder | undefined => (t.id === 'A' && rescued ? 'inbox' : guesses[t.id])
  const rescue = () => setState((s) => ({ ...s, rescued: true }))
  const missed = TESTS.filter((t) => t.id !== 'A' && guesses[t.id] && guesses[t.id] !== t.answer)

  return (
    <>
      <StepHeader title="How did you do?" />

      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="mx-auto mb-6 flex max-w-md flex-col items-center gap-1 rounded-[24px] bg-[var(--ak-stage)] px-5 py-4 text-center"
      >
        <Score value={score} total={4} label="right" />
        <p className="text-[1.05rem] leading-snug font-bold">{scoreLine(guesses)}</p>
      </motion.div>

      {/* phones: the twist, the phone, then the why. Desktop: the phone on the left, everything else beside it. */}
      <div className="grid items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-x-10">
        <div className="order-2 mx-auto w-full max-w-[380px] lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <PhoneFrame label="Your mail, sorted by you" height={PHONE_HEIGHT}>
            <LayoutGroup>
              {(['inbox', 'spam'] as const).map((f, i) => {
                const here = TESTS.filter((t) => where(t) === f)
                return (
                  <section key={f} className={i ? 'mt-5' : ''} aria-label={`Your ${FOLDER[f]}`}>
                    <MailBar folder={f} count={here.length} />
                    <ul className="space-y-2.5">
                      {here.map((t) => (
                        <motion.li
                          key={t.id}
                          layoutId={`check-${t.id}`}
                          transition={{
                            type: 'spring',
                            stiffness: 260,
                            damping: 26,
                          }}
                        >
                          <Row test={t} folder={f} guess={guesses[t.id]} rescued={t.id === 'A' && rescued} onRescue={t.id === 'A' && fooled && !rescued ? rescue : undefined} />
                        </motion.li>
                      ))}
                      {here.length === 0 && <li className="ak-drop rounded-[16px] px-3 py-3 text-center text-[0.92rem] font-bold opacity-70">Empty</li>}
                    </ul>
                  </section>
                )
              })}
            </LayoutGroup>
          </PhoneFrame>
        </div>

        <div className="order-1 space-y-4 lg:col-start-2 lg:row-start-1 lg:pt-2">
          <Twist fooled={fooled} rescued={rescued} onRescue={rescue} />
          {missed.map((t) => (
            <p key={t.id} className="flex gap-3 px-1 text-[1.02rem] leading-snug font-semibold text-ink-muted">
              <Letter id={t.id} small />
              <span>
                <span className="sr-only">{t.id}: </span>
                <strong className="text-ink">{t.answer === 'spam' ? 'This one is spam.' : 'This one is real.'}</strong> {t.why}
              </span>
            </p>
          ))}
        </div>

        <div className="order-3 mt-2 space-y-5 lg:col-start-2 lg:row-start-2 lg:mt-0">
          <Explain>
            <p>No rules, just examples: a spam filter learns from millions of reported emails, the way you just did from 12.</p>
            <p>So it guesses. Usually right, sometimes wrong, like with Tanvi's invite.</p>
          </Explain>
        </div>
      </div>

      <NextBar onNext={() => go(3)} nextLabel="Finish" />
    </>
  )
}

function scoreLine(g: State['guesses']): string {
  const score = scoreOf(g)
  if (score === 4) return 'All 4! Even the tricky ones.'
  const missed = (ids: Test['id'][]) => ids.filter((id) => g[id] !== TESTS.find((t) => t.id === id)?.answer)
  const tricky = missed(['A', 'D'])
  const easy = missed(['B', 'C'])
  const parts = [
    tricky.length === 2 ? 'A and D are tricky ones.' : tricky.length ? `${tricky[0]} is a tricky one.` : '',
    easy.length ? `Have another look at ${easy.join(' and ')}.` : '',
  ].filter(Boolean)
  return `${score === 3 ? 'Nearly! ' : ''}${parts.join(' ')}`
}

function Letter({ id, small }: { id: string; small?: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-orange font-display font-bold text-night shadow-[0_2px_0_var(--color-orange-depth)] ${small ? 'size-7 text-[0.95rem]' : 'size-8 text-[1rem]'}`}
    >
      {id}
    </span>
  )
}

/** One of the four messages where you put it: a ✓ or ✗ in the corner, and on A (if it's in Spam) the "Not spam" button. */
function Row({ test, folder, guess, rescued, onRescue }: { test: Test; folder: Folder; guess?: Folder; rescued: boolean; onRescue?: () => void }) {
  const right = guess === test.answer
  return (
    <MailRow className="relative">
      <div className="flex gap-2.5 pr-5">
        <Letter id={test.id} />
        <div className="min-w-0 flex-1">
          {test.id === 'A' ? <TapText text={test.text} marked={A_SPAM_WORDS} /> : <p>{test.text}</p>}
          {test.id === 'A' && <p className="mt-1 text-[0.85rem] font-bold text-[var(--ak-card-muted)]">Spam examples used these words too.</p>}
        </div>
      </div>
      <span className="sr-only">
        Message {test.id}, in {FOLDER[folder]}: {rescued ? 'you moved it back' : right ? 'right' : 'wrong'}.
      </span>
      {rescued ? (
        <span
          aria-hidden
          className="absolute -top-2.5 -right-2 rounded-full bg-orange px-2 py-0.5 text-[0.75rem] font-extrabold tracking-wide text-night uppercase shadow-[0_2px_0_var(--color-orange-depth)]"
        >
          Rescued
        </span>
      ) : (
        <motion.span
          aria-hidden
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 15,
            delay: 0.3,
          }}
          className={`absolute -top-2.5 -right-2 grid size-7 place-items-center rounded-full text-white shadow-[0_2px_0_rgba(14,13,34,0.3)] ${right ? 'bg-verdict-right' : 'bg-verdict-wrong'}`}
        >
          {right ? <icons.IconCheck size={15} /> : <icons.IconCross size={14} />}
        </motion.span>
      )}
      {onRescue && (
        <div className="mt-2.5 border-t-2 border-dashed border-[var(--ak-card-line)] pt-2.5">
          <motion.button
            type="button"
            onClick={onRescue}
            whileTap={{ y: 3 }}
            aria-label="Not spam: move A to your Inbox"
            className="btn btn-sm rounded-full"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.6 }}
          >
            <icons.IconInbox size={18} />
            Not spam
          </motion.button>
        </div>
      )}
    </MailRow>
  )
}

/** The episode's turn, whichever way the visitor went: A is real news that looks like spam. */
function Twist({ fooled, rescued, onRescue }: { fooled: boolean; rescued: boolean; onRescue: () => void }) {
  const [mood, title, line] = !fooled
    ? (['proud', 'You spotted A!', "Tanvi's invite looked just like it, and it fooled her mother's spam filter. Real news can look like spam."] as const)
    : rescued
      ? (['happy', 'A is back in your Inbox', "That's what Tanvi did. Real news can look like spam."] as const)
      : (['wrong', 'A fooled you', "Just like Tanvi's invite fooled her mother's spam filter. It's real: send it back."] as const)
  return (
    <motion.section
      key={title}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      aria-live="polite"
      className="flex items-start gap-3 rounded-[24px] bg-orange-soft px-4 py-4 text-night sm:px-5 dark:bg-surface dark:text-ink dark:ring-2 dark:ring-orange/70"
    >
      <TuniReaction mood={mood} size={48} />
      <div className="min-w-0">
        <h4 className="font-display text-[1.35rem] leading-tight font-bold">{title}</h4>
        <p className="mt-1 text-[1.02rem] leading-snug font-semibold">{line}</p>
        {fooled && !rescued && (
          <button type="button" onClick={onRescue} className="btn btn-sm mt-3 rounded-full" aria-label="Not spam: move A to your Inbox">
            <icons.IconInbox size={18} />
            Not spam
          </button>
        )}
      </div>
    </motion.section>
  )
}

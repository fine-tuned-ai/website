import { AnimatePresence, motion } from 'framer-motion'
import { Finish, RealLifeRule, Segmented, Stamp, icons } from '../../activity-kit'
import { CLUE, QUESTION } from './content'
import { ADDS, FIRST, NEW, TOPS, countRight, failedLines, isRight, lineOf, mixed, saysSeven, type Meant, type Mix } from './digits'
import { NumberCard } from './Paper'
import { eyeScore, type StepProps } from './state'

/** Step 5: what they made, the question to keep, someone to try it on, and the bonus. */
export function Done({ state, setState, onAgain }: StepProps & { onAgain: () => void }) {
  const { tested } = state
  return (
    <Finish onAgain={onAgain} message="You wrote a rule for a seven, and saw how one messy number can break it.">
      <div className="space-y-4">
        <section aria-label="Your rule" className="rounded-[20px] bg-[var(--ak-stage)] px-5 py-4">
          <p className="font-display text-[1.2rem] leading-snug font-bold">Your seven has {listed(tested.map((id) => lineOf(id).text))}.</p>
          <p className="mt-2 text-[1.02rem] font-bold text-ink-muted">
            Your rule: {countRight(tested, FIRST) + countRight(tested, NEW)} of 18 · Your eyes: {eyeScore(state.eyes)} of 6
          </p>
        </section>

        <Bonus state={state} setState={setState} />

        <RealLifeRule title="The question to keep" lead={QUESTION}>
          <p>Not sure? {CLUE}</p>
        </RealLifeRule>

        <section className="rounded-[20px] border-2 border-line bg-surface px-4 py-4 shadow-[0_5px_0_var(--color-depth)] sm:px-5">
          <h4 className="flex items-center gap-3 font-display text-[1.25rem] leading-tight font-bold">
            <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-orange text-night shadow-[0_3px_0_var(--color-orange-depth)]">
              <icons.IconChat size={20} />
            </span>
            Try it on someone
          </h4>
          <p className="mt-2 text-[1.05rem] leading-snug font-bold">Ask someone at home to explain a seven in words. Then draw one that breaks their rule.</p>
        </section>
      </div>
    </Finish>
  )
}

const listed = (items: string[]) => (items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)
const nameOf = (m: Mix) => [m.meant, m.top, ...[...m.extras].sort()].join('-')

/** The bonus: build a number, stroke by stroke, that your own rule gets wrong. */
function Bonus({ state, setState }: Pick<StepProps, 'state' | 'setState'>) {
  const { mix, tested: rule, bonus, fooled } = state
  const d = mixed(mix)
  const yes = saysSeven(rule, d)
  const beaten = !isRight(rule, d)
  const failed = failedLines(rule, d)

  const change = (next: Mix) =>
    setState((s) => {
      const beats = !isRight(s.tested, mixed(next))
      const name = nameOf(next)
      return { ...s, mix: next, fooled: beats && !s.fooled.includes(name) ? [...s.fooled, name] : s.fooled }
    })
  const open = () => setState((s) => ({ ...s, bonus: true }))
  const toggle = (id: string) => change({ ...mix, extras: mix.extras.includes(id) ? mix.extras.filter((e) => e !== id) : [...mix.extras, id] })

  if (!bonus)
    return (
      <button type="button" onClick={open} className="btn btn-night btn-lg w-full rounded-full">
        Bonus: fool your own rule
      </button>
    )

  return (
    <section aria-label="Bonus" className="rounded-[24px] bg-[var(--ak-stage)] px-4 pt-4 pb-5">
      <h4 className="text-center font-display text-[1.4rem] leading-tight font-bold">Fool your own rule</h4>
      <p className="mt-1 text-center text-[1.02rem] leading-snug font-semibold text-ink-muted">Build a number your rule gets wrong.</p>

      <div className="mt-4 flex items-center justify-center gap-5">
        <span className="w-[116px] shrink-0">
          <NumberCard d={d} lit={beaten ? failed.flatMap((id) => [...lineOf(id).check(d).looked]) : undefined} />
        </span>
        <div className="w-[150px]" aria-live="polite">
          <p className="text-[1rem] leading-tight font-bold text-ink-muted">Your rule says</p>
          <p className="font-display text-[1.45rem] leading-tight font-bold">{yes ? 'Seven' : 'Not a seven'}</p>
          <div className="mt-2 min-h-10">
            <AnimatePresence mode="popLayout">
              {beaten ? (
                <Stamp key={nameOf(mix)} tone="orange" size="md" rotate={-5}>
                  Fooled!
                </Stamp>
              ) : (
                <motion.p key="right" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[0.98rem] leading-snug font-semibold">
                  And it's right. Change something.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <Segmented<Meant>
          label="What you're drawing"
          options={[
            { value: '7', label: 'A seven' },
            { value: '1', label: 'A one' },
          ]}
          value={mix.meant}
          onChange={(meant) => change({ meant, top: TOPS[meant][0].id, extras: [] })}
        />
        <p className="pt-1 text-center text-[0.98rem] font-extrabold">Line at the top</p>
        <Segmented label="Line at the top" options={TOPS[mix.meant].map((t) => ({ value: t.id, label: t.label }))} value={mix.top} onChange={(top) => change({ ...mix, top })} />
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          {ADDS[mix.meant].map((a) => {
            const on = mix.extras.includes(a.id)
            return (
              <button
                key={a.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(a.id)}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[0.98rem] font-extrabold transition-colors ${on ? 'bg-orange text-night shadow-[0_3px_0_var(--color-orange-depth)]' : 'bg-surface text-ink ring-2 ring-line hover:ring-orange'}`}
              >
                {on && <icons.IconCheck size={15} />}
                {a.label}
              </button>
            )
          })}
        </div>
      </div>
      {fooled.length > 0 && <p className="mt-4 text-center font-bold text-accent-text">{fooled.length === 1 ? '1 number has fooled your rule. Find another?' : `${fooled.length} numbers have fooled your rule.`}</p>}
    </section>
  )
}

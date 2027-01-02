import { Finish, icons } from '../../activity-kit'
import { JOBS, RINGS } from './content'
import { RingRecord } from './Record'
import { firstTry, type State } from './state'

/** The score, and which of the four kinds are solid. */
export function Done({ state, onAgain }: { state: State; onAgain: () => void }) {
  const score = JOBS.filter((_, i) => firstTry(state, i)).length
  const got = RINGS.map((r) => JOBS.every((j, i) => j.answer !== r.kind || firstTry(state, i)))
  return (
    <Finish onAgain={onAgain} message={`You got ${score} of ${JOBS.length} right on the first try.`}>
      <section aria-label="AI, machine learning, deep learning and generative AI" className="flex flex-col items-center gap-5 rounded-[24px] bg-[var(--ak-stage)] px-5 py-5 sm:flex-row">
        <RingRecord lit={[0, 1, 2, 3]} size={200} />
        <ul className="w-full min-w-0 space-y-3.5">
          {RINGS.map((r, i) => (
            <li key={r.name} className="flex items-start gap-3">
              <span aria-hidden className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-[3px] border-night text-night dark:border-cream" style={{ background: r.colour }}>
                {got[i] && <icons.IconCheck size={15} />}
              </span>
              <p className="min-w-0 text-[1.05rem] leading-snug font-semibold">
                <strong className="block font-display text-[1.15rem] leading-tight font-bold">{r.name}</strong>
                {r.line}
                <strong className="block font-extrabold">{got[i] ? 'You know this one.' : 'Watch this part of the video again.'}</strong>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </Finish>
  )
}

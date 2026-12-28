import { AnimatePresence, motion } from 'framer-motion'
import { ChoiceButtons, NextBar, StepHeader, Tally, TuniReaction, Verdict, type Choice } from '../../activity-kit'
import { CLUE, KIND, MACHINES, QUESTION, type Kind } from './content'
import { MachinePicture } from './machines'
import type { StepProps } from './state'
import { useScreenTop } from './useScreenTop'

const OPTIONS: Choice<Kind>[] = [
  { value: 'rules', label: 'Rules someone wrote', key: 'r' },
  { value: 'examples', label: 'Learned from examples', key: 'e' },
]

/** Step 4: the episode's question, asked about five everyday machines, one at a time. */
export function Ask({ state, setState, go }: StepProps) {
  const at = Math.min(state.askAt, MACHINES.length - 1)
  const machine = MACHINES[at]
  useScreenTop(at)
  const answer = state.asked[machine.id]
  const right = answer === machine.answer
  const noted = machine.both ? `${machine.why} ${right ? 'But' : "You're partly right, though:"} ${machine.both}.` : machine.why
  const last = at === MACHINES.length - 1
  const choose = (kind: Kind) => setState((s) => (s.asked[machine.id] ? s : { ...s, asked: { ...s.asked, [machine.id]: kind } }))
  const move = (by: number) => setState((s) => ({ ...s, askAt: s.askAt + by }))

  return (
    <>
      <StepHeader title="Rules or examples?">{QUESTION}</StepHeader>
      <div className="mx-auto max-w-[440px]">
        <div className="overflow-x-clip">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={machine.id} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0, transition: { duration: 0.15 } }} transition={{ type: 'spring', stiffness: 340, damping: 30 }}>
              <div className="rounded-[24px] bg-[var(--ak-stage)] px-4 pt-5 pb-4 text-center">
                <MachinePicture id={machine.id} />
                <p className="mx-auto mt-3 flex min-h-[3.2rem] max-w-[17rem] items-center justify-center font-display text-[1.3rem] leading-tight font-bold">{machine.name}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-4 mb-3 flex items-center justify-between px-1">
          <p className="font-display text-[1.15rem] font-bold">{at + 1} of 5</p>
          <Tally count={Object.keys(state.asked).length} max={MACHINES.length} label={`${Object.keys(state.asked).length} of 5 answered`} />
        </div>
        <ChoiceButtons key={machine.id} label={`${machine.name}: rules or examples?`} options={OPTIONS} value={answer ? machine.answer : null} onChoose={choose} disabled={!!answer} shortcuts />
        <div aria-live="polite">
          {answer && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex items-center gap-4">
              {machine.answer === 'examples' && <TuniReaction mood="happy" size={52} />}
              <div className="min-w-0">
                <Verdict correct={right}>{right ? 'Right' : `Not quite: ${KIND[machine.answer].toLowerCase()}`}</Verdict>
                <p className="mt-2 text-[1.05rem] leading-snug font-semibold">{noted}</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      <NextBar onNext={() => (last ? go(4) : move(1))} nextLabel={last ? 'Finish' : 'Next one'} disabled={!answer} hint={`Clue: ${CLUE.charAt(0).toLowerCase()}${CLUE.slice(1)}`} onBack={at > 0 ? () => move(-1) : undefined} />
    </>
  )
}

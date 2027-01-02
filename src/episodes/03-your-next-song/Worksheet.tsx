import { PrintSheet, SheetBox, SheetSection } from '../../activity-kit'
import { JOBS, KINDS, RINGS, nameOf } from './content'

const ABCD = ['A', 'B', 'C', 'D']
export function Worksheet() {
  return (
    <PrintSheet subtitle="Six people need an app. Pick the kind of AI that fits each job best.">
      <SheetSection title="Which kind fits best?">
        <p className="font-bold">{KINDS.map((k, i) => `${ABCD[i]} = ${k.label}${k.hint ? ` ${k.hint}` : ''}`).join(',  ')}</p>
        <ol className="space-y-4">
          {JOBS.map((j, i) => (
            <li key={j.id}>
              <p className="font-bold">{i + 1}. {j.who}: "{j.asks}"</p>
              <p>You have: {j.have}.</p>
              <div className="mt-1 flex gap-4">{ABCD.map((x) => <SheetBox key={x}>{x}</SheetBox>)}</div>
              <p className="mt-1">Why? ______________________________________________________________</p>
            </li>
          ))}
        </ol>
      </SheetSection>
      <SheetSection title="Answers" breakBefore>
        {JOBS.map((j, i) => <p key={j.id}><strong>{i + 1}. {nameOf(j.answer)}.</strong> {j.runs[j.answer].why}</p>)}
        {RINGS.map((r) => <p key={r.name}><strong>{r.name}:</strong> {r.line}</p>)}
      </SheetSection>
    </PrintSheet>
  )
}

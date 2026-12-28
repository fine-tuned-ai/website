import { PrintSheet, SheetBox, SheetLines, SheetSection } from '../../activity-kit'
import { CLUE, KIND, MACHINES, QUESTION, WHY_1, WHY_2, WHY_3 } from './content'
import { CARDS, type Card } from './digits'
import { Strokes } from './Paper'

const Grid = ({ cards }: { cards: readonly Card[] }) => (
  <div className="grid grid-cols-6 gap-2">
    {cards.map((c) => (
      <div key={c.n} className="break-inside-avoid rounded-[2mm] border border-black/60 px-1 pt-1 pb-1.5">
        <p className="text-[8pt] font-bold">Card {c.n}</p>
        <svg viewBox="-6 0 116 142" className="mx-auto block h-[21mm]" aria-hidden>
          <Strokes d={c} pen="#000000" width={7} />
        </svg>
        <div className="mt-1 space-y-0.5 text-[8.5pt] leading-tight">
          <SheetBox>Seven</SheetBox>
          <SheetBox>Not</SheetBox>
        </div>
      </div>
    ))}
  </div>
)

const numbers = (cards: readonly Card[]) => cards.filter((c) => c.value === 7).map((c) => c.n).join(', ')

/** The paper version: write your own rule, follow it like a machine on 18 cards, then sort 6 by eye. Answers last. */
export function Worksheet() {
  return (
    <PrintSheet subtitle="Write a rule for a seven. How long will it survive?">
      <SheetSection title="1. Write your rule">
        <p>Up to three short lines, for someone who has never seen a seven. For example: “A line across the top. A line coming down. Nothing else.”</p>
        <SheetLines count={3} />
      </SheetSection>
      <SheetSection title="2. Test it on cards 1 to 12">
        <p>Follow your rule exactly as written, like a machine. If the card fits the rule, tick Seven, even if you can see it isn't one. If it doesn't fit, tick Not. Then check the answers on the last page.</p>
        <Grid cards={CARDS.slice(0, 12)} />
        <p className="pt-1">My rule got ______ of 12 right.</p>
      </SheetSection>
      <SheetSection title="3. Fix your rule, then try cards 13 to 18" breakBefore>
        <p>Add or change lines until your rule gets more of the first 12 right. Then use the new rule here.</p>
        <SheetLines count={2} />
        <div className="pt-2">
          <Grid cards={CARDS.slice(12, 18)} />
        </div>
        <p className="pt-1">My rule got ______ of 6 right.</p>
      </SheetSection>
      <SheetSection title="4. Put the rule away: cards 19 to 24">
        <p>No rule this time. Just look, and tick.</p>
        <Grid cards={CARDS.slice(18)} />
        <p className="pt-1">My eyes got ______ of 6 right. On the new cards, which made fewer mistakes: my rule (13 to 18) or my eyes (19 to 24)?</p>
      </SheetSection>
      <SheetSection title="5. Ask the question" breakBefore>
        <p className="font-bold">{QUESTION}</p>
        <p>Tick one for each. Not sure? {CLUE}</p>
        <ul className="space-y-2 pt-1">
          {MACHINES.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center justify-between gap-x-4">
              <span>{m.name}</span>
              <span>
                <SheetBox>{KIND.rules}</SheetBox>
                <SheetBox>{KIND.examples}</SheetBox>
              </span>
            </li>
          ))}
        </ul>
      </SheetSection>
      <SheetSection title="Why it happens">
        <p>
          {WHY_1} {WHY_2} {WHY_3}
        </p>
      </SheetSection>
      <SheetSection title="Answers (turn the page upside down)">
        <div className="rotate-180 space-y-1.5 border-t-[1.5pt] border-dashed border-black pt-2">
          <p>
            <strong>The sevens</strong> are cards {numbers(CARDS)}. All the others are not sevens: {CARDS.filter((c) => c.value !== 7).map((c) => `${c.n} is a ${c.value}`).join(', ')}.
          </p>
          <p>
            <strong>Rules someone wrote:</strong> the calculator, the lift and the washing machine timer. <strong>Learned from examples:</strong> finding faces, and naming a flower from its photo. Some new
            lifts and washing machines have a learned part too, so “a bit of both” is a good answer if you can say which part.
          </p>
        </div>
      </SheetSection>
    </PrintSheet>
  )
}

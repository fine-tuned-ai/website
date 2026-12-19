import { PrintSheet, SheetBox, SheetSection } from '../../activity-kit'
import { EXAMPLES, FOLDER, RULE, TESTS } from './content'

const cell = 'border border-black/60 px-2 py-1 align-top'

/** The printable version: the 12 examples, the 4 new messages to sort, the rule, and the answers upside down. */
export function Worksheet() {
  return (
    <PrintSheet subtitle="Learn from 12 sorted messages. Then you be the filter.">
      <SheetSection title="1. Look: 12 messages, already sorted">
        <p>Read them all. What do the spam ones have in common?</p>
        <table className="w-full border-collapse text-[10.5pt]">
          <thead>
            <tr>
              <th className={`${cell} w-[8mm] text-left`}>#</th>
              <th className={`${cell} text-left`}>Message</th>
              <th className={`${cell} w-[20mm] text-left`}>Folder</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map((e) => (
              <tr key={e.n}>
                <td className={cell}>{e.n}</td>
                <td className={cell}>{e.text}</td>
                <td className={`${cell} font-bold`}>{FOLDER[e.answer]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SheetSection>

      <SheetSection title="2. You're the filter: tick Spam or Inbox">
        <ol className="space-y-2.5">
          {TESTS.map((t) => (
            <li key={t.id} className="flex gap-3">
              <span className="font-display text-[13pt] font-bold">{t.id}</span>
              <div>
                <p>{t.text}</p>
                <p className="mt-1">
                  <SheetBox>Spam</SheetBox>
                  <SheetBox>Inbox</SheetBox>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </SheetSection>

      <SheetSection title="The real-life rule">
        <p className="font-bold">{RULE}</p>
      </SheetSection>

      <SheetSection title="Answers (turn the page upside down)">
        <div className="rotate-180 border-t-[1.5pt] border-dashed border-black pt-2">
          <p>
            <strong>A</strong> goes in the Inbox. It's real news that looks like spam, just like Tanvi's invite. <strong>B</strong> is spam. <strong>C</strong> goes in the Inbox.{' '}
            <strong>D</strong> is spam: it sounds official, but nobody real asks for your password through a link.
          </p>
          <p className="mt-1.5">
            <strong>Why A and D are tricky:</strong> each looks like the other pile. From the examples you noticed what spam usually looks like (prizes, hurry, “click
            here”, asking for details). A spam filter learns from millions of reported emails in the same way. That's usually right, but a real message that looks like
            spam gets the wrong guess.
          </p>
        </div>
      </SheetSection>
    </PrintSheet>
  )
}

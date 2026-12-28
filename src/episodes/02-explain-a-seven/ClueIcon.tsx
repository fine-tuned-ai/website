import type { LineId } from './digits'

// A tiny drawing for each thing a rule can check: a faint seven, with the part it looks at in orange.
const SEVEN = 'M18 24 H82 L48 118'
const PART: Record<LineId, string> = {
  top: 'M26 24 H74',
  down: 'M82 24 L48 118',
  long: 'M4 24 H96 M14 12 L4 24 L14 36 M86 12 L96 24 L86 36',
  flat: 'M8 24 H92',
  corner: 'M56 24 H82 L73 50',
  nothing: 'M38 74 H88 M18 24 V50',
  curves: 'M12 34 C28 4 42 58 58 28 C68 10 78 34 90 20',
  middle: 'M36 72 H90',
  bottom: 'M20 118 H86',
  loop: 'M52 24 C20 10 12 58 40 58 C62 58 66 32 52 24',
}
const NOT: readonly LineId[] = ['nothing', 'curves', 'middle', 'bottom', 'loop']

export function ClueIcon({ id }: { id: LineId }) {
  const loose = id === 'curves' || id === 'long' || id === 'flat'
  return (
    <svg viewBox="-4 0 108 132" className="h-9 w-[30px] shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {!loose && <path d={SEVEN} stroke="currentColor" strokeWidth={9} opacity={0.28} />}
      <path d={PART[id]} stroke="#FF6B1A" strokeWidth={12} transform={loose ? 'translate(0 38)' : undefined} />
      {NOT.includes(id) && <path d="M8 124 L92 8" stroke="currentColor" strokeWidth={8} />}
    </svg>
  )
}

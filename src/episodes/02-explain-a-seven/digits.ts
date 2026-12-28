// The 24 number cards of the approved activity (video-engine episodes/02-explain-a-seven/01_script/script.md
// section 3), drawn stroke by stroke in a 100 x 140 box, so a rule line can point at the exact part it checks.

export type Part = 'top' | 'leg' | 'mid' | 'foot' | 'loop' | 'tick' | 'side'

export type Digit = {
  /** what the writer meant */
  value: 7 | 1 | 2 | 4 | 9
  parts: Partial<Record<Part, string>>
  /** the line at the top is long (40 or more of the 100-wide box) */
  long?: boolean
  /** the line at the top is flat: not wavy, arched or slanted like a flag */
  flat?: boolean
  /** where the top line and the line coming down meet in a sharp corner */
  corner?: readonly [number, number]
  /** the parts that are curved */
  curved?: readonly Part[]
}

export type Card = Digit & {
  n: number
  /** in words, for screen readers; never says which number it is */
  looks: string
}

export const CARDS: readonly Card[] = [
  { n: 1, value: 7, looks: 'A flat line across the top and a straight line down', parts: { top: 'M18 20 H82', leg: 'M82 20 L46 126' }, long: true, flat: true, corner: [82, 20] },
  { n: 2, value: 7, looks: 'A flat top, a straight line down and a line through the middle', parts: { top: 'M18 20 H82', leg: 'M82 20 L46 126', mid: 'M40 74 H86' }, long: true, flat: true, corner: [82, 20] },
  { n: 3, value: 1, looks: 'One straight stick', parts: { leg: 'M50 14 V126' } },
  { n: 4, value: 1, looks: 'A straight stick with a small slanted stroke at the top', parts: { top: 'M29 42 L54 14', leg: 'M54 14 L52 126' }, corner: [54, 14] },
  { n: 5, value: 7, looks: 'A wavy line across the top and a straight line down', parts: { top: 'M12 27 C26 10 38 38 54 23 C66 11 76 27 88 18', leg: 'M88 18 L48 126' }, long: true, corner: [88, 18], curved: ['top'] },
  { n: 6, value: 7, looks: 'A flat top and a line down that leans very far', parts: { top: 'M36 22 L100 26', leg: 'M100 26 L2 120' }, long: true, flat: true, corner: [100, 26] },
  { n: 7, value: 1, looks: 'A straight stick with a slanted stroke at the top and a flat line under it', parts: { top: 'M29 42 L54 14', leg: 'M54 14 V124', foot: 'M26 125 H82' }, corner: [54, 14] },
  { n: 8, value: 7, looks: 'A flat top with a small tick hanging from its left end, and a straight line down', parts: { tick: 'M18 20 L15 43', top: 'M18 20 L84 18', leg: 'M84 18 L48 126' }, long: true, flat: true, corner: [84, 18] },
  { n: 9, value: 2, looks: 'An arched top, a sharp corner, a line down to the left and a tiny foot', parts: { top: 'M19 38 C28 12 62 8 80 26', leg: 'M80 26 L24 122', foot: 'M24 122 L56 121' }, long: true, corner: [80, 26], curved: ['top'] },
  { n: 10, value: 7, looks: 'A flat top that curves smoothly into the line down', parts: { top: 'M16 20 H60', leg: 'M60 20 C86 20 86 40 76 62 L46 126' }, long: true, flat: true, curved: ['leg'] },
  { n: 11, value: 4, looks: 'Two lines standing up, joined by a line across the middle', parts: { side: 'M32 16 L18 84', mid: 'M18 84 H86', leg: 'M66 34 V128' } },
  { n: 12, value: 9, looks: 'A tiny loop at the top and a long straight leg', parts: { top: 'M76 24 C62 12 34 12 27 27', loop: 'M27 27 C22 46 52 52 75 34', leg: 'M76 24 L72 128' }, long: true, curved: ['top', 'loop'] },
  { n: 13, value: 7, looks: 'A leaning number: a flat top, a line down and a line through the middle', parts: { top: 'M30 20 L96 25', leg: 'M96 25 L22 124', mid: 'M38 70 L88 76' }, long: true, flat: true, corner: [96, 25] },
  { n: 14, value: 1, looks: 'A straight stick with a wide slanted stroke at the top and a flat foot', parts: { top: 'M12 46 L60 14', leg: 'M60 14 V124', foot: 'M30 125 H90' }, long: true, corner: [60, 14] },
  { n: 15, value: 7, looks: 'Tall and very thin: a short flat top and a long line down', parts: { top: 'M36 8 H66', leg: 'M66 8 L46 134' }, flat: true, corner: [66, 8] },
  { n: 16, value: 2, looks: 'A flat top, a curved line down to the left and a tiny foot', parts: { top: 'M20 20 H78', leg: 'M78 20 C84 58 40 84 24 121', foot: 'M24 121 H54' }, long: true, flat: true, corner: [78, 20], curved: ['leg'] },
  { n: 17, value: 7, looks: 'A curly line across the top and a curved line down', parts: { top: 'M14 34 C16 12 34 14 46 24 C58 34 76 30 86 16', leg: 'M86 16 C84 50 40 72 46 128' }, long: true, corner: [86, 16], curved: ['top', 'leg'] },
  { n: 18, value: 1, looks: 'A leaning stick with a small stroke at the top and a flat foot', parts: { top: 'M47 38 L76 14', leg: 'M76 14 L46 124', foot: 'M20 125 H74' }, corner: [76, 14] },
  { n: 19, value: 7, looks: 'A line across the top that droops at one end, and a straight line down', parts: { top: 'M10 44 C22 22 52 14 84 20', leg: 'M84 20 L48 126' }, long: true, corner: [84, 20], curved: ['top'] },
  { n: 20, value: 1, looks: 'A leaning stick with a stroke at the top and a foot', parts: { top: 'M36 34 L68 16', leg: 'M68 16 L54 124', foot: 'M28 126 L82 122' }, corner: [68, 16] },
  { n: 21, value: 7, looks: 'Short and wide: a flat top, a line down and a line through the middle', parts: { top: 'M2 40 H98', leg: 'M98 40 L54 114', mid: 'M48 78 H98' }, long: true, flat: true, corner: [98, 40] },
  { n: 22, value: 9, looks: 'A pointed loop at the top and a straight leg', parts: { top: 'M76 18 L24 40', loop: 'M24 40 L75 58', leg: 'M76 18 V128' }, long: true, corner: [76, 18] },
  { n: 23, value: 7, looks: 'A flat top and a line down that bends', parts: { top: 'M16 20 H82', leg: 'M82 20 C78 52 54 56 52 90 L52 128' }, long: true, flat: true, corner: [82, 20], curved: ['leg'] },
  { n: 24, value: 2, looks: 'A round top, a straight line down to the left and a short foot', parts: { top: 'M24 42 C26 8 78 8 76 42', leg: 'M76 42 L26 122', foot: 'M26 122 H66' }, long: true, curved: ['top'] },
]

export const FIRST = CARDS.slice(0, 12)
/** Cards 13 to 18 and 19 to 24, shown in a mixed order so sevens and not-sevens don't simply take turns. */
const pick = (...ns: number[]) => ns.map((n) => CARDS[n - 1])
export const NEW = pick(14, 13, 17, 16, 15, 18)
export const EYES = pick(20, 19, 21, 22, 24, 23)

/* ---------------------------------------------------------------- the lines a rule can be built from */

export type LineId = 'top' | 'long' | 'flat' | 'down' | 'corner' | 'curves' | 'middle' | 'bottom' | 'loop' | 'nothing'
export type Line = {
  id: LineId
  /** finishes the sentence "It's a seven if it has..." */
  text: string
  /** the plain test, and the parts of the number it looked at */
  check: (d: Digit) => { ok: boolean; looked: readonly Part[] }
}

const EXTRAS: readonly Part[] = ['mid', 'foot', 'loop', 'tick', 'side']
const absent = (d: Digit, parts: readonly Part[]) => {
  const found = parts.filter((p) => d.parts[p])
  return { ok: found.length === 0, looked: found }
}

export const LINES: readonly Line[] = [
  { id: 'top', text: 'a line across the top', check: (d) => ({ ok: !!d.parts.top, looked: ['top'] }) },
  { id: 'down', text: 'a line coming down', check: (d) => ({ ok: !!d.parts.leg, looked: ['leg'] }) },
  { id: 'nothing', text: 'no extra marks', check: (d) => absent(d, EXTRAS) },
  { id: 'long', text: 'a long line at the top', check: (d) => ({ ok: !!d.parts.top && !!d.long, looked: ['top'] }) },
  { id: 'flat', text: 'a flat line at the top', check: (d) => ({ ok: !!d.parts.top && !!d.flat, looked: ['top'] }) },
  { id: 'corner', text: 'a sharp corner at the top', check: (d) => ({ ok: !!d.corner, looked: ['top', 'leg'] }) },
  { id: 'curves', text: 'no curves', check: (d) => ({ ok: !d.curved?.length, looked: d.curved ?? [] }) },
  { id: 'middle', text: 'no line through the middle', check: (d) => absent(d, ['mid']) },
  { id: 'bottom', text: 'no line at the bottom', check: (d) => absent(d, ['foot']) },
  { id: 'loop', text: 'no loop', check: (d) => absent(d, ['loop']) },
]
export const lineOf = (id: LineId) => LINES.find((l) => l.id === id)!

/** The whole machine: a number is a seven only if it passes every line on the card. */
export const saysSeven = (rule: readonly LineId[], d: Digit) => rule.every((id) => lineOf(id).check(d).ok)
export const isRight = (rule: readonly LineId[], d: Digit) => saysSeven(rule, d) === (d.value === 7)
export const failedLines = (rule: readonly LineId[], d: Digit) => rule.filter((id) => !lineOf(id).check(d).ok)
export const countRight = (rule: readonly LineId[], cards: readonly Digit[]) => cards.filter((c) => isRight(rule, c)).length
/** How many envelopes the rule got right before its first mistake. */
export const lastedFor = (rule: readonly LineId[], cards: readonly Digit[]) => {
  const i = cards.findIndex((c) => !isRight(rule, c))
  return i === -1 ? cards.length : i
}

/** A 1 let in by the stroke at its top: which line of the rule that stroke satisfied. */
const smallStroke = (rule: readonly LineId[], card: Card): LineId | undefined =>
  card.value === 1 && card.parts.top ? (['long', 'top'] as const).find((id) => rule.includes(id) && lineOf(id).check(card).ok) : undefined
/** The parts of a number a rule got caught on: what failed, or (if it all passed) everything it looked at. */
export function lookedAt(rule: readonly LineId[], card: Card): Part[] {
  const failed = failedLines(rule, card)
  if (!failed.length && smallStroke(rule, card)) return ['top']
  return [...new Set((failed.length ? failed : rule).flatMap((id) => [...lineOf(id).check(card).looked]))].filter((p) => card.parts[p])
}
/** Why the rule got this one wrong, in one line. */
export function whyWrong(rule: readonly LineId[], card: Card): string {
  const failed = failedLines(rule, card)
  if (failed.length) return `Your rule wanted ${failed.map((id) => lineOf(id).text).join(' and ')}.`
  const counted = smallStroke(rule, card)
  return counted ? `Its slanted stroke counts as ${lineOf(counted).text}.` : 'It fits your whole rule.'
}

/* ---------------------------------------------------------------- the bonus: build a number yourself */

export type Meant = '7' | '1'
export type Mix = { meant: Meant; top: string; extras: string[] }
export const TOPS: Record<Meant, readonly { id: string; label: string }[]> = {
  '7': [
    { id: 'flat', label: 'Flat' },
    { id: 'short', label: 'Short' },
    { id: 'wavy', label: 'Wavy' },
  ],
  '1': [
    { id: 'none', label: 'None' },
    { id: 'small', label: 'Small' },
    { id: 'wide', label: 'Wide' },
  ],
}
export const ADDS: Record<Meant, readonly { id: string; label: string }[]> = {
  '7': [
    { id: 'mid', label: 'Line through the middle' },
    { id: 'tick', label: 'Small tick' },
  ],
  '1': [{ id: 'foot', label: 'Flat foot' }],
}

export function mixed({ meant, top, extras }: Mix): Digit {
  const has = (id: string) => extras.includes(id)
  if (meant === '1') {
    const x = 54
    return {
      value: 1,
      long: top === 'wide',
      corner: top === 'none' ? undefined : [x, 14],
      parts: {
        ...(top === 'small' && { top: 'M29 42 L54 14' }),
        ...(top === 'wide' && { top: 'M8 46 L54 14' }),
        leg: 'M54 14 V124',
        ...(has('foot') && { foot: 'M26 125 H82' }),
      },
    }
  }
  const left = top === 'short' ? 52 : 18
  return {
    value: 7,
    long: top !== 'short',
    flat: top !== 'wavy',
    corner: [84, 20],
    curved: top === 'wavy' ? ['top'] : undefined,
    parts: {
      top: top === 'wavy' ? 'M18 28 C30 12 40 38 56 24 C66 14 76 28 84 20' : `M${left} 20 H84`,
      leg: 'M84 20 L48 126',
      ...(has('mid') && { mid: 'M42 74 H88' }),
      ...(has('tick') && { tick: top === 'wavy' ? 'M18 28 L15 50' : `M${left} 20 L${left - 3} 43` }),
    },
  }
}

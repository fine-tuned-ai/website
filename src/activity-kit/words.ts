/**
 * Word helpers for activities that work with the words in a message (TapText, clue counting).
 * A "word" is always compared in its normalised form: lower case, no surrounding punctuation.
 */

export type Token = {
  /** exactly the characters shown */
  text: string
  /** the normalised word, or null for spaces and punctuation */
  word: string | null
}

/** "Click!" → "click", "₹20" → "20", "1,000" → "1000", "Inter-school" → "inter-school". */
export function normalizeWord(word: string): string {
  return word
    .normalize('NFKC')
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^\p{L}\p{N}'-]+/gu, '')
    .replace(/^['-]+|['-]+$/g, '')
}

const EDGE = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/su

/** Splits text into words, spaces and punctuation, so every character is kept and words can be tapped. */
export function tokenize(text: string): Token[] {
  const out: Token[] = []
  for (const chunk of text.split(/(\s+)/)) {
    if (!chunk) continue
    if (/^\s+$/.test(chunk)) {
      out.push({ text: chunk, word: null })
      continue
    }
    const [, lead, core, tail] = EDGE.exec(chunk) ?? ['', '', chunk, '']
    if (lead) out.push({ text: lead, word: null })
    if (core) {
      const word = normalizeWord(core)
      out.push({ text: core, word: word || null })
    }
    if (tail) out.push({ text: tail, word: null })
  }
  return out
}

/** The set of normalised words in a text. */
export function wordsIn(text: string): Set<string> {
  const set = new Set<string>()
  for (const t of tokenize(text)) if (t.word) set.add(t.word)
  return set
}

/** How many of `texts` contain `word` (normalised) at least once. */
export function countTextsWith(texts: readonly string[], word: string): number {
  const w = normalizeWord(word)
  return texts.reduce((n, t) => n + (wordsIn(t).has(w) ? 1 : 0), 0)
}

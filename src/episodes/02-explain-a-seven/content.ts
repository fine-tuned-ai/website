// Ep 2 · Explain a seven. The words of the approved activity (video-engine
// episodes/02-explain-a-seven/01_script/script.md section 3). The 24 cards and the rule lines are in digits.ts.

export type Kind = 'rules' | 'examples'
export const KIND: Record<Kind, string> = { rules: 'Rules someone wrote', examples: 'Learned from examples' }

export type MachineId = 'calculator' | 'faces' | 'lift' | 'flower' | 'washing'
export type Machine = { id: MachineId; name: string; answer: Kind; why: string; both?: string }

export const MACHINES: readonly Machine[] = [
  { id: 'calculator', name: 'A calculator', answer: 'rules', why: 'The answer must be the same every time, so rules are the better choice. People wrote down every step.' },
  { id: 'faces', name: 'A camera app that puts a box around faces', answer: 'examples', why: 'Nobody could write a rule for every face. It learned from lots of pictures of faces.' },
  { id: 'lift', name: 'A lift that stops at the floor you press', answer: 'rules', why: 'Press 3, go to 3. Someone wrote that rule.', both: 'some new lifts have a learned part too' },
  { id: 'flower', name: 'An app that names a flower from its photo', answer: 'examples', why: 'Too many shapes and colours to list. It learned from lots of photos of flowers.' },
  { id: 'washing', name: 'A timer on a washing machine', answer: 'rules', why: 'Count down, then stop. Someone wrote that rule.', both: 'some new washing machines have a learned part too' },
]

export const QUESTION = 'Did someone write the rules, or did it learn from examples?'
export const CLUE = 'Could a person write down every rule for it?'

export const WHY_1 = "You've seen thousands of sevens, so you learned what they look like. Nobody listed the rules for you."
export const WHY_2 = "That's how a computer that learns from examples gets good at messy things too."
export const WHY_3 = 'Rules are still the better choice when the answer must be the same every time.'

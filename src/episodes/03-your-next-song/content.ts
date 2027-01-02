// Ep 3 · Your next song. The jobs and words of the activity (video-engine
// series/ai-lessons/03-your-next-song/01_script/script.md section 3). None of these jobs is in the video.
export type KindId = 'rules' | 'ml' | 'dl' | 'gen'
export const KINDS: readonly { value: KindId; label: string; hint?: string }[] = [
  { value: 'rules', label: 'Follows rules' },
  { value: 'ml', label: 'Machine learning', hint: 'from a list of facts' },
  { value: 'dl', label: 'Deep learning' },
  { value: 'gen', label: 'Generative AI' },
]
export const nameOf = (k: KindId) => KINDS.find((x) => x.value === k)!.label

/** What the app says when it runs, and why that is or isn't what the person needed. */
export type Outcome = {
  says: string
  why: string
  /** it could be made to work, but another kind fits better */
  heavy?: true
}
export type JobId = 'doorbell' | 'ices' | 'card' | 'noughts' | 'bird' | 'bus'
export type Job = { id: JobId; who: string; asks: string; have: string; answer: KindId; runs: Record<KindId, Outcome> }

export const JOBS: readonly Job[] = [
  {
    id: 'doorbell',
    who: 'Your neighbour',
    asks: 'Is it a cat or a parcel at my door?',
    have: 'thousands of doorbell photos, each marked cat or parcel',
    answer: 'dl',
    runs: {
      rules: { says: 'Rule: a cat has four legs. No legs here. Parcel!', why: "The cat is curled up, so its legs are hidden. You can't write a rule for every cat." },
      ml: { says: 'Ears? Tail? Size? My list is empty.', why: 'This kind learns from a list of facts. You have photos, and nobody has turned them into a list of facts.' },
      dl: { says: "It's a cat!", why: 'Deep learning works from the photos themselves. Its layers find what matters, even in a curled-up cat.' },
      gen: { says: "I made you a new cat picture!", why: 'Generative AI makes something new. Your neighbour wants to know what is already there.' },
    },
  },
  {
    id: 'ices',
    who: 'An ice cream seller',
    asks: 'How many ice creams should I make tomorrow?',
    have: 'a list of 300 past days, with how hot it was, which day it was and how many sold',
    answer: 'ml',
    runs: {
      rules: { says: 'Rule: if it is hot, make 100.', why: "It was a hot Saturday, and they ran out by noon. One rule can't fit every kind of day." },
      ml: { says: 'Hot, and a Saturday. Make 160.', why: 'It found patterns in your list of past days. A list of facts is just what ordinary machine learning needs.' },
      dl: { says: 'Any photos? Any sounds?', why: 'Deep learning is best with messy things like photos and sound. You have a short, neat list, so a simpler kind fits better.', heavy: true },
      gen: { says: 'I made a new flavour: Mango Moon!', why: 'That is something new, but it is not a number. The seller needs a good guess from past days.' },
    },
  },
  {
    id: 'card',
    who: 'Your cousin',
    asks: 'Can I have a birthday card of my dog as an astronaut?',
    have: 'just the idea, because nobody has drawn this card before',
    answer: 'gen',
    runs: {
      rules: { says: 'Rule 1: draw a circle. Rule 2: draw two ears. Rule 3...?', why: 'You would have to write a rule for every line in the picture.' },
      ml: { says: 'Best match: a card with a dog on it.', why: 'It can help choose from cards that already exist. This card does not exist yet.' },
      dl: { says: 'I can see a dog.', why: 'Close! Generative AI is usually built with deep learning. But spotting a dog is not drawing one. Which kind makes something new?' },
      gen: { says: 'Here is your card!', why: 'Nobody had this picture before. Generative AI made something new.' },
    },
  },
  {
    id: 'noughts',
    who: 'Your little sister',
    asks: 'Can you make an app that plays noughts and crosses?',
    have: 'short instructions that say what to do on every turn',
    answer: 'rules',
    runs: {
      rules: { says: 'Two crosses in a row? Block them!', why: 'You already have a rule for every turn, so the app only has to follow them. It learns nothing, and it still does the job.' },
      ml: { says: 'Where are my examples?', why: 'It learns from lots of past games, and you have none. You have something simpler: the rules.' },
      dl: { says: 'Where are my examples?', why: 'It needs a huge number of examples and many layers. That is far too much for a game with so few rules.' },
      gen: { says: 'I wrote a song about noughts and crosses!', why: 'It made something new. Your sister only needs the next move.' },
    },
  },
  {
    id: 'bird',
    who: 'Your grandfather',
    asks: 'Which bird is singing in my garden?',
    have: "thousands of recordings of birds singing, each with the bird's name",
    answer: 'dl',
    runs: {
      rules: { says: 'Rule: high notes mean robin. Robin!', why: "It's a blackbird, and it sings high notes too. Nobody can write down every bird's song as rules." },
      ml: { says: 'How loud? How long? My list is empty.', why: 'You have sounds, not a list of facts. Somebody would have to turn every song into a list first.' },
      dl: { says: "It's a blackbird!", why: 'It works from the sound itself. Its layers build up from single notes to a whole song.' },
      gen: { says: 'I made a new bird song!', why: 'No bird has ever sung it. Your grandfather wants to know which bird is really there.' },
    },
  },
  {
    id: 'bus',
    who: 'A passenger',
    asks: 'How late will my bus be today?',
    have: 'a list of past trips, with the time, the day, the rain and how late the bus was',
    answer: 'ml',
    runs: {
      rules: { says: 'Rule: the bus is never late.', why: "It's raining, and the bus is nowhere to be seen. This rule ignores the rain and the day. You would need a rule for every mix of them." },
      ml: { says: 'Monday, and raining. 7 minutes late.', why: 'It learned from your list: on wet Mondays, the bus is usually about 7 minutes late.' },
      dl: { says: 'Any photos? Any sounds?', why: 'Your facts are already in a neat list, so a simpler kind fits better. Deep learning is at its best with the real thing, like a photo or a sound.', heavy: true },
      gen: { says: 'I wrote a story about a bus!', why: 'It is new, but it does not tell you when your bus will come.' },
    },
  },
]

/** The four kinds, from the outside ring in. `kind` is the button it goes with. */
export const RINGS: readonly { kind: KindId; name: string; colour: string; line: string }[] = [
  { kind: 'rules', name: 'AI', colour: '#2AA8F2', line: 'A computer doing a job that normally needs human intelligence. The simplest kind just follows rules a person wrote.' },
  { kind: 'ml', name: 'Machine learning', colour: '#FFC83D', line: 'Learns from examples. The ordinary kind uses a list of facts.' },
  { kind: 'dl', name: 'Deep learning', colour: '#9D86FF', line: 'Learns in many layers, from the real thing, like a photo or a sound.' },
  { kind: 'gen', name: 'Generative AI', colour: '#FF6B1A', line: 'Makes something new.' },
]

import aarav from '../assets/cast/aarav.webp'
import aaravCurious from '../assets/cast/aarav-curious.webp'
import aaravExcited from '../assets/cast/aarav-excited.webp'
import aaravConfused from '../assets/cast/aarav-confused.webp'
import aaravSmiling from '../assets/cast/aarav-smiling.webp'
import meera from '../assets/cast/meera.webp'
import meeraSceptical from '../assets/cast/meera-sceptical.webp'
import meeraThinking from '../assets/cast/meera-thinking.webp'
import meeraImpressed from '../assets/cast/meera-impressed.webp'
import meeraExplaining from '../assets/cast/meera-explaining.webp'

export type CastMember = {
  id: 'tuni' | 'noise' | 'aarav' | 'meera'
  name: string
  role: string
  is: string
  says: string
  look: string
  short: string
  image?: string
  expressions?: { label: string; image: string }[]
}

export const cast: CastMember[] = [
  {
    id: 'tuni',
    name: 'Tuni',
    role: 'the AI being tuned',
    is: 'An AI model in training. Curious, eager, overconfident.',
    says: '“Easy! That’s an apple. 99% sure.”',
    look: 'Orange body with the logo’s solid shadow, navy outline, wave antenna.',
    short: 'A little AI who’s eager, confident and often wrong. Its antenna is the logo wave, and it gets smoother as Tuni learns.',
  },
  {
    id: 'noise',
    name: 'Noise',
    role: 'messy data, tricks',
    is: 'Messy data that confuses AI. Cheeky, sneaky, a bit of a show-off.',
    says: '“What if I only show it red apples?”',
    look: 'Spiky navy ball, slit eyes, a smirk, thin legs.',
    short: 'A scribbly ball of bad data. Shows up when AI is biased, fooled or hacked, and gets caught by the end.',
  },
  {
    id: 'aarav',
    name: 'Aarav',
    role: 'Class 8 · asks how',
    is: 'The doer. Rushes in to try things. The Explorer and Builder viewer.',
    says: '“Wait, can we break it?”',
    look: 'Orange zip jacket over a white tee, two-tone hair, always on his phone.',
    short: 'Wants to try everything right now. Says “wait, can we break it?” The Explorer and Builder viewer.',
    image: aarav,
    expressions: [
      { label: 'Curious', image: aaravCurious },
      { label: 'Excited', image: aaravExcited },
      { label: 'Confused', image: aaravConfused },
      { label: 'Smiling', image: aaravSmiling },
    ],
  },
  {
    id: 'meera',
    name: 'Meera',
    role: 'Class 9 · asks why',
    is: 'The thinker. Asks the hard question. The Maker viewer.',
    says: '“But how do we know it’s right?”',
    look: 'Short choppy bob, sky-blue tee with the white wave, indigo trousers, white trainers, game controller.',
    short: 'Calm, clever, doesn’t trust hype. Says “but how do we know it’s right?” The Maker viewer.',
    image: meera,
    expressions: [
      { label: 'Sceptical', image: meeraSceptical },
      { label: 'Thinking', image: meeraThinking },
      { label: 'Impressed', image: meeraImpressed },
      { label: 'Explaining', image: meeraExplaining },
    ],
  },
]

export { aarav as aaravImg, meera as meeraImg, meeraExplaining as meeraExplainingImg, aaravExcited as aaravExcitedImg }

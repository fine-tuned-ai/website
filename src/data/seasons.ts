export type Season = {
  n: number
  slug: string
  name: string
  color: string
  depth: string
  /** text colour that passes contrast on the season colour */
  ink: string
  soft: string
  question: string
  blurb: string
  topics: string[]
}

export const seasons: Season[] = [
  {
    n: 1,
    slug: 'is-that-ai',
    name: 'Is That AI?',
    color: '#FF6B1A',
    depth: '#D9530A',
    ink: '#1D1B3A',
    soft: '#FFE3D1',
    question: 'Where is AI hiding in your day?',
    blurb: 'Autocorrect, face unlock, the next video your phone picks. We go hunting for AI in everyday life and count how often we bump into it.',
    topics: ['AI or not?', 'Recommendations', 'Face unlock', 'Smart speakers'],
  },
  {
    n: 2,
    slug: 'see-and-hear',
    name: 'See & Hear',
    color: '#2AA8F2',
    depth: '#1786C9',
    ink: '#1D1B3A',
    soft: '#D6EEFC',
    question: 'How does a computer see a mango?',
    blurb: 'Cameras, microphones and the AI behind them. We test what makes image and voice recognition work, and what makes it fail.',
    topics: ['Image recognition', 'Speech to text', 'Fooling a camera', 'Pixels'],
  },
  {
    n: 3,
    slug: 'learn',
    name: 'Learn',
    color: '#2CCB8A',
    depth: '#1F9E69',
    ink: '#1D1B3A',
    soft: '#D3F5E7',
    question: 'How does an AI actually learn?',
    blurb: 'Training data, testing and mistakes. Tuni learns from examples, and Noise sneaks in bad data to see what happens.',
    topics: ['Training vs testing', 'Training data', 'Bias', 'Overfitting'],
  },
  {
    n: 4,
    slug: 'think',
    name: 'Think',
    color: '#FFC83D',
    depth: '#E0A513',
    ink: '#1D1B3A',
    soft: '#FFF1C9',
    question: 'Does AI think, or just guess well?',
    blurb: 'Predictions, patterns and confidence. We look inside how AI picks an answer, and why it can sound sure when it is wrong.',
    topics: ['Prediction', 'Patterns', 'Confidence', 'How ChatGPT works'],
  },
  {
    n: 5,
    slug: 'talk',
    name: 'Talk',
    color: '#7B5CFF',
    depth: '#5B3EDB',
    ink: '#FFFFFF',
    soft: '#E5DEFF',
    question: 'Can you trust what a chatbot says?',
    blurb: 'Chatbots and language models. We chat, we test, and we catch AI making things up so you know when to double-check.',
    topics: ['Chatbots', 'Made-up facts', 'Good questions', 'Fact-checking'],
  },
  {
    n: 6,
    slug: 'ai-and-us',
    name: 'AI & Us',
    color: '#FF4B6E',
    depth: '#D6304F',
    ink: '#1D1B3A',
    soft: '#FFDDE4',
    question: 'What does AI mean for you and your family?',
    blurb: 'Deepfakes, voice clones, jobs and fairness. Noise tries every trick; you learn to spot it and stay safe.',
    topics: ['Deepfakes', 'Voice clones', 'Future jobs', 'Staying safe'],
  },
  {
    n: 7,
    slug: 'build',
    name: 'Build',
    color: '#1D1B3A',
    depth: '#0F0D22',
    ink: '#FFFFFF',
    soft: '#E3E2EE',
    question: 'Ready to build your own?',
    blurb: 'Put it all together. Build small AI projects of your own with free tools, no coding needed.',
    topics: ['Train a model', 'Make a classifier', 'Your own chatbot', 'Show and tell'],
  },
]

export const seasonBySlug = (slug: string) => seasons.find((s) => s.slug === slug)
export const seasonByNumber = (n: number) => seasons.find((s) => s.n === n)!

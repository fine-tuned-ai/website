/** The seasons from the syllabus (video-engine/syllabus.md), with their brand colours. */
export type Season = { n: number; name: string; colour: string; depth: string; ink: string; goal: string }

export const seasons: Season[] = [
  { n: 1, name: 'Is That AI?', colour: '#FF6B1A', depth: '#D9530A', ink: '#1D1B3A', goal: 'Spot AI in everyday life, and tell it apart from ordinary software.' },
  { n: 2, name: 'See & Hear', colour: '#2AA8F2', depth: '#1A86C4', ink: '#1D1B3A', goal: 'How computers turn pictures and sounds into something they can work with.' },
  { n: 3, name: 'Learn', colour: '#2CCB8A', depth: '#1FA46E', ink: '#1D1B3A', goal: 'How machines learn from examples, and why the examples matter so much.' },
  { n: 4, name: 'Think', colour: '#FFC83D', depth: '#E0A410', ink: '#1D1B3A', goal: 'How computers solve problems: searching, planning and weighing up how sure they are.' },
  { n: 5, name: 'Talk', colour: '#7B5CFF', depth: '#5B3FDB', ink: '#FFFFFF', goal: 'Chatbots and image makers: what they do well, and where they make things up.' },
  { n: 6, name: 'AI & Us', colour: '#FF4B6E', depth: '#D72F53', ink: '#1D1B3A', goal: 'Deepfakes, privacy, fairness and jobs: living well with AI.' },
  { n: 7, name: 'Build', colour: '#1D1B3A', depth: '#0E0D22', ink: '#FFFFFF', goal: 'Plan, build and test small AI projects of your own.' },
]

export const seasonByNumber = (n: number) => seasons.find((s) => s.n === n) ?? seasons[0]

import thumbBrokeAi from '../assets/thumbs/thumb-broke-ai.webp'
import thumbFake from '../assets/thumbs/thumb-1-is-fake.webp'
import thumbChatgpt from '../assets/thumbs/thumb-chatgpt.webp'
import thumbWrong from '../assets/thumbs/thumb-100-wrong.webp'
import thumbCall from '../assets/thumbs/thumb-fake-call.webp'
import thumbJob from '../assets/thumbs/thumb-safe-job.webp'

export type Verdict = { right: boolean; text: string }

export type Experiment = {
  question: string
  time: string
  youNeed: string[]
  steps: string[]
  whatHappens: string
  /** "Name it last": the AI idea, named after you've tried it */
  nameIt: { term: string; meaning: string }
}

export type Episode = {
  ep: number
  season: number
  title: string
  /** thumbnail word: CAPITALS, 3 words at most */
  word: string
  verdict?: Verdict
  chip?: string
  duration: string
  /** cinematic thumbnail from the brand guide, if one exists */
  image?: string
  /** YouTube video id, once the episode is published */
  videoId?: string
  summary: string
  experiment: Experiment
}

export const episodes: Episode[] = [
  {
    ep: 1,
    season: 1,
    title: 'I Counted Every AI I Used in ONE Day',
    word: 'THIS MANY?!',
    chip: 'AIs in 1 day',
    duration: '10:12',
    summary:
      'From the alarm in the morning to the last video at night, we keep a tally of every time AI quietly helps out. The number surprised us.',
    experiment: {
      question: 'How many times does AI help you in one day?',
      time: '1 day',
      youNeed: ['A notebook or the notes app', 'A pen', 'Your normal day'],
      steps: [
        'Draw two columns: "Probably AI" and "Not sure".',
        'Every time a phone, app or gadget guesses, suggests or recognises something, write it down.',
        'Count autocorrect, video suggestions, face unlock, maps, voice assistants and spam filters.',
        'At night, add up your tally and compare with a friend.',
      ],
      whatHappens: 'Most people find dozens of AI moments they never noticed, because good AI hides in the background.',
      nameIt: { term: 'Narrow AI', meaning: 'An AI that is good at one job, like suggesting the next word, and nothing else.' },
    },
  },
  {
    ep: 12,
    season: 2,
    title: 'I Broke My Own AI With a Torch',
    word: 'BROKE IT',
    verdict: { right: false, text: 'AI: APPLE 99%' },
    duration: '12:41',
    image: thumbBrokeAi,
    summary:
      'An image-recognition app is sure it knows fruit. So we turn off the lights, grab a torch and start changing what the camera sees. It does not go well for the AI.',
    experiment: {
      question: 'Can a torch fool an AI?',
      time: '15 minutes',
      youNeed: ['A phone with a free image-recognition app (like a camera search app)', 'A torch', 'A banana or any fruit', 'A dark room'],
      steps: [
        'In normal light, point the app at the fruit. Note what it says and how sure it is.',
        'Turn the lights off and light the fruit from one side with the torch.',
        'Try coloured light: put a red or blue sweet wrapper over the torch.',
        'Try a strong shadow, or only half the fruit in the frame. Write down every wrong guess.',
      ],
      whatHappens: 'The AI gets confused by light and shadows it never saw while it was learning, and it can stay very confident while it is wrong.',
      nameIt: { term: 'Training data', meaning: 'The examples an AI learned from. If it never saw fruit by torchlight, it never learned what that looks like.' },
    },
  },
  {
    ep: 31,
    season: 4,
    title: "Why AI Sounds 100% Sure When It's Totally Wrong",
    word: '100% WRONG',
    verdict: { right: false, text: 'SURE: 100%' },
    duration: '11:37',
    image: thumbWrong,
    summary:
      '"The sun is cold." The AI said it, and it said it with total confidence. We dig into why sounding sure and being right are two different things.',
    experiment: {
      question: 'Does sounding sure mean being right?',
      time: '10 minutes',
      youNeed: ['A chatbot (with a parent or teacher)', 'A list of 5 tricky questions you already know the answers to'],
      steps: [
        'Write 5 questions with answers you can check, like facts about your own town or school.',
        'Ask the chatbot each one. Mark how sure it sounds: very sure, a bit sure, or unsure.',
        'Check every answer yourself.',
        'Compare: did "very sure" always mean "right"?',
      ],
      whatHappens: 'Chatbots often sound equally confident about right and wrong answers, because they are built to write fluent text, not to know when they are unsure.',
      nameIt: { term: 'Confidence', meaning: 'How sure an AI says it is. It is a guess about its own guess, and it can be wrong too.' },
    },
  },
  {
    ep: 33,
    season: 4,
    title: 'How ChatGPT Actually Works (Your Phone Keyboard Does It Too)',
    word: 'HOW IT THINKS',
    duration: '16:52',
    image: thumbChatgpt,
    summary:
      'Your keyboard guesses the next word. A chatbot does a supercharged version of the same trick. We play the next-word game to see how it works.',
    experiment: {
      question: 'Can you predict the next word?',
      time: '10 minutes',
      youNeed: ['A phone keyboard with word suggestions', 'A friend or family member'],
      steps: [
        'Type "I am going to" and keep tapping the middle suggestion 15 times.',
        'Read the sentence out loud. Does it make sense?',
        'Now play it as a game: say a half sentence and have a friend guess the next word.',
        'Talk about how you guessed. What clues did you use?',
      ],
      whatHappens: 'Both you and the keyboard use patterns from words you have seen before. A chatbot does the same with far more text and far more practice.',
      nameIt: { term: 'Language model', meaning: 'An AI that has learned patterns in text so it can predict which word comes next.' },
    },
  },
  {
    ep: 34,
    season: 5,
    title: 'I Caught AI Making Things Up 5 Times',
    word: 'MADE UP?!',
    verdict: { right: false, text: '5 fake facts' },
    duration: '13:05',
    summary:
      'We ask a chatbot about books, people and places, then fact-check every answer. Five times it confidently invented something that does not exist.',
    experiment: {
      question: 'Can you catch a chatbot making something up?',
      time: '20 minutes',
      youNeed: ['A chatbot (with a parent or teacher)', 'A library book or a trusted website for checking'],
      steps: [
        'Ask the chatbot for 3 books by your favourite author, with the year each came out.',
        'Ask for a famous quote from a person you are studying in school.',
        'Check every answer in a book or on a trusted site.',
        'Keep a score: real, partly real, or made up.',
      ],
      whatHappens: 'Sometimes the chatbot fills gaps with details that sound right but are invented. That is why we always check.',
      nameIt: { term: 'Hallucination', meaning: 'When an AI states something false as if it were a fact.' },
    },
  },
  {
    ep: 43,
    season: 6,
    title: 'Real or Deepfake? Can You Spot All 10?',
    word: '1 IS FAKE',
    duration: '14:08',
    image: thumbFake,
    summary:
      'Ten pairs of photos. In each pair, one is real and one was made by AI. Meera brings the magnifying glass; Noise brings the tricks.',
    experiment: {
      question: 'Can you tell a real photo from an AI-made one?',
      time: '15 minutes',
      youNeed: ['Your eyes', 'The 10 photo pairs from the episode', 'A family member to compete with'],
      steps: [
        'Look at each pair for 10 seconds and pick the fake.',
        'Zoom in on hands, ears, teeth, text and backgrounds.',
        'Write down the clue that gave it away.',
        'Score yourselves, then watch the answers in the episode.',
      ],
      whatHappens: 'AI images are getting better fast, so the best defence is a habit: slow down and check where a picture came from.',
      nameIt: { term: 'Deepfake', meaning: 'A photo, video or voice made or changed by AI to look real.' },
    },
  },
  {
    ep: 44,
    season: 6,
    title: 'A Fake Voice Could Call Your Parents. Do This Today',
    word: 'FAKE CALL',
    duration: '09:24',
    image: thumbCall,
    summary:
      'Noise only needs a few seconds of someone talking to copy their voice. We show how voice clones work and the one family habit that beats them.',
    experiment: {
      question: 'What would your family do if a familiar voice asked for help?',
      time: '10 minutes',
      youNeed: ['Your family', 'A quiet moment at dinner'],
      steps: [
        'Explain that AI can copy voices from short clips.',
        'Agree on a family safe word that only you know. Never post it anywhere.',
        'Agree on a rule: if a call sounds urgent, hang up and call back on the saved number.',
        'Practise once with a pretend call.',
      ],
      whatHappens: 'A safe word and a call-back rule work even when the fake voice sounds perfect.',
      nameIt: { term: 'Voice clone', meaning: 'An AI copy of someone’s voice, made from recordings of them speaking.' },
    },
  },
  {
    ep: 51,
    season: 6,
    title: 'Will AI Take Your Dream Job? Ask These 3 Questions',
    word: 'SAFE JOB?',
    duration: '13:15',
    image: thumbJob,
    summary:
      'Doctor, coder, artist, pilot. Instead of guessing, we ask three honest questions about any job to see where AI helps and where people still matter most.',
    experiment: {
      question: 'Which parts of your dream job could AI help with?',
      time: '15 minutes',
      youNeed: ['Paper', 'A pen', 'Your dream job'],
      steps: [
        'List 8 things a person in your dream job does in a week.',
        'For each: is it the same every time, or different every time?',
        'For each: does it need trust, care or a new idea?',
        'Circle the tasks AI could help with, and star the ones that need you.',
      ],
      whatHappens: 'Most jobs are a mix. AI tends to help with repeated tasks, while people bring judgement, care and new ideas.',
      nameIt: { term: 'Automation', meaning: 'When a machine does a task that people used to do by hand.' },
    },
  },
]

export const episodeByNumber = (n: number) => episodes.find((e) => e.ep === n)
export const episodesForSeason = (season: number) => episodes.filter((e) => e.season === season)
export const latestEpisodes = (count = 3) => [...episodes].sort((a, b) => b.ep - a.ep).slice(0, count)

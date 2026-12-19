// Ep 1 · Be the spam filter. The messages and answers are the approved activity
// (video-engine episodes/01-good-news-in-spam/01_script/script.md section 3), word for word.
// On screen the two piles are a phone's mail folders: Spam and Inbox.

export type Folder = 'spam' | 'inbox'
export const FOLDER: Record<Folder, string> = { spam: 'Spam', inbox: 'Inbox' }

export type Example = { n: number; text: string; answer: Folder }
export type TestId = 'A' | 'B' | 'C' | 'D'
export type Test = { id: TestId; text: string; answer: Folder; why: string }

export const EXAMPLES: readonly Example[] = [
  { n: 1, text: 'You have won a free phone! Click here to claim it.', answer: 'spam' },
  { n: 2, text: 'Tuition is moved to 5 pm today.', answer: 'inbox' },
  { n: 3, text: 'Your account is blocked. Send your phone number now to unlock it.', answer: 'spam' },
  { n: 4, text: 'Please bring your geometry box tomorrow.', answer: 'inbox' },
  { n: 5, text: 'Congratulations! You are our lucky winner! Hurry, offer ends tonight!', answer: 'spam' },
  { n: 6, text: 'Nani reached Kolkata safely. Will call at night.', answer: 'inbox' },
  { n: 7, text: 'Click here to get 1,000 free coins in your game!', answer: 'spam' },
  { n: 8, text: 'The school bus will come 10 minutes late on Monday.', answer: 'inbox' },
  { n: 9, text: 'Selected! You have been chosen for a cash prize. Reply with your address.', answer: 'spam' },
  { n: 10, text: 'Cricket practice is cancelled because of rain.', answer: 'inbox' },
  { n: 11, text: 'Urgent! Your parcel is stuck. Pay ₹20 here to release it.', answer: 'spam' },
  { n: 12, text: 'Happy birthday, beta! See you at dinner.', answer: 'inbox' },
]

export const TESTS: readonly Test[] = [
  {
    id: 'A',
    text: 'Congratulations! You have been selected for the inter-school quiz team. First practice Friday at 3 in the library.',
    answer: 'inbox',
    why: "Real news that looks like spam, just like Tanvi's invite.",
  },
  { id: 'B', text: 'Win a free bicycle! Click here before midnight!', answer: 'spam', why: 'A prize, a rush and “click here”: all three.' },
  { id: 'C', text: 'Library books are due back on Thursday.', answer: 'inbox', why: 'An ordinary, everyday message.' },
  {
    id: 'D',
    text: 'Your exam result is ready! Click here and type your password to see it.',
    answer: 'spam',
    why: 'It sounds official, but nobody real asks for your password through a link.',
  },
]

export const inFolder = (f: Folder) => EXAMPLES.filter((e) => e.answer === f)

/** What spam often has in common: the optional "what do you notice?" chips. Any answer is a good one. */
export const NOTICE = ['A prize', 'A rush', '“Click here”', 'Asks for details'] as const

/** The words in A that the spam examples used too (shown highlighted on A in the results). */
export const A_SPAM_WORDS = ['congratulations', 'selected']

/** A real mail app shows a sender's initial and a time on every row. The initial is the message's first letter; nothing is made up. */
export const TIMES = ['9:02', '8:47', '8:15', 'Yesterday', 'Thu', 'Wed']

/** The approved real-life rule, in full (worksheet) and in one line (screen). */
export const RULE =
  "If a real message says you've won, been selected, or need to type a password, don't click. Check it with a grown-up another way first, for example by phoning a number you already know."
export const RULE_LEAD = 'Won? Selected? Asked for a password?'
export const RULE_LINE = 'Check with a grown-up another way first, even if it looks real, like phoning a number you already know.'

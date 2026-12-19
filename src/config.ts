/**
 * Site-wide settings. Every link, address and name on the site reads from here.
 * Leave a link empty ('') until it exists: the buttons that use it are hidden, never broken.
 */
export const site = {
  name: 'finetuned',
  tagline: 'Tune your mind to AI.',
  /** The brand promise: why every episode comes with an activity. */
  promise: 'Learn AI by doing.',
  audience: 'For curious students in Classes 5 to 10, and the parents and teachers who learn alongside them.',
  links: {
    youtube: 'https://www.youtube.com/@finetuned-ai',
    instagram: 'https://www.instagram.com/finetuned_ai/',
  },
  /** Where the contact form sends messages (it opens the visitor's own email app). */
  email: 'finetuned2418@gmail.com',
} as const

export const hasLink = (url: string) => url.trim().length > 0

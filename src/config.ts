/**
 * Site-wide settings. Put the real channel links here when they are ready;
 * every "Watch" / social button reads from this one place.
 */
export const site = {
  name: 'finetuned',
  tagline: 'Learn AI by doing.',
  promise: 'A new AI experiment every Saturday',
  audience: 'For curious students in Class 5–10, and the parents and teachers who guide them.',
  links: {
    youtube: 'https://www.youtube.com/',
    instagram: 'https://www.instagram.com/',
  },
  /** New episodes go live on Saturday at this local hour (24h). */
  releaseHour: 17,
} as const

import { defineEpisode } from '../types'
import source from './source.json'
import thumbnail from './thumbnail.jpg'

export default defineEpisode(source, {
  thumbnail,
  summary:
    "Tanvi, twelve, is sure she has never used AI: AI means robots. Then, on the very morning it matters, her mother finds the best news of Tanvi's year in the spam folder. It has been there for four days. Who sent it there?",
  idea: 'The AI in things you use every day, like the spam filter, the map and the keyboard, learned from lots of examples instead of only following rules someone wrote. So it makes guesses, and its guesses can be wrong.',
  activity: {
    pitch: 'Learn from 12 sorted messages, sort 4 new ones yourself, and see if real news fools you.',
    minutes: 4,
    needs: 'No sign-up. Works on paper too.',
  },
})

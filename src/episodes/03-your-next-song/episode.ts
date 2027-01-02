import { defineEpisode } from '../types'
import source from './source.json'
import thumbnail from './thumbnail.jpg'

export default defineEpisode(source, {
  thumbnail,
  summary:
    "You finish a song, and your music app picks the next one. You've never heard it before, but you like it straight away. How did the app choose? Follow that one app to see what AI, machine learning, deep learning and generative AI really mean, and how they fit one inside another.",
  idea: 'AI is a computer doing a job that normally needs human intelligence. Machine learning is AI that learns from examples, deep learning is machine learning with many layers, and generative AI makes something new.',
  activity: {
    pitch: 'Six people need an app. Pick the right kind of AI for each one, then run it and see if it works.',
    minutes: 5,
    needs: 'No sign-up. Works on paper too.',
  },
})

import { defineEpisode } from '../types'
import source from './source.json'
import thumbnail from './thumbnail.jpg'

export default defineEpisode(source, {
  thumbnail,
  summary:
    "A post office machine sorts thirty thousand letters an hour. Then one arrives with a messy, handwritten 7, and the machine can't read it. People try to write it a rule for a seven, and every new seven breaks it. Then Yann LeCun, twenty-eight, joins a lab working on the problem, with a strange idea: don't explain it at all.",
  idea: 'Ordinary software follows rules a person wrote, and AI learned from examples. So when a machine looks clever, ask: did someone write the rules, or did it learn from examples? Many machines use both.',
  activity: {
    pitch: 'Write a rule for a seven, test it on some very tricky numbers, and see how long it survives.',
    minutes: 6,
    needs: 'No sign-up. Works on paper too.',
  },
})

// The activity kit: everything an episode's Activity.tsx builds with. API reference: ./README.md
export { useActivity, useEpisode, useFinish, useIsDemo, useResetCount, type SetState } from './context'
export { ActivityProvider } from './ActivityProvider'
export { useDone, useStarted, forgetEverything } from './store'
export { Tuni } from '../components/brand/Tuni'

// Shell and navigation
export { ActivityFrame, StepHeader, NextBar, ConfirmDialog } from './ActivityFrame'
export { useFrameStep } from './frame-context'
export { Stage, Segmented, TuniReaction } from './stage'

// Things on screen
export { MessageCard, PhoneFrame, Ping } from './MessageCard'
export { TapText } from './TapText'
export { Stamp, type StampTone } from './Stamp'
export { ChoiceButtons, type Choice } from './ChoiceButtons'
export { Verdict, FlipCard } from './Verdict'
export { Tray, Slip, Pile, Tally, Score, Meter } from './Tray'
export { Explain, RealLifeRule, Notebook, ExampleChip, WordChip } from './cards'
export { Finish } from './Finish'

// Printing
export { PrintSheet, SheetSection, SheetLines, SheetBox } from './PrintSheet'
export { printSheet } from './printing'

// Keyboard shortcuts
export { ignoreShortcut } from './keys'

// Word helpers
export { tokenize, normalizeWord, wordsIn, countTextsWith, type Token } from './words'

// Small icons (for buttons inside activities)
export * as icons from './icons'

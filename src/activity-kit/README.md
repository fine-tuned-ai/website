# Activity kit

Everything an episode's `Activity.tsx` is built from. Import only from `../../activity-kit` (the index); never from page components.
Episode 1 (`src/episodes/01-good-news-in-spam/`) is the reference activity: copy its patterns, not its content.

## The rules

- **State is plain JSON.** One object per activity (strings, numbers, booleans, arrays, plain objects), held with `useActivity(INITIAL, demos)`. Put *everything* that should survive a reload in it, including the step (`step`, `reached`), so a visitor who leaves comes back to exactly where they were. Short-lived UI (a shake, an animation flag) can stay in `useState`. Give `INITIAL` a `version` number and bump it when the activity is redesigned: saves from an older version are then dropped (and the done mark cleared) instead of loading into the new shape.
- **demos.json** next to the activity holds named snapshots of that state, one per screen worth reviewing, in step order (e.g. `learn`, `spot`, `test`, `results`, `bonus`, `finish`). `/ep/N?demo=<name>` shows a snapshot and saves nothing (one rule everywhere: a demo is on only when its name is in demos.json; any other name is a normal visit that saves and can finish). Changing `?demo=` starts the activity afresh. Make each a realistic mid-activity moment, not an empty one.
- **Never touch `localStorage`, `fetch` or any network directly.** `useActivity` saves; nothing ever leaves the browser. No external images, fonts or scripts.
- **No personal data inputs.** Never ask for a name, age, school, phone number, email, photo or location. If there is a free text box, keep it short (`maxLength`) and say "Nothing you type leaves this page."
- **Brand:** green and pink (`right`, `wrong`) only for right/wrong verdicts. Orange and Night for everything else. Solid shadows straight down, never blurred. Tuni never speaks; use it only where it plays "the AI". Drawn AI outputs carry `<ExampleChip />`.
- **Few words, big visuals.** Each step: a short title and ONE instruction line (≤ 15 words), then one thing to do on a `Stage`. Explanations become visuals (stamps, trays, counters, highlights, `TuniReaction`), not paragraphs. `Explain`: 2–3 short sentences. `RealLifeRule`: one `lead` line plus a short why. Every word speaks to the player about what they do, notice or get: no working labels like "Example 6" (use what a real phone shows, or a counter like "6 of 12").
- **Light and dark.** Never use fixed `bg-white`, `text-night`, `#fff` for things on the page: use the theme tokens (`bg-surface`, `text-ink`, `text-ink-muted`, `border-line`) or the kit's `--ak-*` variables (src/styles/activity.css: `--ak-card`, `--ak-card-ink`, `--ak-stage`, `--ak-junk`…). Every kit component already themes itself; check every screen in both modes. The print worksheet stays black on white.
- **Phones first** (360–430 px): touch targets ≥ 44 px, nothing wider than the screen, every action reachable by keyboard, feedback announced through an `aria-live` region. Motion respects reduced motion automatically (`MotionConfig reducedMotion="user"`); `useReducedMotion()` for anything imperative.

## Skeleton

```tsx
const STEPS = ['Learn', 'Try it', 'Results', 'Finish'] as const
export default function Activity() {
  const [state, setState, startOver] = useActivity<State>(INITIAL, demos)
  const go = useCallback((step: number) => setState((s) => ({ ...s, step, reached: Math.max(s.reached, step) })), [setState])
  return (
    <>
      <ActivityFrame steps={STEPS} step={state.step} reached={state.reached} onStep={go} onStartOver={startOver}>
        {state.step === 0 && <Learn state={state} setState={setState} go={go} />}
        …
        {state.step === 3 && <Finish onAgain={startOver} />}
      </ActivityFrame>
      <Worksheet />  {/* a <PrintSheet>; makes "Print worksheet" appear */}
    </>
  )
}
```

Each step: `<StepHeader title="…">one instruction line</StepHeader>`, a `<Stage>` holding the one thing to do, then `<NextBar onNext={() => go(n + 1)} disabled={…} hint="why it's disabled" />`.

## State and episode

| API | Use |
|---|---|
| `useActivity(initial, demos)` → `[state, setState, startOver]` | The activity's saved state. `setState(next \| prev => next)`. `startOver()` clears it and the done mark, and the frame remounts the step so its `useState` starts fresh too, scrolls its top into view and focuses the first step's title. A saved field whose type differs from `initial`'s is dropped (gets its default), so old saves can't crash. Type: `SetState<T>`. |
| `useEpisode()` | The episode: `number`, `title`, `activity.name`, `youtubeId`… |
| `useFinish()` | Returns `finish()`: marks the activity done in this browser (no-op in a demo). `Finish` calls it for you. |
| `useIsDemo()` | True while showing a `?demo=` snapshot (a name in demos.json). |
| `useResetCount()` | Bumps on every start over (the frame keys the step with it; rarely needed in activities). |
| `useFrameStep()` | Inside a frame: `{ step, total, label, go }`, or null. |
| `useDone()`, `useStarted(slug)`, `forgetEverything()` | Site-wide progress (pages use these, activities rarely). |

## Shell

| Component | Key props | Use |
|---|---|---|
| `ActivityFrame` | `steps`, `step`, `reached?`, `onStep(i)`, `onStartOver`, `printable?`, `children` | The shell: Ep tag + activity name, round Print / Start over icon buttons, and a compact progress bar (a bar per step; the current one grows into an orange pill with its label, so keep labels to 1–2 words; visited steps are clickable). Animates and scrolls between steps (focus moves to the new step's title once it has slid in); render only the current step inside. |
| `StepHeader` | `title`, `children` (one instruction line), `eyebrow?`, `art?` | Top of every step, centred. No eyebrow by default (the progress bar shows the step); pass one for e.g. "Bonus". `art` sits above the title. |
| `Stage` | `children`, `className?` | The tinted play area (cream / Night) that holds the step's one interaction. |
| `NextBar` | `onNext`, `nextLabel?`, `disabled?`, `hint?`, `onBack?` (default: previous step; `false` hides), `secondary?: {label, onClick}` | Bottom of every step: round Back, big pill Next. Always give a short `hint` when it can be disabled. |
| `ConfirmDialog` | `open`, `title`, `children`, `confirmLabel?`, `onConfirm`, `onClose` | Native modal "are you sure?". |

## On screen

| Component | Key props | Use |
|---|---|---|
| `MessageCard` | `body`, `sender?`, `avatar?` (e.g. "A"), `app? 'messages'\|'mail'\|'chat'\|false`, `time?`, `stamp?`, `compact?`, `children?` | A phone notification / inbox message, drawn; light card in light mode, dark card in dark. `app={false}` hides the app row (for lists). |
| `PhoneFrame` | `children`, `time?`, `lockScreen?: {time, date}`, `label?`, `minHeight?` (420), `height?` | A drawn phone to hold MessageCards (max 380 px); dark wallpaper in dark mode. With `height` the screen is that tall and its content scrolls inside: use one height on every step so the phone never changes size. |
| `Ping` | `children?` ("New message") | Pill with a ring that pings, for arrivals. |
| `TapText` | `text`, `marked?` (normalised words), `onToggle?(word)`, `as?` | Words as toggle buttons with an orange highlighter; without `onToggle`, read-only highlighting of `marked`. |
| `Stamp` | `children`, `tone? night\|orange\|right\|wrong`, `rotate?`, `size? sm\|md\|lg`, `thump?`, `delay?` | Rubber-stamp label that thumps in. Change its `key` to re-thump. |
| `ChoiceButtons` | `options: {value, label, hint?, icon?, key?, tone?: 'night'\|'orange'\|'plain'}[]`, `value?`, `onChoose`, `label`, `shortcuts?` (ignored while typing or while a dialog is open), `disabled?` | 2–4 big chunky answer buttons that press down; `tone` matches them to their Trays; the chosen one gets a tick and an orange ring. |
| `Verdict` | `correct`, `children?`, `delay?`, `size?` | Right/wrong badge that flips in. |
| `FlipCard` | `flipped`, `front`, `back`, `delay?` | Card that turns over to its answer. |
| `Tray` | `label`, `count`, `tone?`, `icon?`, `onSelect?`, `shake?` (bump to shake), `shortcut?`, `empty?` | Sorting tray (the whole tray is a button with `onSelect`) with a counter bubble on its corner that pops when something lands. Keep `label` short (1–2 words). |
| `Pile` | `items: {key, content}[]`, `depth?`, `tone?` | Inside a Tray: the newest item lands on top, shown whole; earlier ones peek out as card edges. Use instead of a list of cut-off slips. |
| `Slip` | `children` | A small paper slip (wraps, never cut off). |
| `Tally` | `count`, `max`, `tone?`, `label?` | ●●●○○ dots. |
| `Score` | `value`, `total`, `label?` | Big "3 / 4". |
| `Meter` | `value`, `max`, `threshold?`, `thresholdLabel?`, `label` | A chunky points bar filling cell by cell, with a line where the verdict flips ("2+ = Junk"). |
| `Segmented` | `options: {value, label, count?}[]`, `value`, `onChange`, `label` | A pill switch between 2–4 views (e.g. two piles); arrow keys move. |
| `WordChip` | `children`, `extra?` ("+2") | A highlighter-coloured word chip (a clue, a found word). |
| `Explain` | `title?` ("What just happened"), `children` | The plain-words explanation after the visitor has tried it: 2–3 short sentences. |
| `RealLifeRule` | `title?` ("The real-life rule"), `lead?` (the rule in one big line), `children?` (the short why) | The safety habit, Night panel. |
| `Notebook` | `title`, `items?`, `keys?`, `empty?`, `aside?`, `children?` | Handwritten paper card for the visitor's own notes and finds (themed paper in dark). |
| `ExampleChip` | | "Example" label for drawn AI outputs. |
| `Finish` | `onAgain` (startOver), `message?` (one short line), `children?` (recap) | Last step: "You did it!", Tuni proud on a turning sunburst with a DONE stamp, confetti, marks done, More activities / Watch the episode / Do it again. |
| `Tuni` | `mood? happy\|learning\|confused\|wrong\|proud`, `size?` | The mascot, when it plays the AI. Never speaks. |
| `TuniReaction` | `mood`, `size?`, `label?` | Tuni on a light disc (readable in dark mode) that pops each time its mood changes. Use at key moments: the AI learning, fooled (`wrong`), unsure (`confused`), right (`happy`). |
| `icons.*` | `size?` | `IconCheck`, `IconCross`, `IconArrowLeft/Right`, `IconBin`, `IconInbox`, `IconPrinter`, `IconRestart`, `IconPlay`, `IconBulb`, `IconShield`, `IconChat`, `IconMail`. |

## Printing

| API | Use |
|---|---|
| `PrintSheet` | `children`, `title?`, `subtitle?`. The worksheet, invisible on screen, black on white with the Finetuned name and activity title. Order: instructions, content, blanks to fill, the real-life rule, answers last. |
| `SheetSection` | `title`, `children`, `breakBefore?`. A titled block. |
| `SheetLines` | `count?`. Ruled lines to write on. |
| `SheetBox` | `children`. ☐ tick box with label. |
| `printSheet()` | Prints only the sheet (the frame's button calls it). |

## Keyboard

`ignoreShortcut(e)` → true when a shortcut key should do nothing (modifier held, typing in a field, a dialog open). Use it in any `keydown` handler of your own.

## Word helpers

`tokenize(text)` → `{ text, word | null }[]` (keeps every character), `normalizeWord(w)` ("Click!" → "click"), `wordsIn(text)` → `Set`, `countTextsWith(texts, word)`.

# finetuned · website

The home of **finetuned**: who we are, our episodes, and each episode's activity. *Tune your mind to AI.*

Live at **https://www.fine-tuned.org/** (an episode's page: `https://www.fine-tuned.org/ep/N`).

Finetuned makes short animated stories that each explain one AI idea in plain words. Every episode comes with one hands-on activity, and the activities live on this site. Visitors arrive from the video (usually on a phone), do the activity in their browser, and can read who we are and how to reach us. There is no sign-up and no server: progress is saved only in the visitor's own browser.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, then a production build in dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

Node 20.19+ is required (Vite 8).

Stack: React 19 + TypeScript, Vite 8, React Router 7 (every page but Home is lazy-loaded), Tailwind CSS 4 (brand tokens in `src/index.css`), Framer Motion, three.js via @react-three/fiber and drei (the 3D Tuni on Home). Fonts are self-hosted with Fontsource: Fredoka (headings), Nunito (body), Kalam (handwritten notes).

## Pages

| Route | Page | File |
|---|---|---|
| `/` | Home: the 3D Tuni hero, how an episode works, the latest episode, our style, Tuni's moods, the seasons, the activities, for parents and teachers, say hello | `src/pages/Home.tsx` (sections in `src/components/home/`) |
| `/activities` | Every activity with this browser's progress, and "Clear my progress" | `src/pages/Activities.tsx` |
| `/ep/:n` | One episode: the activity first, then the video and the big idea (`/ep/01` redirects to `/ep/1`, keeping any `?query` and `#hash`) | `src/pages/EpisodePage.tsx` |
| `/about` | Who we are, why the name, how episodes work, our promises, how to use it, the seven seasons | `src/pages/About.tsx` |
| `/contact` | A form that opens the visitor's own email app (nothing is sent by the site) | `src/pages/Contact.tsx` |
| anything else | 404 | `src/pages/NotFound.tsx` |

## Where things live

| What | Where |
|---|---|
| Site name, tagline, YouTube / Instagram links, contact email | `src/config.ts`. Leave a link or the email `''` until it exists: buttons that use it are hidden, never broken. |
| Episodes | `src/episodes/NN-slug/`, one folder per episode, made by the `/activity` skill in the video-engine repo. The site finds every folder on its own; see `src/episodes/types.ts` for what each file holds. |
| Seasons (names, colours, goals) | `src/episodes/seasons.ts` |
| The activity kit (shared building blocks for every `Activity.tsx`, and the browser storage) | `src/activity-kit/` |
| Layout, navigation, footer, the light/dark toggle | `src/components/layout/` |
| Home page sections | `src/components/home/` |
| Light/dark theme (`useTheme()`) | `src/theme/ThemeProvider.tsx` |
| The 3D Tuni hero (falls back to the 2D Tuni without WebGL or with reduced motion) | `src/three/` |
| Episode cards, thumbnails, status badges, video | `src/components/ui/` |
| Logo, Tuni, the wave | `src/components/brand/`, artwork in `src/assets/brand/` |
| Colours (light and dark), type scale, buttons, cards, fields | `src/index.css` |
| Page-specific styles and keyframes | `src/styles/home.css`, `src/styles/pages.css`, `src/styles/activity.css` (imported by `src/index.css`) |

## Privacy

- No accounts, no analytics, no cookies, no server.
- Progress is kept in the visitor's `localStorage` under keys starting `ft:v1:`:
  - `ft:v1:state:<episode slug>`: an activity's own saved state
  - `ft:v1:done`: `{ <episode slug>: <ISO date finished> }`
- Visitors can wipe it all with "Clear my progress" on `/activities`.
- The light/dark choice is kept under `ft-theme` (`light` or `dark`). It is a display setting, not progress, so "Clear my progress" leaves it alone. With nothing saved the site follows the device's setting.
- Episode videos are click-to-load: nothing comes from YouTube until the visitor presses play, and then it plays from `youtube-nocookie.com`.
- The contact form builds a `mailto:` link; the visitor sends it from their own email app.

## Brand rules baked in

- Colours: Orange `#FF6B1A` (depth `#D9530A`), Night `#1D1B3A`, Cream `#FFF4EA`, plus the seven season colours. Green and pink are only for right/wrong verdicts, never decoration.
- Depth: solid shadows 4–8 px straight down in a darker shade. Never blurred, never a gradient.
- Corners: 12 small, 20 cards, 28 big panels.
- White text on orange only at 24 px and up, bold. Smaller text on orange is Night.
- The logo is never redrawn, recoloured, stretched or rotated; pick the tone that matches the background.
- Tuni, the mascot, plays the AI when an idea needs one and never speaks. Use sparingly.
- Writing: clear Indian English (British spelling), sentence case, honest, never hype.
- Light and dark themes are both first-class. Page colours are theme tokens (`bg-bg`, `bg-surface`, `text-ink`, `text-ink-muted`, `border-line`…) that swap with `data-theme` on `<html>` (set before first paint by `index.html`); Tailwind's `dark:` variant follows the site toggle. Characters and thumbnails sit on light stages in dark mode so their ink lines stay readable.
- Verdict colours are `verdict-right` and `verdict-wrong` (e.g. `bg-verdict-right-soft`), named so they can't clash with Tailwind's `text-right` alignment.

## Accessibility

Skip link, visible focus rings, semantic headings, labelled form fields, `aria-live` for status messages, a keyboard-closable menu (Esc), and `prefers-reduced-motion` respected (CSS, Framer Motion's `MotionConfig`, and the 3D hero falling back to 2D).

## When something breaks

Error boundaries keep a failure small and friendly: one around the routed pages in the layout (a failed lazy chunk after a deploy is the usual case; it offers Reload), one around the 3D hero (falls back to the 2D Tuni), and `ActivityBoundary` around each activity (`src/components/ui/ActivityBoundary.tsx`: "Try again" reloads, "Start fresh" clears that activity's saved state and mounts it again).

## Deploy

`vercel.json` is set up for Vercel: it runs `npm run build`, serves `dist/`, rewrites every route to `index.html` (so deep links like `/ep/1` work) and caches `/assets/` for a year.

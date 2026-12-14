# finetuned · website

Multi-page site for **finetuned**: *Learn AI by doing.* Built from the brand guidelines in `../PPTs/`.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Node 20.19+ is required (Vite 8).

## Stack

- **React 19 + TypeScript**, Vite 8, React Router 7 (pages are lazy-loaded)
- **three.js** via React Three Fiber + Drei for the 3D scenes (own chunk, loaded only when a scene is on screen)
- **Framer Motion** for page transitions, scroll reveals, menu and micro-interactions
- **Tailwind CSS 4** with the brand tokens in `src/index.css`
- Fonts self-hosted with Fontsource: **Fredoka** (headings, logo) and **Nunito** (body)

## Where to change things

| What | File |
|---|---|
| YouTube / Instagram links, release hour | `src/config.ts` |
| Episodes, thumbnails, video IDs, experiments | `src/data/episodes.ts` |
| Seasons (names, colours, copy) | `src/data/seasons.ts` |
| Characters and their artwork | `src/data/cast.ts`, `src/assets/cast/` |
| Brand colours, type scale, depth shadows, light/dark values | `src/index.css` |
| Navigation links | `src/components/layout/nav.ts` |

Adding a `videoId` to an episode makes the player embed that YouTube video (privacy-enhanced mode). Without one, Play opens the channel link.

## Brand rules baked in

- Colours: Orange `#FF6B1A` (depth `#D9530A`), Night `#1D1B3A`, Cream `#FFF4EA`, plus the seven season colours. Green and pink are only for the AI's verdict.
- Depth rule: solid shadows 4–8 px straight down in a darker shade. Never blurred, never a gradient. The 3D scenes follow it too: two-step toon shading, solid "depth" copies and flat ground shadows.
- Corners: 12 small, 20 cards, 28 big panels.
- White text on orange only at 24 px and up in bold. Smaller text on orange is Night.
- The logo is never rotated, stretched, given a glow or drawn in two colours.
- In dark mode the characters stand on light stages so their navy lines stay readable.

## Accessibility and performance

- Respects `prefers-reduced-motion`: 3D scenes switch to the vector characters and animations calm down.
- Without WebGL, the same 2D fallback is used.
- 3D scenes pause rendering when they are scrolled off screen.
- Skip link, focus styles, keyboard-closable menu (Esc), ARIA on toggles, sliders and quizzes.

## Assets

Character artwork (Aarav, Meera) and the cinematic thumbnails are cut out from the brand guide PDFs. Swap in the designer's original files at the same paths for the sharpest result. Tuni, Noise and the logo are redrawn as SVG (`src/components/brand`, `src/components/characters`) and built in 3D (`src/three`).

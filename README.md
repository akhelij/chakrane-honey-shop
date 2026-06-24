# شَكران · Chakrane

An immersive, scroll-driven story site for **Chakrane** — premium Moroccan honey.
As you scroll, a clay-animation bee travels from a wildflower field, into the hive, to
the finished jar — and a Classical-Arabic (فصحى) poem is revealed beat by beat. The
journey then opens into the product range.

## Stack

- **Vite + Vue 3** (Composition API, `<script setup>`)
- **GSAP + ScrollTrigger** — pins the cinematic stage and ties video playback to scroll
- **Lenis** — momentum smooth-scrolling (auto-disabled under reduced-motion)
- **@fontsource** — self-hosted Amiri & Aref Ruqaa (Arabic), Cormorant Garamond & Pinyon Script (Latin)

No backend. The build output is fully static.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## How it works

The footage (`public/journey.mp4`) is **all-keyframe**, so seeking any frame is instant.
`useScrollJourney` maps scroll progress → `video.currentTime` and fades each poem beat in
and out over its scroll window. The hero is the opening movement; beats 1–3 are the field,
the hive, and the jar.

## Where to edit

| What | File |
| --- | --- |
| The poem (hero line, 3 beats, closing line) | `src/data/poem.js` |
| Beat timing (scroll windows `in`/`out`, 0–1) | `src/data/poem.js` |
| Journey length / scrub feel | `.journey { height }` in `src/components/JourneyScene.vue` (and `scrub` in `src/composables/useScrollJourney.js`) |
| Products (names, Arabic tasting notes, color swatch) | `src/data/products.js` |
| Colour palette & typography tokens | `src/style.css` (`:root`) |
| Product imagery | `public/products/*.jpg` |

## Assets (`public/`)

- `journey.mp4` — the scroll-scrubbed clay animation. **Do not re-encode** (re-encoding can
  break the all-keyframe property that makes seeking smooth).
- `journey-poster.jpg` — first frame, shown while the video loads.
- `stills/` — frames used for the reduced-motion static fallback.
- `products/` — per-variety jar images, cropped & graded from the jar frame.
- `chakrane-jar.glb` — a 3D clay mesh (currently unused; available if you want an
  interactive 3D jar later).

## Accessibility & performance

- **prefers-reduced-motion**: the animation, pin, and smooth-scroll are skipped; the poem
  and products are shown statically over stills.
- Poster is shown until the video is ready; fonts are self-hosted (no CDN, no FOUT).
- The cart is **UI-only** (no checkout).

## Deploy

It's a static Vite app — `npm run build` and serve `dist/` from any static host
(Netlify, Vercel, GitHub Pages, S3…) or your existing GitHub Actions pipeline.
Tip: consider Git LFS for `journey.mp4` / `chakrane-jar.glb` if you don't want large
binaries in the repo history.

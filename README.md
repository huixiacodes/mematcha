# mematcha — Evelyn Hui's portfolio

A quiet, painterly portfolio: a dusk meadow that turns to night as you scroll. Built with **Next.js 16**, **Tailwind CSS 4**, **GSAP** and **Lenis**.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

Almost everything you'll want to change is in **`src/data/content.ts`**: name, bio, projects, experience, skills and the songs in the mini player.

| What | Where |
| --- | --- |
| Text, projects, timeline, songs | `src/data/content.ts` |
| Fawn logo | `public/deer.svg` (or drop in your own image and update `Nav`, `Hero`, `Footer`) |
| Avatar | `public/avatar.svg` → replace with your picture and set `profile.avatar` |
| Project cover images | add to `public/projects/` and set `cover: "/projects/x.png"` on a project |
| Spotify playlist in the mini player | set `music.spotifyPlaylist` to your playlist link |
| Colours | CSS variables at the top of `src/app/globals.css` |

### Contact form

1. Create a free form at https://formspree.io.
2. Add its ID to `.env.local`:

   ```
   NEXT_PUBLIC_FORMSPREE_ID=yourFormId
   ```

Without it, the form falls back to opening the visitor's email app.

## What's inside

- **Hero**: a layered, hand-drawn dusk landscape (powder sky, moon, alpenglow mountains, mist, a lone tree with star-lights, and a deer in a meadow of white flowers), with scroll and mouse parallax, drifting light motes and paper grain
- **Dusk to night**: the page darkens as you scroll, ending in a starry night for the contact section
- **Liquid-glass** nav and cards (frosted glass plus SVG refraction in Chromium)
- **Lenis** smooth scroll and **GSAP** ScrollTrigger reveals
- **Projects as a vinyl record crate**: each cover is a tiny landscape painting, records slide out on hover, and click opens the liner notes
- Floating **now-playing mini player**
- Respects `prefers-reduced-motion`

The landscape pieces (tree, deer, flowers, mountains) live in `src/components/Scene.tsx`.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No config is needed.

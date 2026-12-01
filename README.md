# mematcha — Evelyn Hui's portfolio

A dreamy, pastel portfolio built with **Next.js 16**, **Tailwind CSS 4**, **React Three Fiber**, **ShaderGradient**, **GSAP** and **Lenis**.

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

- **Hero**: moving pastel ShaderGradient, glowing fawn logo, twinkling sparkles, floating matcha / tennis / croissant / violin stickers with mouse parallax, and an interactive 3D blob (React Three Fiber)
- **Liquid-glass** nav and cards (frosted glass plus SVG refraction in Chromium)
- **Lenis** smooth scroll and **GSAP** ScrollTrigger reveals
- **Projects as a vinyl record crate**: horizontal pinned scroll, records slide out on hover, liner-notes modal on click
- Floating **now-playing mini player**
- Custom pastel cursor with contextual labels
- Respects `prefers-reduced-motion`

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No config is needed.

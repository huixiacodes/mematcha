# mematcha — Evelyn Hui's portfolio

Evelyn Hui's portfolio. A fixed mountain landscape sits behind the page and fades from dusk to night as you scroll, with Apple-style motion on top. Built with **Next.js 16**, **Tailwind CSS 4** and **GSAP**.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

Almost everything you'll want to change is in **`src/data/content.ts`**: name, study, about tiles, toolkit, projects and experience.

| What | Where |
| --- | --- |
| Text, about tiles, toolkit, projects, timeline | `src/data/content.ts` |
| Toolkit icons | `icon` names from [simpleicons.org](https://simpleicons.org); add new ones to the `ICONS` list in `src/components/Skills.tsx` |
| Background | `public/backdrop-dusk.jpg` + `public/backdrop-night.jpg`, regenerated with `node scripts/render-backdrop.mjs` (needs Playwright), or set `profile.heroImage` to your own photo |
| Project cover images | add to `public/projects/` and set `cover: "/projects/x.png"` on a project |
| Colours | CSS variables at the top of `src/app/globals.css` |

### Contact form

1. Create a free form at https://formspree.io.
2. Add its ID to `.env.local`:

   ```
   NEXT_PUBLIC_FORMSPREE_ID=yourFormId
   ```

Without it, the form falls back to opening the visitor's email app.

## What's inside

- **Fixed backdrop**: a pre-rendered mountain scene (alpenglow peaks, haze, out-of-focus meadow) that never moves. Scrolling only cross-fades it from dusk to night, which keeps it at 60 fps.
- **Apple-style motion**: native scrolling, calm fade-ups, and a translucent nav bar
- **About**: a grid of tiles covering study, scholarship, a live Kuala Lumpur clock, focus, matcha and tennis
- **Toolkit**: grouped categories with monochrome brand icons that colour in on hover
- **Projects**: a pinned horizontal record crate with a details modal
- Respects `prefers-reduced-motion`

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No config is needed.

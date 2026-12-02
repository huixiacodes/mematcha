# mematcha — Evelyn Hui's portfolio

Built with **Next.js 16**, **React Three Fiber**, **GSAP** and components from **[React Bits](https://reactbits.dev)**.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's inside

- **Hero**: a Bloom Nest–style deer made of swaying grass and blossoms on a flowering nest, with petals drifting off (`src/components/BloomDeer.tsx`). Scrolling dives the camera into the blossom antlers while the mission statement sharpens out of a blur, a seedwell-style effect.
- **About**: a layout in the style of bguillaume.info, with micro-type columns, project folders, a live Kuala Lumpur clock, a hanging **Lanyard** badge, and a walking 3D avatar shown in **Model Viewer**.
- **Projects**: **Card Swap** stack with a **Border Glow** details card.
- **Navigation**: **Gooey Nav** at the top and a **Staggered Menu**.

## Make it yours

| What | Where |
| --- | --- |
| All text, projects, links | `src/data/content.ts` |
| Badge photo | put your photo in `/public` and set `badge.front` |
| Avatar | built in code (`src/components/avatar/createAvatar.ts`); or set `avatar.url` to a GLB/FBX, e.g. from Avaturn + Mixamo |
| Project images | set `image: "/projects/x.jpg"` on a project |

React Bits components live in `src/components/rb/`. They are kept as shipped, apart from small changes marked `[portfolio patch]`.
